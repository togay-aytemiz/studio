import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
import { preview } from 'vite';

const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
let browser;
try {
  browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(`http://127.0.0.1:${server.httpServer.address().port}/#work`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => Math.abs(document.querySelector('#work').getBoundingClientRect().top - 100) < 3);

  // Returning from below and selecting a project while the rail is only partly on screen.
  for (const id of ['team', 'work']) {
    await page.evaluate(id => document.getElementById(id).scrollIntoView({ behavior: 'instant' }), id);
    await page.waitForFunction(name => document.querySelector('.sticky [aria-current="location"]')?.textContent.includes(name),
      { timeout: 3000 }, id === 'team' ? 'Hakkımızda' : 'Projeler');
  }

  await page.evaluate(() => window.scrollBy(0, document.querySelector('#work').getBoundingClientRect().top - 315));
  await page.tap('#work button[aria-haspopup="dialog"]');
  await page.waitForSelector('#work dialog[open] li');
  assert.equal(await page.$$eval('#work dialog li button', buttons => buttons.length), 7);
  await page.tap('#work dialog li:nth-child(4) button');
  await page.waitForSelector('#work dialog[open]', { hidden: true });
  await page.waitForFunction(() => {
    const card = document.querySelector('#work article:nth-child(4)');
    const box = card.getBoundingClientRect();
    return document.activeElement === card && box.left >= 0 && box.right <= innerWidth &&
      document.querySelector('#work .work-controls').getBoundingClientRect().bottom <= innerHeight &&
      document.querySelector('.sticky [aria-current="location"]')?.textContent.includes('Projeler');
  }, { timeout: 3000 });

  await page.tap('#work article:nth-child(4) button');
  await page.waitForSelector('#work dialog[open] h3');
  assert.equal(await page.$eval('#work dialog h3', el => el.textContent), 'Neverwane Online');
  await page.keyboard.press('Escape');
  await page.waitForSelector('#work dialog[open]', { hidden: true });
  assert.ok(await page.evaluate(() => document.activeElement.matches('#work article:nth-child(4) button')));
  console.log('PASS mobile project navigation, selection, details and focus');
} finally {
  await browser?.close();
  server.httpServer.close();
}
