'use strict';
const test = require('node:test');
const assert = require('node:assert');
const O = require('../assets/olcum.js');
const packs = { tr: require('../assets/dil-tr.js'), en: require('../assets/dil-en.js'), es: require('../assets/dil-es.js') };

const answersWith = (fn) => O.CASES.map((c, i) => ({ id: c.id, ...fn(c, i) }));

test('every order has all 12 cases once and keeps twins exactly six apart', () => {
  for (let seed = 0; seed < 3000; seed++) {
    const ids = O.buildOrder(seed).map((s) => s.id);
    assert.strictEqual(new Set(ids).size, 12);
    for (const ax of O.AXES) {
      assert.strictEqual(Math.abs(ids.indexOf(ax.cases[0]) - ids.indexOf(ax.cases[1])), 6, `seed ${seed} ${ax.id}`);
    }
  }
});

test('each session shows every kind of cost four times in every position', () => {
  for (let seed = 0; seed < 500; seed++) {
    const order = O.buildOrder(seed);
    for (let position = 0; position < 3; position++) {
      for (const kind of O.KINDS) {
        assert.strictEqual(order.filter((s) => s.costs[position] === kind).length, 4, `seed ${seed} ${kind} at ${position}`);
      }
    }
    for (const slot of order) assert.deepStrictEqual(slot.costs.slice().sort(), O.KINDS.slice().sort());
  }
});

test('order is counterbalanced: each twin comes first and each option is listed first about half the time', () => {
  let first = 0, swapped = 0;
  const n = 4000;
  for (let seed = 0; seed < n; seed++) {
    const order = O.buildOrder(seed * 7919 + 1);
    const ids = order.map((s) => s.id);
    if (ids.indexOf('sel') < ids.indexOf('delil')) first++;
    if (order[0].swap) swapped++;
  }
  assert.ok(Math.abs(first / n - 0.5) < 0.04, String(first / n));
  assert.ok(Math.abs(swapped / n - 0.5) < 0.04, String(swapped / n));
});

test('firmness: the cost you let go at, or 4 when never', () => {
  assert.strictEqual(O.firmness(0, true), 1);
  assert.strictEqual(O.firmness(2, true), 3);
  assert.strictEqual(O.firmness(3, false), 4);
});

test('score separates changed pans, two weights and consistent principles', () => {
  const plan = {
    sel: { dir: 'a', f: 4 }, delil: { dir: 'a', f: 4 },
    salgin: { dir: 'a', f: 4 }, hesap: { dir: 'b', f: 4 },
    bulusma: { dir: 'b', f: 1 }, senlik: { dir: 'b', f: 3 },
    il: { dir: 'a', f: 2 }, sehir: { dir: 'a', f: 1 },
    kira: { dir: 'b', f: 2 }, taksi: { dir: 'b', f: 2 },
    baraj: { dir: 'a', f: 3 }, gida: { dir: 'b', f: 3 }
  };
  const r = O.score(answersWith((c) => plan[c.id]));
  assert.strictEqual(r.sameCount, 4);
  assert.strictEqual(r.never, 4);
  assert.strictEqual(r.firmest.id, 'usul');
  assert.strictEqual(r.softest.id, 'yerel');
  assert.deepStrictEqual(r.axes.filter((a) => a.flip).map((a) => a.id), ['mahremiyet', 'dunya']);
  assert.deepStrictEqual(r.axes.filter((a) => a.doublePrice).map((a) => a.id), ['ifade']);
});

test('the let-go rate counts each kind over the times it was actually shown', () => {
  const seenAll = { seen: ['sayi', 'yuz', 'sen'], turned: null, f: 4, dir: 'a' };
  const face = { seen: ['yuz'], turned: 'yuz', f: 1, dir: 'a' };
  const r = O.score(answersWith((c, i) => (i < 6 ? face : seenAll)));
  assert.deepStrictEqual(r.bends.yuz, { turned: 6, seen: 12, rate: 0.5 });
  assert.deepStrictEqual(r.bends.sayi, { turned: 0, seen: 6, rate: 0 });
  assert.strictEqual(r.weakest, 'yuz');
});

