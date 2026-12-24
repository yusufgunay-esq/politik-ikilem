/* Political Dilemma v7 interface. The HTML is the source of truth; the 3D stage mirrors it.
   Measurement lives in olcum.js. */
(function () {
  'use strict';

  var O = window.Olcum;
  var D = window.DILLER;
  var KEY = 'pi_v7';
  var LANGS = ['tr', 'en', 'es'];
  var ADVANCE_MS = 1900;

  var app = document.getElementById('app');
  var live = document.getElementById('live');
  var stageBox = document.getElementById('stage');
  var lang = pickLang();
  var friend = readFriend();
  var state = load() || fresh();
  var advanceTimer = null;
  var shownAt = Date.now();
  var shownStep = '';
  var keyboard = false;
  var stage = null;

  function pickLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(q) >= 0) return q;
    var saved = store('pi_lang');
    if (LANGS.indexOf(saved) >= 0) return saved;
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) >= 0 ? nav : 'en';
  }

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (e) { /* private mode: the session simply is not kept */ }
    return null;
  }

  function readFriend() {
    var m = /^#k=(.+)$/.exec(location.hash);
    return m ? O.decode(m[1]) : null;
  }

  function fresh() {
    var seed = (Math.random() * 4294967296) >>> 0;
    return { v: O.VERSION, seed: seed, answers: [], cur: null, history: [] };
  }

  function side(dir) { return dir === 'a' || dir === 'b'; }

  /* A half-written or hand-edited session must not leave a blank page: start over instead. */
  function load() {
    try {
      var s = JSON.parse(store(KEY));
      if (!s || s.v !== O.VERSION || typeof s.seed !== 'number' || !Array.isArray(s.answers) || !Array.isArray(s.history)) return null;
      var slots = O.buildOrder(s.seed);
      var sound = s.answers.length <= slots.length && s.answers.every(function (x, i) {
        return x && x.id === slots[i].id && side(x.dir) && x.f >= 1 && x.f <= O.RUNGS + 1 && Array.isArray(x.seen) && Array.isArray(x.ms);
      });
      var cur = s.cur;
      if (sound && cur) {
        sound = s.answers.length < slots.length && cur.id === slots[s.answers.length].id && side(cur.dir) &&
          cur.survived >= 0 && cur.survived <= O.RUNGS && Array.isArray(cur.ms);
      }
      return sound ? s : null;
    } catch (e) { return null; }
  }

  function save() { store(KEY, JSON.stringify(state)); }

  function T() { return D[lang]; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fill(s, vars) {
    return s.replace(/\{(\w+)\}/g, function (_, k) { return vars[k]; });
  }

  function order() { return O.buildOrder(state.seed); }

  function axisOf(caseId) {
    return O.CASES.filter(function (c) { return c.id === caseId; })[0].axis;
  }

  function sidesOf(slot) { return slot.swap ? ['b', 'a'] : ['a', 'b']; }

  function isDone() { return state.answers.length >= O.CASES.length; }

  /* How many cost cards are on the table for the current case. */
  function shownCosts(cur) {
    return cur.done ? (cur.switched ? cur.survived + 1 : O.RUNGS) : cur.survived + 1;
  }

  function sound(name) { if (window.Ses) window.Ses.play(name); }

  /* ---------- actions ---------- */

  function snapshot() {
    state.history.push(JSON.stringify({ answers: state.answers, cur: state.cur }));
    if (state.history.length > 60) state.history.shift();
  }

  function busy() { return advanceTimer !== null; }

  function choose(dir) {
    if (busy() || state.cur || isDone()) return;
    snapshot();
    var slot = order()[state.answers.length];
    state.cur = { id: slot.id, dir: dir, survived: 0, switched: false, done: false, ms: [Date.now() - shownAt] };
    sound('pick');
    after();
  }

  function answerRung(keeps) {
    var cur = state.cur;
    if (busy() || !cur || cur.done) return;
    snapshot();
    cur.ms.push(Date.now() - shownAt);
    if (keeps) {
      cur.survived += 1;
      cur.done = cur.survived >= O.RUNGS;
    } else {
      cur.switched = true;
      cur.done = true;
    }
    if (cur.done) sound(cur.switched ? 'broke' : 'held');
    after();
  }

  function commit() {
    var cur = state.cur;
    advanceTimer = null;
    if (!cur || !cur.done) return;
    var slot = order()[state.answers.length];
    var seen = slot.costs.slice(0, shownCosts(cur));
    state.answers.push({
      id: cur.id, dir: cur.dir,
      f: O.firmness(cur.survived, cur.switched),
      seen: seen,
      turned: cur.switched ? seen[seen.length - 1] : null,
      ms: cur.ms
    });
    state.cur = null;
    save();
    render({ top: true });
  }

  function after() {
    save();
    render({});
    if (state.cur && state.cur.done) advanceTimer = setTimeout(commit, ADVANCE_MS);
  }

  function undo() {
    if (!state.history.length) return;
    clearTimeout(advanceTimer);
    advanceTimer = null;
    var prev = JSON.parse(state.history.pop());
    var movedBack = prev.answers.length < state.answers.length && !prev.cur;
    state.answers = prev.answers;
    state.cur = prev.cur;
    save();
    render({ top: movedBack });
  }

  function restart() {
    if ((state.answers.length || state.cur) && !window.confirm(T().ui.restartConfirm)) return;
    clearTimeout(advanceTimer);
    advanceTimer = null;
    state = fresh();
    store(KEY, null);
    render({ top: true });
  }

  function setLang(code) {
    if (LANGS.indexOf(code) < 0 || code === lang) return;
    lang = code;
    store('pi_lang', code);
    var url = new URL(location.href);
    url.searchParams.set('lang', code);
    history.replaceState(null, '', url);
    render({});
  }

  function shareUrl() {
    var url = new URL(location.href);
    url.search = '?lang=' + lang;
    url.hash = 'k=' + O.encode(state.answers);
    return url.toString();
  }

  function share() {
    var ui = T().ui;
    var url = shareUrl();
    var note = document.getElementById('shareNote');
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      navigator.share({ title: ui.brand, text: ui.shareText, url: url }).catch(function () {});
      return;
    }
    var fail = function () { note.innerHTML = esc(ui.copyFail) + ' <span class="url">' + esc(url) + '</span>'; };
    if (!navigator.clipboard) { fail(); return; }
    navigator.clipboard.writeText(url).then(function () { note.textContent = ui.copied; }, fail);
  }

  function download() {
    var data = {
      instrument: 'politik-ikilem',
      version: O.VERSION,
      lang: lang,
      seed: state.seed,
      exportedAt: new Date().toISOString(),
      scale: 'firmness 1..3 = let go at that cost; 4 = never. costs: sayi = number, yuz = face, sen = own stake',
      answers: state.answers.map(function (a, i) {
        return {
          position: i + 1, case: a.id, axis: axisOf(a.id), side: a.dir, firmness: a.f,
          costsSeen: a.seen, letGoAt: a.turned, decisionMs: a.ms
        };
      })
    };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'politik-ikilem-' + state.seed + '.json';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  /* ---------- views ---------- */

  function progress(done) {
    var total = O.CASES.length;
    var ticks = '';
    for (var i = 0; i < total; i++) {
      ticks += '<i class="' + (i < done ? 'done' : i === done ? 'now' : '') + '"></i>';
    }
    return '<div class="progress"><span class="count">' + fill(T().ui.of, { n: done + 1, total: total }) +
      '</span><span class="ticks" aria-hidden="true">' + ticks + '</span></div>';
  }

  function cardView(animate) {
    var t = T();
    var ui = t.ui;
    var index = state.answers.length;
    var slot = order()[index];
    var c = t.cases[slot.id];
    var cur = state.cur;
    var intro = index === 0 && !cur;
    var body = '';

    if (!cur) {
      body = '<p class="ask">' + esc(ui.pick) + '</p><div class="options">' + sidesOf(slot).map(function (s, i) {
        return '<button class="option" data-act="choose" data-arg="' + s + '"><b aria-hidden="true">' + (i + 1) +
          '</b><span>' + esc(c[s]) + '</span></button>';
      }).join('') + '</div>';
    } else {
      var texts = cur.dir === 'a' ? c.la : c.lb;
      var shown = shownCosts(cur);
      body = '<p class="decided"><span class="label">' + esc(ui.choice) + '</span>' + esc(c[cur.dir]) + '</p>';
      /* newest first: the fresh cost is always next to the buttons' eye line, older ones fold under it */
      body += '<ol class="costs" reversed>';
      for (var i = shown - 1; i >= 0; i--) {
        var kind = slot.costs[i];
        var cls = 'cost ' + kind;
        if (animate && !cur.done && i === shown - 1) cls += ' in';
        if (cur.done && cur.switched && i === shown - 1) cls += ' broke';
        if (i < shown - 1) cls += ' old';
        body += '<li class="' + cls + '"><span class="label"><i aria-hidden="true"></i>' + esc(t.kinds[kind]) + '</span><p>' +
          esc(texts[kind]) + '</p></li>';
      }
      body += '</ol>';
      if (cur.done) {
        body += '<p class="stamp' + (cur.switched ? '' : ' held') + '"><b>' + esc(cur.switched ? ui.turned : ui.held) + '</b><span>' +
          esc(cur.switched ? fill(ui.switchedAt, { n: cur.survived + 1 }) : ui.neverSwitched) + '</span></p>';
      }
    }

    var controls = cur && !cur.done
      ? '<div class="controls"><p class="ask">' + esc(ui.still) + '</p><div class="pair">' +
        '<button class="btn hold" data-act="keep">' + esc(ui.keep) + '</button>' +
        '<button class="btn drop" data-act="change">' + esc(ui.change) + '</button></div></div>'
      : '';

    var hero = intro
      ? '<header class="hero">' + (friend ? '<p class="friend">' + esc(ui.friend) + '</p>' : '') +
        '<h1>' + ui.hero + '</h1><p>' + esc(ui.sub) + '</p></header>'
      : '<h1 class="sr">' + esc(ui.brand) + '</h1>';

    var foot = state.history.length
      ? '<div class="foot"><button class="link" data-act="undo">' + esc(ui.undo) + '</button>' +
        '<button class="link" data-act="restart">' + esc(ui.restart) + '</button></div>'
      : '';

    return hero + progress(index) + '<article class="slip"><h2>' + esc(c.title) + '</h2>' +
      '<p class="story' + (cur ? ' small' : '') + '">' + esc(c.story) + '</p>' + body + '</article>' + controls + foot;
  }

  function dotPosition(a) {
    var offset = 11 + (a.f - 1) * 12.4;
    return a.dir === 'a' ? 50 - offset : 50 + offset;
  }

  function outcome(a) {
    var ui = T().ui;
    return a.f > O.RUNGS ? ui.neverSwitched : fill(ui.switchedAt, { n: a.f });
  }

  function chartRow(ax, friendMap) {
    var t = T();
    var names = t.axes[ax.id];
    var tag = ax.flip ? t.ui.flipTag : ax.doublePrice ? t.ui.doubleTag : '';
    var lanes = ax.answers.map(function (a, i) {
      var f = friendMap[a.id];
      return '<span class="lane">' +
        (f ? '<i class="dot friend" style="left:' + dotPosition(f) + '%"></i>' : '') +
        '<i class="dot d' + (i + 1) + '" style="left:' + dotPosition(a) + '%"></i></span>';
    }).join('');
    var detail = ax.answers.map(function (a, i) {
      var c = t.cases[a.id];
      var f = friendMap[a.id];
      return '<li><i class="dot d' + (i + 1) + '" aria-hidden="true"></i><div><b>' + esc(c.title) + '</b><p>' + esc(c[a.dir]) +
        '</p><small>' + esc(outcome(a)) + (a.turned ? ' · ' + esc(t.kinds[a.turned]) : '') + '</small>' +
        (f ? '<small class="theirs">' + esc(t.ui.legendFriend) + ': ' + esc(names[f.dir]) + ' · ' + esc(outcome(f)) + '</small>' : '') +
        '</div></li>';
    }).join('');
    return '<details class="row' + (ax.flip ? ' flip' : '') + '"><summary>' +
      '<span class="name">' + esc(names.name) + (tag ? ' <em>' + esc(tag) + '</em>' : '') + '</span>' +
      '<span class="pole left">' + esc(names.a) + '</span>' +
      '<span class="track">' + lanes + '</span>' +
      '<span class="pole right">' + esc(names.b) + '</span>' +
      '</summary><ul>' + detail + '</ul></details>';
  }

  function question(result) {
    var t = T();
    var pick = result.axes.filter(function (a) { return a.flip; })[0];
    if (pick) {
      return fill(t.ui.askFlip, {
        x: t.cases[pick.answers[0].id].title, px: t.axes[pick.id][pick.answers[0].dir],
        y: t.cases[pick.answers[1].id].title, py: t.axes[pick.id][pick.answers[1].dir]
      });
    }
    pick = result.axes.filter(function (a) { return a.doublePrice; })[0];
    if (pick) {
      return fill(t.ui.askDouble, {
        x: t.cases[pick.answers[0].id].title, y: t.cases[pick.answers[1].id].title
      });
    }
    return t.ui.askClean;
  }

  function resultsView() {
    var t = T();
    var ui = t.ui;
    var r = O.score(state.answers);
    var friendMap = {};
    (friend || []).forEach(function (a) { friendMap[a.id] = a; });

    var headline = r.sameCount === 6 ? ui.headlineAll
      : r.sameCount === 0 ? ui.headlineNone
        : fill(ui.headline, { n: r.sameCount });

    var bends = O.KINDS.map(function (k) {
      var b = r.bends[k];
      return '<li class="' + k + (r.weakest === k ? ' top' : '') + '"><span><i aria-hidden="true"></i>' + esc(ui.bends[k]) + '</span>' +
        '<span class="bar"><span style="width:' + Math.round(b.rate * 100) + '%"></span></span>' +
        '<b>' + b.turned + ' / ' + b.seen + '</b></li>';
    }).join('');

    var side = function (ax) { return t.axes[ax.id][ax.pole]; };
    var facts = '';
    if (r.firmest) facts += '<div><dt>' + esc(ui.firmest) + '</dt><dd>' + esc(side(r.firmest)) + '</dd></div>';
    if (r.softest) facts += '<div><dt>' + esc(ui.softest) + '</dt><dd>' + esc(side(r.softest)) + '</dd></div>';
    facts += '<div><dt>' + esc(ui.never) + '</dt><dd>' + r.never + ' / ' + O.CASES.length + '</dd></div>';

    var counter = '';
    if (r.firmest) {
      var c = t.counter[r.firmest.id][r.firmest.pole];
      counter = '<aside class="note"><h2>' + esc(ui.counterTitle) + ': ' + esc(side(r.firmest)) + '</h2><p>' +
        esc(c.text) + '</p><cite>' + esc(c.who) + ' (' + esc(ui.paraphrase) + ')</cite></aside>';
    }

    return '<div class="results"><article class="slip">' +
      '<p class="label">' + esc(ui.resultsKicker) + '</p><h1 tabindex="-1">' + ui.weakest[r.weakest] + '</h1>' +
      '<h2 class="sub">' + esc(ui.bendsTitle) + '</h2><ul class="bends">' + bends + '</ul><p class="hint">' + esc(ui.bendsNote) + '</p>' +
      '</article>' +
      '<article class="slip chart"><h2 class="big">' + headline + '</h2>' +
      '<p class="hint">' + esc(ui.chartHint) + '</p>' +
      '<p class="legend"><span><i class="dot d1"></i>' + esc(ui.legend1) + '</span><span><i class="dot d2"></i>' + esc(ui.legend2) + '</span>' +
      (friend ? '<span><i class="dot friend"></i>' + esc(ui.legendFriend) + '</span>' : '') + '</p>' +
      r.axes.map(function (ax) { return chartRow(ax, friendMap); }).join('') +
      '<dl class="facts">' + facts + '</dl></article>' +
      '<aside class="note"><h2>' + esc(ui.askTitle) + '</h2><p>' + esc(question(r)) + '</p></aside>' + counter +
      '<div class="actions"><button class="btn hold" data-act="share">' + esc(ui.share) + '</button>' +
      '<button class="btn" data-act="download">' + esc(ui.download) + '</button>' +
      '<button class="btn" data-act="restart">' + esc(ui.restart) + '</button></div>' +
      '<p class="fine" id="shareNote" role="status">' + esc(ui.shareNote) + '</p></div>';
  }

  /* ---------- the 3D stage ---------- */

  function stageView() {
    var t = T();
    if (isDone()) {
      var r = O.score(state.answers);
      var bends = {};
      O.KINDS.forEach(function (k) { bends[k] = { rate: r.bends[k].rate, label: t.kinds[k] }; });
      return { mode: 'results', bends: bends };
    }
    var slot = order()[state.answers.length];
    var cur = state.cur;
    var view = { mode: 'case', key: state.seed + ':' + state.answers.length, dir: null, costs: [] };
    if (cur) {
      view.dir = cur.dir;
      view.pickedSide = String(sidesOf(slot).indexOf(cur.dir) + 1);
      view.outcome = cur.done ? (cur.switched ? 'broke' : 'held') : 'asking';
      view.costs = slot.costs.slice(0, shownCosts(cur)).map(function (k) { return { type: k, label: t.kinds[k] }; });
    }
    return view;
  }

  function onStage(type, value) {
    if (type === 'land') { sound(value); return; }
    if (type === 'fail') { document.body.classList.add('no-stage'); return; }
    if (type === 'pick' && !isDone() && !state.cur) {
      var slot = order()[state.answers.length];
      choose(sidesOf(slot)[value === 'left' ? 0 : 1]);
    }
  }

  function startStage() {
    if (!window.Sahne) return;
    var make = function () {
      stage = window.Sahne.create(stageBox, onStage);
      if (!stage) { document.body.classList.add('no-stage'); return; }
      window.piStage = stage;
      stage.show(stageView());
    };
    /* canvas lettering needs the display face loaded first */
    if (document.fonts && document.fonts.load) document.fonts.load('600 40px Bodoni', 'Yüz').then(make, make);
    else make();
  }

  /* ---------- render ---------- */

  function chrome() {
    var ui = T().ui;
    document.documentElement.lang = lang;
    document.title = ui.title;
    document.getElementById('brand').textContent = ui.brand;
    document.getElementById('methodLink').textContent = ui.method;
    document.getElementById('methodLink').href = 'yontem.html?lang=' + lang;
    document.getElementById('footMethod').textContent = ui.method;
    document.getElementById('footMethod').href = 'yontem.html?lang=' + lang;
    document.getElementById('footSource').textContent = ui.source;
    document.getElementById('footPrivacy').textContent = ui.privacy;
    document.getElementById('skip').textContent = ui.skip;
    document.getElementById('stageHint').textContent = ui.stageHint;
    stageBox.setAttribute('aria-label', ui.stageLabel);
    var muted = window.Ses && window.Ses.muted();
    var toggle = document.getElementById('soundToggle');
    toggle.setAttribute('aria-pressed', String(!muted));
    toggle.setAttribute('aria-label', muted ? ui.soundOff : ui.soundOn);
    toggle.title = muted ? ui.soundOff : ui.soundOn;
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
  }

  function announce() {
    var cur = state.cur;
    var t = T();
    if (cur) {
      var c = t.cases[cur.id];
      if (cur.done) return cur.switched ? fill(t.ui.switchedAt, { n: cur.survived + 1 }) : t.ui.neverSwitched;
      var slot = order()[state.answers.length];
      var kind = slot.costs[cur.survived];
      return t.kinds[kind] + ': ' + (cur.dir === 'a' ? c.la : c.lb)[kind] + ' ' + t.ui.still;
    }
    if (!isDone()) return t.cases[order()[state.answers.length].id].title;
    return t.ui.resultsKicker;
  }

  function render(opts) {
    chrome();
    var done = isDone();
    /* each principle has its own wall colour */
    document.body.setAttribute('data-wall', done ? 'sonuc' : axisOf(order()[state.answers.length].id));
    document.body.classList.toggle('is-results', done);
    document.body.classList.toggle('is-intro', !done && !state.answers.length && !state.cur);
    app.innerHTML = done ? resultsView() : cardView(!opts.first);
    if (stage) stage.show(stageView());
    if (!opts.first) live.textContent = announce();
    /* the decision clock restarts when the step changes, not on a mere redraw such as a new language */
    var step = state.seed + ':' + state.answers.length + ':' + (state.cur ? state.cur.survived + ':' + state.cur.done : 'pick');
    if (step !== shownStep) { shownStep = step; shownAt = Date.now(); }
    if (opts.top) window.scrollTo(0, 0);
    if (keyboard && !opts.first) {
      var focus = app.querySelector('.option, .pair .btn, .results h1');
      if (focus) focus.focus({ preventScroll: true });
    }
  }

  /* ---------- events ---------- */

  var actions = {
    choose: function (el) { choose(el.getAttribute('data-arg')); },
    keep: function () { answerRung(true); },
    change: function () { answerRung(false); },
    undo: undo,
    restart: restart,
    share: share,
    download: download,
    sound: function () { if (window.Ses && !window.Ses.toggle()) window.Ses.play('pick'); chrome(); }
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act], [data-lang]');
    if (!el) return;
    keyboard = e.detail === 0;
    if (el.hasAttribute('data-lang')) setLang(el.getAttribute('data-lang'));
    else actions[el.getAttribute('data-act')](el);
  });

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '1' || e.key === '2') {
      var buttons = app.querySelectorAll('.option, .pair .btn');
      var hit = buttons[Number(e.key) - 1];
      if (hit) { e.preventDefault(); hit.click(); }
    } else if (e.key === 'Backspace') {
      if (!isDone() && state.history.length) { e.preventDefault(); undo(); }
    }
  });

  window.addEventListener('hashchange', function () {
    friend = readFriend();
    render({ top: true });
  });

  /* A session closed during the short pause after the last step resumes cleanly. */
  if (state.cur && state.cur.done) advanceTimer = setTimeout(commit, ADVANCE_MS);
  render({ first: true });
  startStage();
})();
