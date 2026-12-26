import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { marketingPages } from '../shared/routes.mjs';
import { SITE_URL } from '../shared/site.mjs';

const live = process.argv.includes('--live');
async function read(path) {
  if (!live) return readFile('dist' + path + (path.endsWith('/') ? 'index.html' : ''), 'utf8');
  const response = await fetch(SITE_URL + path, { redirect: 'manual' });
  assert.equal(response.status, 200, path);
  assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i);
  return response.text();
}

const sitemap = await read('/sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(urls.length, marketingPages.length * 2);
const titles = new Set();
for (const pair of marketingPages) {
  for (const lang of ['tr', 'en']) {
    const { path, name } = pair[lang];
    const html = await read(path);
    assert.ok(urls.includes(SITE_URL + path), path);
    assert.ok(html.includes(`<html lang="${lang}"`), path);
    assert.doesNotMatch(html, /<meta[^>]+noindex/i);
    assert.equal(html.match(/rel="canonical"/g)?.length, 1);
    assert.ok(html.includes(`rel="canonical" href="${SITE_URL + path}"`), path);
    for (const code of ['tr', 'en', 'x-default']) {
      const alternate = pair[code === 'en' ? 'en' : 'tr'];
      assert.ok(html.includes(`hreflang="${code}" href="${SITE_URL + alternate.path}"`), path);
    }
    const title = html.match(/<title>(.+?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), path);
    titles.add(title);
    const graph = JSON.parse(html.match(/<script[^>]*id="agens-schema"[^>]*>(.*?)<\/script>/s)[1])['@graph'];
    assert.deepEqual(graph.map(item => item['@type']), ['Organization', 'WebSite', ...(name ? ['Service'] : [])]);
    if (name) {
      assert.ok(html.includes(pair[lang].intro), path);
      const search = pair.id ? '?sector=' + pair.id : '';
      assert.ok(html.includes(`href="${marketingPages[0][lang].path}${search}#contact"`), path);
      if (pair.id) {
        assert.ok(html.includes(`href="${pair.url}"`), path);
        assert.ok(html.includes(`src="/sektorler/${pair.id}.webp"`), path);
        assert.equal(html.match(/<details[ >]/g)?.length, 3, path);
      }
    }
    if (pair === marketingPages[0]) {
      assert.ok(html.includes('id="contact"'));
      for (const service of marketingPages.filter(page => page.projectId || page.id)) {
        assert.ok(html.includes(`href="${service[lang].path}"`), path);
      }
    }
  }
}
if (live) assert.equal((await fetch(SITE_URL + '/missing-agens-seo-check/', { redirect: 'manual' })).status, 404);
console.log('PASS', live ? 'live' : 'build', titles.size, 'pages, sitemap, canonical, languages, schema and contact links');
