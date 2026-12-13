import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import http from 'node:http';
import https from 'node:https';
import handler from '../netlify/edge-functions/inject-canonical.ts';
import manifest from '../sites/local-demos/manifest.json' with { type: 'json' };
import { SITE_URL } from '../shared/site.mjs';
import { checkPage, checkPayload, demoRoutes } from './import-local-demos.mjs';

const routes = demoRoutes(manifest.studios);
checkPayload(routes, manifest.files);
const byPath = new Map(manifest.files.map(file => [file.path, file]));
const origin = manifest.origin;
assert.equal(origin, 'https://demo.agensstudio.com');
const host = new URL(origin).hostname;
const root = new URL('../public/_sites/local-demos/', import.meta.url);
const mime = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', xml: 'application/xml', txt: 'text/plain', svg: 'image/svg+xml', avif: 'image/avif', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', ttf: 'font/ttf' };
const agencyHTML = '<html lang="en"><head><link rel="canonical" href="https://www.agensstudio.com/"/></head><body>Agency / TryOn / Validate</body></html>';
let staticReads = 0;
async function invoke(url, method = 'GET') {
  return handler(new Request(url, { method }), { next: async () => {
    const pathname = new URL(url).pathname;
    if (!pathname.startsWith('/_sites/local-demos/')) return new Response(agencyHTML, { headers: { 'Content-Type': 'text/html' } });
    staticReads++;
    const file = pathname.slice('/_sites/local-demos/'.length);
    return new Response(await readFile(new URL(file, root)), { headers: { 'Content-Type': mime[file.split('.').pop()] || 'application/octet-stream' } });
  } });
}
const realFetch = globalThis.fetch;
globalThis.fetch = async (url) => {
  assert.equal(new URL(url).hostname, host);
  assert.ok(new URL(url).pathname.startsWith('/_sites/local-demos/'));
  return invoke(url);
};
try {
  for (const file of manifest.files) {
    assert.ok(!file.path.split('/').some((part) => part.startsWith('.') || part === 'aistudio'));
    const payload = await readFile(new URL(`.${file.path}`, root));
    assert.equal(payload.byteLength, file.size, file.path);
    assert.equal(createHash('sha256').update(payload).digest('hex'), file.sha256, file.path);
    const response = await invoke(`${origin}${file.path}`);
    if (file.path === '/index.html') {
      assert.equal(response.status, 302);
      assert.equal(response.headers.get('location'), `${SITE_URL}/`);
      continue;
    }
    assert.equal(response.status, 200, file.path);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow', file.path);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), payload, file.path);
  }
  for (const demo of routes) {
    const { route } = demo;
    const url = `${origin}${route}`;
    const response = await invoke(`${url}/`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
    checkPage(demo, await response.text(), byPath);
    const kvkk = await invoke(`${url}/kvkk.html`);
    assert.equal(kvkk.status, 200, route);
    assert.match(await kvkk.text(), /name="robots" content="noindex/);
    const redirect = await invoke(`${url}?from=test`);
    assert.equal(redirect.status, 308);
    assert.equal(redirect.headers.get('location'), `${url}/?from=test`);
  }
  for (const pathname of ['/validate', '/en/validate', '/missing', '/assets/missing.js', '/_sites/local-demos/missing']) assert.equal((await invoke(`${origin}${pathname}`)).status, 404, pathname);
  const readsBeforeLanding = staticReads;
  for (const pathname of ['/', '/?from=test', '/index', '/index.html']) {
    for (const method of ['GET', 'HEAD']) {
      const response = await invoke(`${origin}${pathname}`, method);
      assert.equal(response.status, 302);
      assert.equal(response.headers.get('location'), `${SITE_URL}/`);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      assert.equal(await response.text(), '');
    }
  }
  assert.equal(staticReads, readsBeforeLanding, 'landing redirect must not load the studio list');
  assert.equal((await invoke(origin, 'POST')).status, 405);
  assert.equal(await (await invoke(origin, 'HEAD')).text(), '');
  for (const other of ['agensstudio.com', 'www.agensstudio.com', 'tryon.agensstudio.com', 'vto.agensstudio.com', 'other.example']) {
    const before = staticReads;
    assert.match(await (await invoke(`https://${other}/en/validate`)).text(), /Agency \/ TryOn \/ Validate/);
    assert.equal(staticReads, before, other);
  }
  // Exercise URL rewriting and the missing-output fallback once per active section.
  for (const { route } of new Map(routes.map(demo => [demo.section, demo])).values()) {
    globalThis.fetch = async () => new Response(`<meta name="robots" content="noindex"><a href="/_sites/local-demos${route}/kvkk">KVKK</a><a href="/_sites/local-demos${route}/">Back</a>`, { headers: { 'Content-Type': 'text/html' } });
    const pretty = await (await invoke(`${origin}${route}/`)).text();
    assert.ok(pretty.includes(`href="${route}/kvkk.html"`));
    assert.ok(pretty.includes(`href="${route}/"`));
    globalThis.fetch = async () => new Response('missing', { status: 404 });
    assert.equal((await invoke(`${origin}${route}/`)).status, 503);
    globalThis.fetch = async () => new Response(agencyHTML, { headers: { 'Content-Type': 'text/html' } });
    assert.equal((await invoke(`${origin}${route}/`)).status, 503, 'agency SPA fallback is not a valid demo');
  }
  const script = manifest.files.find(({ path }) => path.endsWith('.js')).path;
  assert.equal((await invoke(`${origin}${script}`)).status, 503, 'agency HTML is not a valid JS asset');
  console.log(`PASS: ${manifest.studios.length} demos, ${manifest.files.length} hashes, public metadata, noindex, host isolation, 404/405/HEAD, Pretty URLs and missing-output503.`);
} finally { globalThis.fetch = realFetch; }

if (process.argv[2]) {
  const server = new URL(process.argv[2]);
  const request = (pathname, method = 'GET', targetHost = host) => new Promise((resolve, reject) => {
    const client = server.protocol === 'https:' ? https : http;
    const req = client.request(new URL(pathname, server), { method, headers: { Host: targetHost } }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on('error', reject);
    req.setTimeout(20000, () => req.destroy(new Error('HTTP check timed out')));
    req.end();
  });
  for (const pathname of ['/', '/index', '/index.html']) {
    for (const method of ['GET', 'HEAD']) {
      const response = await request(pathname, method);
      assert.equal(response.status, 302, pathname);
      assert.equal(response.headers.location, `${SITE_URL}/`);
      assert.equal(response.body.byteLength, 0);
    }
  }
  for (const pathname of routes.flatMap(({ route }) => [`${route}/`, `${route}/kvkk.html`])) {
    const response = await request(pathname);
    assert.equal(response.status, 200, pathname);
    assert.match(response.headers['x-robots-tag'], /noindex/);
    assert.match(response.body.toString(), /name="robots" content="noindex/);
    assert.ok(!response.body.toString().includes('href="/_sites/local-demos/'), pathname);
  }
  const assets = manifest.files.filter(({ path }) => !path.endsWith('.html'));
  for (let offset = 0; offset < assets.length; offset += 8) {
    await Promise.all(assets.slice(offset, offset + 8).map(async (file) => {
      const response = await request(file.path);
      assert.equal(response.status, 200, file.path);
      assert.equal(createHash('sha256').update(response.body).digest('hex'), file.sha256, file.path);
    }));
  }
  assert.equal((await request('/missing')).status, 404);
  assert.equal((await request('/validate')).status, 404);
  assert.equal((await request('/', 'POST')).status, 405);
  assert.equal((await request('/', 'HEAD')).body.byteLength, 0);
  for (const targetHost of ['www.agensstudio.com', 'tryon.agensstudio.com']) {
    const response = await request('/en/validate', 'GET', targetHost);
    if (response.status === 301) {
      // Netlify production Pretty URLs adds the slash to existing prerendered pages.
      assert.equal(response.headers.location, '/en/validate/');
      assert.equal((await request('/en/validate/', 'GET', targetHost)).status, 200);
    } else assert.equal(response.status, 200);
  }
  console.log('PASS: actual HTTP demo host pages/assets/KVKK, hashes, noindex and unchanged agency paths.');
}
