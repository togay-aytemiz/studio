import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

const origin = 'https://demo.agensstudio.com';

export function demoRoutes(studios) {
  assert.ok(Array.isArray(studios) && studios.length > 0);
  const slugs = new Set();
  return studios.map(({ slug, section }) => {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!slugs.has(slug), `Duplicate demo slug: ${slug}`);
    slugs.add(slug);
    assert.ok(section === undefined || section === 'ankara', `Unexpected section: ${slug}`);
    return { slug, section, route: `/${section ?? 'pilates'}/${slug}` };
  });
}

export function checkPayload(routes, files) {
  const folders = new Set(routes.map(({ route }) => route));
  const metadata = new Set(['/index.html', '/robots.txt', '/demos.json']);
  for (const { path: name } of files) {
    assert.ok(/^\/[a-zA-Z0-9._/-]+$/.test(name) && !name.slice(1).split('/').some(part => !part || part.startsWith('.') || part === 'aistudio'), `Unsafe public path: ${name}`);
    if (metadata.has(name)) continue;
    const [, section, slug, file] = name.split('/');
    assert.ok(file && folders.has(`/${section}/${slug}`), `Unexpected public payload: ${name}`);
  }
}

export function checkPage({ route, section }, html, files) {
  const url = `${origin}${route}/`;
  assert.ok(html.includes(`property="og:url" content="${url}"`), `${route}: OG URL`);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), `${route}: canonical`);
  assert.match(html, /name="robots" content="noindex/);
  const ogImage = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/)?.[1];
  const prefix = `${url}brand/pilates/og-`;
  assert.ok(ogImage?.startsWith(prefix), `${route}: OG path`);
  assert.match(ogImage.slice(prefix.length), /^[a-f0-9]{20}\.jpg$/);
  const image = files.get(new URL(ogImage).pathname);
  assert.ok(image, `${route}: OG image exported`);
  // The original OG filename hashes its template inputs. File integrity is checked against the payload manifest.
  if (section === 'ankara') assert.ok(html.includes('name="agens-template" content="pilates-original-v1"'), route);
  const entry = html.match(/<script type="module"[^>]* src="([^"]+)"/)?.[1];
  const style = html.match(/<link data-boot-style[^>]* href="([^"]+)"/)?.[1];
  assert.ok(entry?.startsWith(route + '/assets/') && files.has(entry), route + ': Vite application');
  assert.ok(style?.startsWith(route + '/assets/'), route + ': studio CSS');
  assert.equal(files.get(style)?.sha256, '2b0f28ebc4180ecf27170df6d5224bb327e0b6c95fe6e85cd560739469ecc26e', route + ': original FitPit stylesheet');
  assert.equal(files.get(route + '/assets/mark-05-O_IZbEAV.webp')?.sha256,
    '579d941cc5b0b2ab3da2c5538327903a9d1a6b3f952e6044f31aed98d47d9ebc', route + ': approved 05 mark');
  assert.ok(html.includes(`<meta name="twitter:image" content="${ogImage}"`));
  assert.ok(!html.includes('canonical" href="https://www.agensstudio.com'));
}

async function collect(directory, relative = '') {
  const files = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'aistudio') continue;
    assert.ok(!entry.isSymbolicLink(), 'Generated demos may not contain symlinks');
    const name = `${relative}/${entry.name}`;
    if (entry.isDirectory()) files.push(...await collect(path.join(directory, entry.name), name));
    else {
      assert.ok(entry.isFile());
      const bytes = await fs.readFile(path.join(directory, entry.name));
      files.push({ path: name, size: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
    }
  }
  return files.sort((a, b) => a.path.localeCompare(b.path));
}

if (import.meta.main) {
  const source = process.argv[2] && path.resolve(process.argv[2]);
  assert.ok(source, 'Usage: node scripts/import-local-demos.mjs <Agens Local dist/demos>');
  const selection = JSON.parse(await fs.readFile(path.join(source, 'demos.json'), 'utf8'));
  assert.equal(selection.origin, origin, 'Rebuild with DEMO_ORIGIN=https://demo.agensstudio.com');
  assert.equal(selection.base, '/', 'The demo hostname uses the root base path');
  const routes = demoRoutes(selection.studios);
  const files = await collect(source);
  checkPayload(routes, files);
  const byPath = new Map(files.map(file => [file.path, file]));
  for (const demo of routes) {
    const html = await fs.readFile(path.join(source, demo.route, 'index.html'), 'utf8');
    checkPage(demo, html, byPath);
  }
  const sites = path.join(root, 'public/_sites');
  await fs.mkdir(sites, { recursive: true });
  const stage = await fs.mkdtemp(path.join(sites, '.local-demos-'));
  try {
    await fs.cp(source, stage, { recursive: true, filter: (entry) => !path.relative(source, entry).split(path.sep).some((part) => part.startsWith('.') || part === 'aistudio') });
    const destination = path.join(sites, 'local-demos');
    const previous = `${destination}.previous`;
    await fs.rm(previous, { recursive: true, force: true });
    let replaced = false;
    try { await fs.rename(destination, previous); replaced = true; } catch (error) { if (error.code !== 'ENOENT') throw error; }
    try { await fs.rename(stage, destination); } catch (error) { if (replaced) await fs.rename(previous, destination); throw error; }
    await fs.mkdir(path.join(root, 'sites/local-demos'), { recursive: true });
    await fs.writeFile(path.join(root, 'sites/local-demos/manifest.json'), JSON.stringify({ origin, source: 'agens-local', studios: selection.studios, files }, null, 2) + '\n');
    await fs.rm(previous, { recursive: true, force: true });
    console.log(`Imported ${routes.length} demos, ${files.length} allowlisted public files.`);
  } finally { await fs.rm(stage, { recursive: true, force: true }); }
}
