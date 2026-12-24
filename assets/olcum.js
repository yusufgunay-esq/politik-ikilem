/* Measurement core of Political Dilemma (v7). Pure functions, no DOM: used by app.js and tests. */
(function (root) {
  'use strict';

  var VERSION = '7.0';
  var RUNGS = 3;

  /* Fixed catalogue. The order here is the share-code order: append only, never reorder. */
  var AXES = [
    { id: 'usul', cases: ['sel', 'delil'] },
    { id: 'mahremiyet', cases: ['salgin', 'hesap'] },
    { id: 'ifade', cases: ['bulusma', 'senlik'] },
    { id: 'yerel', cases: ['il', 'sehir'] },
    { id: 'piyasa', cases: ['kira', 'taksi'] },
    { id: 'dunya', cases: ['baraj', 'gida'] }
  ];
  var CASES = [];
  AXES.forEach(function (ax) {
    ax.cases.forEach(function (id) { CASES.push({ id: id, axis: ax.id }); });
  });

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(list, rand) {
    var out = list.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  /* The three kinds of cost: a number, a face, yourself. */
  var KINDS = ['sayi', 'yuz', 'sen'];
  var PERMS = [
    ['sayi', 'yuz', 'sen'], ['sayi', 'sen', 'yuz'], ['yuz', 'sayi', 'sen'],
    ['yuz', 'sen', 'sayi'], ['sen', 'sayi', 'yuz'], ['sen', 'yuz', 'sayi']
  ];

  /* One case of every axis in the first half, its mirror in the second half, same axis order:
     every mirror pair is exactly six cases apart. Which twin comes first and which option is
     listed first are counterbalanced by the seed. Each of the six cost orders is used twice,
     so every kind of cost appears four times in every position. */
  function buildOrder(seed) {
    var rand = rng(seed);
    var first = [], second = [];
    var costs = shuffle(PERMS.concat(PERMS), rand);
    shuffle(AXES, rand).forEach(function (ax) {
      var flip = rand() < 0.5;
      first.push({ id: ax.cases[flip ? 1 : 0], swap: rand() < 0.5 });
      second.push({ id: ax.cases[flip ? 0 : 1], swap: rand() < 0.5 });
    });
    return first.concat(second).map(function (slot, i) {
      slot.costs = costs[i];
      return slot;
    });
  }

  /* Firmness 1..3 = switched at that cost step; 4 = never switched. */
  function firmness(survived, switched) {
    return switched ? survived + 1 : RUNGS + 1;
  }

  function byId(answers) {
    var map = {};
    (answers || []).forEach(function (a) { map[a.id] = a; });
    return map;
  }

  function score(answers) {
    var map = byId(answers);
    var axes = AXES.map(function (ax) {
      var x = map[ax.cases[0]] || null;
      var y = map[ax.cases[1]] || null;
      var both = Boolean(x && y);
      var same = both && x.dir === y.dir;
      return {
        id: ax.id,
        answers: [x, y],
        same: same,
        flip: both && !same,
        doublePrice: same && Math.abs(x.f - y.f) >= 2,
        pole: same ? x.dir : null,
        mean: same ? (x.f + y.f) / 2 : null
      };
    });
    var bends = {};
    KINDS.forEach(function (k) { bends[k] = { turned: 0, seen: 0, rate: 0 }; });
    (answers || []).forEach(function (a) {
      (a.seen || []).forEach(function (k) { if (bends[k]) bends[k].seen += 1; });
      if (a.turned && bends[a.turned]) bends[a.turned].turned += 1;
    });
    KINDS.forEach(function (k) { if (bends[k].seen) bends[k].rate = bends[k].turned / bends[k].seen; });
    var top = KINDS.slice().sort(function (p, q) { return bends[q].rate - bends[p].rate; });
    /* A kind is named only when it clearly leads: ties are reported as mixed. */
    var weakest = bends[top[0]].rate === 0 ? 'none' : bends[top[0]].rate > bends[top[1]].rate ? top[0] : 'mixed';
    var kept = axes.filter(function (a) { return a.same; });
    var ranked = kept.slice().sort(function (p, q) { return q.mean - p.mean; });
    var firmest = ranked[0] || null;
    var softest = ranked.length > 1 && ranked[ranked.length - 1].mean < ranked[0].mean
      ? ranked[ranked.length - 1] : null;
    return {
      axes: axes,
      bends: bends,
      weakest: weakest,
      sameCount: kept.length,
      evenCount: kept.filter(function (a) { return !a.doublePrice; }).length,
      never: (answers || []).filter(function (a) { return a.f === RUNGS + 1; }).length,
      firmest: firmest,
      softest: softest
    };
  }

  /* Share code: 3 bits per case (side + firmness) in catalogue order. */
  function encode(answers) {
    var map = byId(answers);
    var n = BigInt(0);
    for (var i = 0; i < CASES.length; i++) {
      var a = map[CASES[i].id];
      if (!a) return null;
      n = (n << BigInt(3)) | BigInt((a.dir === 'b' ? 4 : 0) | (a.f - 1));
    }
    return '7.' + n.toString(36);
  }

  function decode(code) {
    var m = /^7\.([0-9a-z]{1,8})$/.exec(code || '');
    if (!m) return null;
    var n = BigInt(0);
    for (var i = 0; i < m[1].length; i++) n = n * BigInt(36) + BigInt(parseInt(m[1][i], 36));
    if (n >> BigInt(3 * CASES.length)) return null;
    var out = [];
    for (var k = CASES.length - 1; k >= 0; k--) {
      var v = Number(n & BigInt(7));
      out.unshift({ id: CASES[k].id, dir: v & 4 ? 'b' : 'a', f: (v & 3) + 1 });
      n >>= BigInt(3);
    }
    return out;
  }

  var api = {
    VERSION: VERSION, RUNGS: RUNGS, AXES: AXES, CASES: CASES, KINDS: KINDS,
    buildOrder: buildOrder, firmness: firmness, score: score, encode: encode, decode: decode
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Olcum = api;
})(this);