test('a tie between kinds is reported as mixed, no reversal as none', () => {
  const tie = answersWith((c, i) => ({ dir: 'a', f: 1, seen: [['sayi', 'yuz'][i % 2]], turned: ['sayi', 'yuz'][i % 2] }));
  assert.strictEqual(O.score(tie).weakest, 'mixed');
  const held = answersWith(() => ({ dir: 'a', f: 4, seen: O.KINDS, turned: null }));
  assert.strictEqual(O.score(held).weakest, 'none');
});

test('score with nothing consistent has no heaviest or lightest', () => {
  const r = O.score(answersWith((c, i) => ({ dir: i % 2 ? 'b' : 'a', f: 2 })));
  assert.strictEqual(r.sameCount, 0);
  assert.strictEqual(r.firmest, null);
  assert.strictEqual(r.softest, null);
});

test('share code round-trips and rejects junk', () => {
  let x = 17;
  for (let run = 0; run < 500; run++) {
    const answers = answersWith(() => {
      x = (x * 48271) % 2147483647;
      return { dir: x % 2 ? 'a' : 'b', f: ((x >> 3) % 4) + 1 };
    });
    const code = O.encode(answers);
    assert.match(code, /^7\.[0-9a-z]{1,8}$/);
    assert.deepStrictEqual(O.decode(code), answers);
  }
  for (const bad of ['', 'x', '7.', '7.ZZ', '7.zzzzzzzz', '6.abc', '<script>']) assert.strictEqual(O.decode(bad), null, bad);
  assert.strictEqual(O.encode([{ id: 'sel', dir: 'a', f: 1 }]), null);
});

function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((k) => [k, shape(value[k])]));
  return typeof value;
}

test('language packs have identical structure and no empty string', () => {
  assert.deepStrictEqual(shape(packs.en), shape(packs.tr));
  assert.deepStrictEqual(shape(packs.es), shape(packs.tr));
  for (const [lang, pack] of Object.entries(packs)) {
    JSON.stringify(pack, (key, value) => {
      if (typeof value === 'string') assert.ok(value.trim().length > 0, `${lang} ${key}`);
      return value;
    });
  }
});

test('every case has all three kinds of cost on both sides, every axis its text', () => {
  for (const [lang, pack] of Object.entries(packs)) {
    assert.deepStrictEqual(Object.keys(pack.cases).sort(), O.CASES.map((c) => c.id).sort(), lang);
    for (const c of O.CASES) {
      assert.deepStrictEqual(Object.keys(pack.cases[c.id].la).sort(), O.KINDS.slice().sort(), `${lang} ${c.id} la`);
      assert.deepStrictEqual(Object.keys(pack.cases[c.id].lb).sort(), O.KINDS.slice().sort(), `${lang} ${c.id} lb`);
    }
    for (const ax of O.AXES) assert.ok(pack.axes[ax.id] && pack.counter[ax.id].a && pack.counter[ax.id].b, `${lang} ${ax.id}`);
  }
});

/* The method page says some costs in these pairs are identical; keep that claim true. */
test('the pairs described as sharing costs really share them', () => {
  for (const [lang, pack] of Object.entries(packs)) {
    const { bulusma, senlik, il, sehir, baraj, gida } = pack.cases;
    assert.strictEqual(bulusma.lb.sayi, senlik.lb.sayi, lang);
    assert.strictEqual(bulusma.lb.sen, senlik.lb.sen, lang);
    assert.strictEqual(bulusma.la.yuz, senlik.la.yuz, lang);
    assert.strictEqual(il.lb.yuz, sehir.lb.yuz, lang);
    assert.strictEqual(il.lb.sen, sehir.lb.sen, lang);
    assert.strictEqual(baraj.lb.sayi, gida.lb.sayi, lang);
    assert.strictEqual(baraj.lb.sen, gida.lb.sen, lang);
  }
});
