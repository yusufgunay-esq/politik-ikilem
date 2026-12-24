'use strict';
/* Renders assets/og.png (1200x630) from the real page: the scale with a decision and three costs on it. */
const path = require('node:path');
const { chromium } = require('playwright');
const serve = require('./serve.js');

(async () => {
  const server = await serve(0);
  const base = `http://127.0.0.1:${server.address().port}/`;
  /* the installed Chrome renders on the graphics card; the bundled one is the fallback */
  const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] })
    .catch(() => chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }));
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(base + '?lang=en');
  await page.waitForFunction(() => window.piStage && window.piStage.state().ready);
  await page.waitForTimeout(1500);
  for (const act of ['[data-act="choose"][data-arg="a"]', '[data-act="keep"]', '[data-act="keep"]']) {
    await page.click(act);
    await page.waitForTimeout(900);
  }
  await page.evaluate(() => {
    document.body.setAttribute('data-wall', 'ifade');
    document.querySelectorAll('.top, .bottom, .stage-hint').forEach((el) => el.remove());
    document.getElementById('app').innerHTML = '<div class="hero"><h1 style="font-size:66px">How much does your <em>principle</em> weigh?</h1></div>';
    const style = document.createElement('style');
    style.textContent = ':root{--panel:400px}.stage-focus{inset:30px 440px 10px 0}main{align-self:center;padding-top:150px}';
    document.head.appendChild(style);
  });
  await page.waitForTimeout(3500);
  await page.screenshot({ path: path.resolve(__dirname, '../assets/og.png') });
  await browser.close();
  server.close();
})();
