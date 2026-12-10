import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = process.argv[2] && path.resolve(process.argv[2]);
assert.ok(source, 'Usage: node scripts/import-local-demos.mjs <Agens Local dist/demos>');
const origin = 'https://demo.agensstudio.com';
const selection = JSON.parse(await fs.readFile(path.join(source, 'demos.json'), 'utf8'));
assert.equal(selection.origin, origin, 'Rebuild with DEMO_ORIGIN=https://demo.agensstudio.com');
assert.equal(selection.base, '/', 'The demo hostname uses the root base path');
assert.ok(selection.studios.length > 0);
const slugs = selection.studios.map(({ slug }) => slug);
assert.equal(new Set(slugs).size, slugs.length);
for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);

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
const files = await collect(source);
for (const { path: name } of files) {
  assert.ok(['/index.html', '/robots.txt', '/demos.json'].includes(name) || slugs.some((slug) => name.startsWith(`/pilates/${slug}/`)), `Unexpected public payload: ${name}`);
}
for (const slug of slugs) {
  const html = await fs.readFile(path.join(source, 'pilates', slug, 'index.html'), 'utf8');
  assert.ok(html.includes(`content="${origin}/pilates/${slug}/"`));
  assert.match(html, /name="robots" content="noindex/);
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
  console.log(`Imported ${slugs.length} demos, ${files.length} allowlisted public files.`);
} finally { await fs.rm(stage, { recursive: true, force: true }); }
