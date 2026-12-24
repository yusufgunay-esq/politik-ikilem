'use strict';
/* Drives the real page: the 3D scale follows the answers, undo, resume, share link, languages,
   sound switch, layout on desktop and phone, keyboard, and the page without WebGL.
   Screenshots go to .shots/v7/ (not committed). */
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const serve = require('./serve.js');

const OUT = path.resolve(__dirname, '../.shots/v7');
const GL = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const scale = (page) => page.evaluate(() => window.piStage.state());
const settle = (page) => page.waitForTimeout(1500);
const waitCard = (page, n) => page.waitForFunction((k) => {
  const el = document.querySelector('.count');
  return el && el.textContent.startsWith(k + ' /');
}, n, { timeout: 15000 });

/* plan(i) returns [side, costsHeld]: 3 means never let go. */
async function run(page, plan, onCard) {
  for (let i = 0; i < 12; i++) {
    await waitCard(page, i + 1);
    const [side, held] = plan(i);
    await page.click(`[data-act="choose"][data-arg="${side}"]`);
    for (let k = 0; k < held; k++) await page.click('[data-act="keep"]');
    if (held < 3) await page.click('[data-act="change"]');
    if (onCard) await onCard(i);
  }
  await page.waitForSelector('.chart', { timeout: 15000 });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = await serve(0);
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch({ args: GL });
  const errors = [];
  const external = [];

  async function open(options, url, from = browser) {
    const context = await from.newContext(options);
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('request', (r) => { if (!r.url().startsWith(base) && !/^(blob|data):/.test(r.url())) external.push(r.url()); });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    return page;
  }

  try {
    const desktop = await open({ viewport: { width: 1280, height: 800 } }, base + '?lang=tr');
    await desktop.waitForFunction(() => window.piStage && window.piStage.state().ready);
    await settle(desktop);
    assert.strictEqual(await desktop.locator('h1').innerText(), 'İlken kaç kilo çeker?');
    assert.strictEqual(await overflow(desktop), 0);
    const lastOption = await desktop.locator('.option').last().boundingBox();
    assert.ok(lastOption.y + lastOption.height <= 800, 'first decision must be above the fold');
    await desktop.screenshot({ path: path.join(OUT, '1-landing-1280.png') });

    /* each cost that arrives in the text also lands on the scale */
    await desktop.click('[data-act="choose"][data-arg="a"]');
    assert.deepStrictEqual([(await scale(desktop)).decided, (await scale(desktop)).costs], [true, 1]);
    await desktop.click('[data-act="keep"]');
    assert.strictEqual((await scale(desktop)).costs, 2);
    await desktop.click('[data-act="keep"]');
    await settle(desktop);
    assert.strictEqual((await scale(desktop)).costs, 3);
    assert.ok((await scale(desktop)).tilt < 0, 'three costs outweigh the decision');
    await desktop.screenshot({ path: path.join(OUT, '2-costs-1280.png') });
    /* a change of language relabels the things already weighed */
    await desktop.click('[data-lang="en"]');
    assert.deepStrictEqual((await scale(desktop)).labels.slice().sort(), ['Face', 'Numbers', 'You']);
    await desktop.click('[data-lang="tr"]');
    await desktop.click('[data-act="change"]');
    await desktop.waitForTimeout(350);
    await desktop.screenshot({ path: path.join(OUT, '3-letgo-1280.png') });
    assert.strictEqual((await scale(desktop)).letterOnPan, false, 'letting go throws the letter off');
    /* taking it back while the letter is still in the air puts it back on its pan */
    await desktop.click('[data-act="undo"]');
    assert.strictEqual((await scale(desktop)).letterOnPan, true);
    await desktop.click('[data-act="change"]');

    /* undo returns to the step before, including from the next card */
    await waitCard(desktop, 2);
    assert.strictEqual((await scale(desktop)).decided, false);
    await desktop.click('[data-act="undo"]');
    assert.ok((await desktop.locator('.count').innerText()).startsWith('1 /'));
    assert.strictEqual(await desktop.locator('.cost').count(), 3);
    assert.strictEqual((await scale(desktop)).costs, 3);
    await desktop.click('[data-act="undo"]');
    assert.strictEqual((await scale(desktop)).costs, 2);

    /* reload keeps the half-finished card */
    await desktop.reload();
    await desktop.waitForFunction(() => window.piStage && window.piStage.state().ready);
    assert.strictEqual(await desktop.locator('.cost').count(), 2);
    assert.strictEqual((await scale(desktop)).costs, 2);
    desktop.once('dialog', (d) => d.accept());
    await desktop.click('[data-act="restart"]');
    assert.strictEqual(await desktop.locator('.cost').count(), 0);

    await run(desktop, (i) => [i % 5 === 0 ? 'b' : 'a', [3, 1, 0, 3, 2][i % 5]]);
    await settle(desktop);
    assert.strictEqual((await scale(desktop)).bends, 3);
    assert.strictEqual(await overflow(desktop), 0);
    assert.strictEqual(await desktop.locator('.row').count(), 6);
    assert.strictEqual(await desktop.locator('.bends li').count(), 3);
    const stored = await desktop.evaluate(() => JSON.parse(localStorage.getItem('pi_v7')));
    assert.strictEqual(stored.answers.length, 12);
    await desktop.screenshot({ path: path.join(OUT, '4-results-1280.png') });
    await desktop.screenshot({ path: path.join(OUT, '5-results-full-1280.png'), fullPage: true });

    await desktop.locator('.row summary').first().click();
    assert.strictEqual(await desktop.locator('.row').first().locator('li').count(), 2);

    const [download] = await Promise.all([desktop.waitForEvent('download'), desktop.click('[data-act="download"]')]);
    const data = JSON.parse(fs.readFileSync(await download.path(), 'utf8'));
    assert.strictEqual(data.answers.length, 12);
    for (const a of data.answers) {
      assert.strictEqual(a.costsSeen.length, Math.min(a.firmness, 3), a.case);
      assert.strictEqual(a.letGoAt, a.firmness < 4 ? a.costsSeen[a.costsSeen.length - 1] : null, a.case);
      assert.strictEqual(a.decisionMs.length, a.costsSeen.length + 1, a.case);
      /* each time is for one step only, not an accumulating total */
      assert.ok(a.decisionMs.every((ms) => ms >= 0 && ms < 20000), a.case);
    }

    await desktop.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await desktop.click('[data-act="share"]');
    await desktop.waitForFunction(() => document.getElementById('shareNote').textContent.includes('kopyalandı'));
    const link = await desktop.evaluate(() => navigator.clipboard.readText());
    assert.match(link, /\?lang=tr#k=7\.[0-9a-z]+$/);

    await desktop.click('[data-lang="es"]');
    assert.strictEqual(await desktop.locator('.note h2').first().innerText(), 'Pregúntate');
    await desktop.click('#soundToggle');
    assert.strictEqual(await desktop.locator('#soundToggle').getAttribute('aria-pressed'), 'false');
    assert.strictEqual(await desktop.evaluate(() => localStorage.getItem('pi_mute')), '1');

    const small390 = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, base + '?lang=tr');
    await small390.waitForFunction(() => window.piStage && window.piStage.state().ready);
    await settle(small390);
    const firstOption = await small390.locator('.option').first().boundingBox();
    assert.ok(firstOption.y + firstOption.height <= 844, 'first option must be visible on a phone');
    await small390.screenshot({ path: path.join(OUT, '6b-first-390.png') });

    /* friend's phone: opens the link, takes the test by tapping, compares */
    const phone = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, link);
    await phone.waitForFunction(() => window.piStage && window.piStage.state().ready);
    await settle(phone);
    assert.ok(await phone.locator('.friend').isVisible());
    assert.strictEqual(await overflow(phone), 0);
    await phone.screenshot({ path: path.join(OUT, '6-landing-390.png') });
    await run(phone, (i) => ['b', i % 4], async (i) => {
      assert.strictEqual(await overflow(phone), 0, 'overflow on card ' + i);
      if (i === 1) {
        await waitCard(phone, 3);
        await phone.click('[data-act="choose"][data-arg="a"]');
        await phone.click('[data-act="keep"]');
        await settle(phone);
        const box = await phone.locator('[data-act="keep"]').boundingBox();
        assert.ok(box.y + box.height <= 844 + 1, 'the two buttons stay on screen');
        await phone.screenshot({ path: path.join(OUT, '7-costs-390.png') });
        await phone.click('[data-act="undo"]');
        await phone.click('[data-act="undo"]');
      }
    });
    assert.strictEqual(await phone.locator('.lane .dot.friend').count(), 12);
    assert.strictEqual(await overflow(phone), 0);
    await phone.locator('.row summary').first().click();
    await settle(phone);
    await phone.screenshot({ path: path.join(OUT, '8-results-390.png'), fullPage: true });
    const small = await phone.evaluate(() => [...document.querySelectorAll('button, .row summary, .top a, .bottom a')]
      .filter((el) => el.offsetParent && el.getBoundingClientRect().height < 43.5).map((el) => el.textContent.trim()));
    assert.deepStrictEqual(small, [], 'touch targets under 44px');

    /* keyboard only: 1 picks, 1 holds, 2 lets go, Backspace undoes */
    const kb = await open({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }, base + '?lang=en');
    await kb.waitForFunction(() => window.piStage && window.piStage.state().ready);
    await kb.keyboard.press('1');
    await kb.keyboard.press('1');
    assert.strictEqual(await kb.locator('.cost').count(), 2);
    await kb.keyboard.press('Backspace');
    assert.strictEqual(await kb.locator('.cost').count(), 1);
    await kb.keyboard.press('2');
    await waitCard(kb, 2);

    /* a damaged saved session starts over instead of leaving a blank page */
    await kb.evaluate(() => localStorage.setItem('pi_v7', JSON.stringify({ v: window.Olcum.VERSION, seed: 1, answers: [{ id: 'nope' }], cur: null, history: [] })));
    await kb.reload();
    await kb.waitForFunction(() => window.piStage && window.piStage.state().ready);
    assert.ok((await kb.locator('.count').innerText()).startsWith('1 /'));

    /* a tap on a pan is a choice */
    const tap = await open({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }, base + '?lang=en');
    await tap.waitForFunction(() => window.piStage && window.piStage.state().ready);
    await settle(tap);
    /* the balance sits in the free part of the canvas, its left pan about a sixth of the way in */
    const box = await tap.locator('.stage-focus').boundingBox();
    let chosen = false;
    for (const [fx, fy] of [[0.17, 0.55], [0.17, 0.58], [0.19, 0.52], [0.16, 0.61], [0.2, 0.56], [0.15, 0.5]]) {
      await tap.mouse.click(box.x + box.width * fx, box.y + box.height * fy);
      chosen = (await tap.locator('.decided').count()) === 1;
      if (chosen) break;
    }
    assert.ok(chosen, 'clicking the left pan chooses');

    /* without WebGL the paper stands on its own */
    const flatBrowser = await chromium.launch({ args: ['--disable-webgl', '--disable-webgl2'] });
    try {
      const flat = await open({ viewport: { width: 1280, height: 800 } }, base + '?lang=en', flatBrowser);
      await flat.waitForFunction(() => document.body.classList.contains('no-stage'));
      await flat.click('[data-act="choose"][data-arg="a"]');
      assert.strictEqual(await flat.locator('.cost').count(), 1);
      for (let i = errors.length - 1; i >= 0; i--) if (/WebGL/i.test(errors[i])) errors.splice(i, 1);
    } finally {
      await flatBrowser.close();
    }

    for (const lang of ['tr', 'en', 'es']) {
      const method = await open({ viewport: { width: 390, height: 844 } }, base + 'yontem.html?lang=' + lang);
      assert.strictEqual(await method.locator('.doc h1:visible').count(), 1);
      assert.strictEqual(await overflow(method), 0, 'method page ' + lang);
    }

    assert.deepStrictEqual(errors, []);
    assert.deepStrictEqual(external, [], 'the page must not call other hosts');
    console.log('e2e ok');
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
