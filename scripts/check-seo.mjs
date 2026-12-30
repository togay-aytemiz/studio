import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { sectors, lumisoLink } from '../shared/sectors.mjs';
import { marketingPages } from '../shared/routes.mjs';
import { SITE_URL } from '../shared/site.mjs';

import { storyPaths } from '../shared/stories.mjs';
import { toolPaths, toolRoot, toolByGuide } from '../shared/toolIndex.mjs';
import { guidePaths, guideRoot } from '../shared/guideIndex.mjs';
import { services } from '../shared/services.mjs';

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
assert.equal(urls.length, marketingPages.length * 2 + guidePaths.length + toolPaths.length + storyPaths.length);
assert.equal(new Set(urls).size, urls.length);
assert.equal(new Set(sectors.map(s => s.id)).size, sectors.length);
const titles = new Set();
const socialImages = new Map();
for (const pair of marketingPages) {
  for (const lang of ['tr', 'en']) {
    const { path, name } = pair[lang];
    const html = await read(path);
    const footer = html.match(/<footer[^>]*>.*?<\/footer>/s)?.[0];
    if (lang === 'tr') assert.ok(footer?.includes(`href="${guideRoot}"`), path);
    if (lang === 'tr') assert.ok(footer?.includes(`href="${toolRoot}"`), path);
    const target = lang === 'tr' ? 'en' : 'tr';
    const languageLink = footer?.match(/<a [^>]*hreflang="[^"]+"[^>]*>/)?.[0];
    assert.ok(languageLink?.includes(`hreflang="${target}"`) &&
      languageLink.includes(`href="${pair[target].path}"`), path + ' language link');
    const preloads = html.match(/<link [^>]*rel="preload"[^>]*href="\/herobg[^"]*"[^>]*>/g) ?? [];
    assert.equal(preloads.length, pair === marketingPages[0] ? 2 : 0, path + ' hero preloads');
    const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    const type = html.match(/<meta property="og:image:type" content="([^"]+)"/)?.[1];
    assert.ok(image?.startsWith(SITE_URL + '/'), path);
    assert.equal(type, image.endsWith('.jpg') ? 'image/jpeg' : 'image/webp', path + ' OG type');
    assert.equal(html.match(/<meta name="twitter:image" content="([^"]+)"/)?.[1], image, path);
    socialImages.set(image, type);
    for (const sector of sectors) {
      assert.ok(footer?.includes(`href="${sector[lang].path}"`), path + ' footer ' + sector.id);
    }
    assert.ok(footer?.includes(`href="${lumisoLink(lang)}"`), path);
    assert.ok(!html.includes('href="https://lumiso.app'), path);
    if (pair.id === 'fotograf') assert.ok(html.includes('id="lumiso"'), path);
    if (pair === marketingPages[0] || pair.tr.path === '/mobil-uygulama-gelistirme/') {
      const main = html.match(/<main[^>]*>.*?<\/main>/s)?.[0];
      assert.ok(main?.includes('href="https://app.seyrinde.com/"'), path);
      if (pair === marketingPages[0]) {
        const projects = [...main.matchAll(/<article[^>]*aria-labelledby="project-(.*?)-title"/g)];
        const { work } = JSON.parse(await readFile(`src/locales/${lang}/translation.json`, 'utf8'));
        assert.deepEqual(projects.map(match => match[1]), Object.keys(work.projects), path);
        assert.deepEqual(projects.slice(0, 4).map(match => match[1]), ['seyrinde', 'biriko', 'askqualy', 'neverwane'], path);
        assert.ok(main.includes(work.viewAll), path);
        for (const match of projects) {
          const id = match[1];
          const card = main.slice(match.index).split('</article>')[0];
          assert.ok(card.includes(work.projects[id].summary), path + ' summary ' + id);
          assert.ok(card.includes('aria-haspopup="dialog"') && card.includes(work.details), path + ' details ' + id);
          assert.equal(card.includes('<a '), id !== 'serviceops-platform', path + ' link ' + id);
        }
        const neverwane = main.slice(projects[3].index).split('</article>')[0];
        assert.ok(neverwane.includes('src="/Neverwane.webp"') && neverwane.includes('Neverwane Online'), path);
        assert.ok(neverwane.includes(`href="https://neverwane.online/?lang=${lang}"`), path);
        assert.match(main, /src="\/sektorler\/terzi-isler\.webp".*?src="\/sektorler\/terzi\.webp"/s, path);
      } else {
        assert.ok(main.includes('src="/Seyrinde.jpg"'), path);
      }
    }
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
        assert.ok(pair.image, path);
        assert.doesNotMatch(html, /<select\b/, path);
        const src = `/sektorler/${pair.image}.webp`;
        assert.ok(html.includes(`src="${src}"`), path);
        if (pair.app) {
          const jobs = `/sektorler/${pair.id}-isler.webp`;
          assert.ok(html.includes(`href="${jobs}"`), path);
          const position = html.indexOf(`src="${jobs}"`);
          assert.ok(position >= 0 && position < html.indexOf(`src="${src}"`), path);
        }
        if (!pair.url || pair.app) assert.ok(html.includes(`href="${src}"`), path);
        if (pair.url) assert.ok(html.includes(`href="${pair.url}"`), path);
        assert.equal(html.match(/<details[ >]/g)?.length, 3, path);
      }
    }
    if (pair === marketingPages[0]) {
      assert.ok(html.includes('id="contact"'));
      assert.doesNotMatch(html, /<h1[^>]*opacity:\s*0/, path);
      assert.doesNotMatch(html, /fonts\.googleapis\.com/, path);
      for (const service of marketingPages.filter(page => page.projectId || page.id)) {
        assert.ok(html.includes(`href="${service[lang].path}"`), path);
      }
    }
  }
}
for (const path of [...guidePaths, ...toolPaths, ...storyPaths]) {
  const html = await read(path);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), path);
  titles.add(title);
  assert.ok(urls.includes(SITE_URL + path), path);
  assert.ok(html.includes('<html lang="tr"'), path);
  assert.doesNotMatch(html, /<meta[^>]+noindex|<link[^>]+hreflang|href="\/herobg/i, path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, path);
  assert.ok(html.includes(`rel="canonical" href="${SITE_URL + path}"`), path);
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(image?.startsWith(SITE_URL + '/'), path);
  socialImages.set(image, html.match(/<meta property="og:image:type" content="([^"]+)"/)?.[1]);
  const graph = JSON.parse(html.match(/<script[^>]*id="agens-schema"[^>]*>(.*?)<\/script>/s)[1])['@graph'];
  assert.equal(graph.at(-1).url, SITE_URL + path);
  if (path === '/projeler/') {
    assert.equal(graph.at(-1)['@type'], 'CollectionPage');
    for (const url of storyPaths.slice(1)) assert.ok(html.includes(`href="${url}"`), url);
  } else if (storyPaths.includes(path)) {
    assert.equal(graph.at(-1)['@type'], 'Article');
    assert.equal(graph.at(-1).image, image);
    const main = html.match(/<main\b.*?<\/main>/s)?.[0];
    assert.ok(services.some(item => main?.includes(`href="${item.tr.path}"`)), path + ' related service');
    assert.ok(html.includes('#contact"'), path);
  } else if (path === toolRoot) {
    assert.equal(graph.at(-1)['@type'], 'CollectionPage');
    for (const url of toolPaths.slice(1)) assert.ok(html.includes(`href="${url}"`), url);
  } else if (path.startsWith(toolRoot)) {
    const slug = path.split('/')[2];
    const guide = Object.keys(toolByGuide).find(key => toolByGuide[key] === slug);
    assert.equal(graph.at(-1)['@type'], 'WebPage');
    assert.ok(html.includes(`href="${guideRoot}${guide}/"`), path);
    assert.ok(html.includes(`href="/?tool=${slug}#contact"`), path);
    assert.ok(html.includes('<output'), path);
  } else if (path === guideRoot) {
    assert.equal(graph.at(-1)['@type'], 'CollectionPage');
    for (const url of guidePaths.slice(1)) assert.ok(html.includes(`href="${url}"`), url);
  } else {
    const slug = path.split('/')[2];
    if (toolByGuide[slug]) assert.ok(html.includes(`href="${toolRoot}${toolByGuide[slug]}/"`), path);
    const guide = JSON.parse(await readFile('shared/guides/' + slug + '.json', 'utf8'));
    const target = sectors.find(item => item.id === guide.target) ?? services.find(item => item.projectId === guide.target);
    assert.equal(graph.at(-1)['@type'], 'Article');
    assert.equal(graph.at(-1).headline, guide.title);
    const article = html.match(/<article\b.*?<\/article>/s)?.[0];
    assert.ok(article?.includes(`href="${target.tr.path}"`), path);
    assert.equal(guidePaths.slice(1).filter(url => article.includes(`href="${url}"`)).length, 2, path);
    assert.ok(html.includes(`href="/?guide=${slug}#contact"`), path);
  }
}
for (const id of ['atolye', 'servis', 'baski']) {
  const path = toolRoot + id + '-is-takibi.xlsx';
  const bytes = live ? await fetch(SITE_URL + path).then(async response => {
    assert.equal(response.status, 200, path);
    return Buffer.from(await response.arrayBuffer());
  }) : await readFile('dist' + path);
  assert.equal(bytes.readUInt32BE(0), 0x504b0304, path);
}
// A correct extension alone does not mean a social crawler can fetch the card.
for (const [url, type] of socialImages) {
  let bytes;
  if (live) {
    const response = await fetch(url, { redirect: 'manual' });
    assert.equal(response.status, 200, url);
    assert.equal(response.headers.get('content-type')?.split(';')[0], type, url);
    bytes = Buffer.from(await response.arrayBuffer());
  } else {
    bytes = await readFile('dist' + new URL(url).pathname);
  }
  assert.ok(type === 'image/jpeg'
    ? bytes.readUInt16BE(0) === 0xffd8
    : bytes.toString('ascii', 8, 12) === 'WEBP', url);
}
if (live) assert.equal((await fetch(SITE_URL + '/missing-agens-seo-check/', { redirect: 'manual' })).status, 404);
console.log('PASS', live ? 'live' : 'build', titles.size, 'pages,', socialImages.size, 'social images, sitemap, canonical, languages, schema and contact links');
