/* Sounds of a weighing counter, synthesised on the spot: no audio files. */
(function () {
  'use strict';
  var ctx = null;
  var muted = false;
  try { muted = localStorage.getItem('pi_mute') === '1'; } catch (e) { /* private mode */ }

  function audio() {
    if (muted) return null;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!ctx) ctx = new Ctx();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx.state === 'closed' ? null : ctx;
  }

  function tone(freq, length, gain, type, slide) {
    var a = audio();
    if (!a) return;
    var t = a.currentTime;
    var osc = a.createOscillator();
    var vol = a.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (slide) osc.frequency.exponentialRampToValueAtTime(slide, t + length);
    vol.gain.setValueAtTime(gain, t);
    vol.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(vol).connect(a.destination);
    osc.start(t);
    osc.stop(t + length);
  }

  var sounds = {
    /* iron on brass: low thud plus inharmonic ring */
    sayi: function () { tone(130, 0.22, 0.22, 'sine', 55); tone(1187, 0.35, 0.035, 'triangle'); tone(1843, 0.22, 0.02, 'triangle'); },
    /* wooden figure: soft knock */
    yuz: function () { tone(320, 0.11, 0.18, 'triangle', 190); tone(760, 0.06, 0.05, 'sine'); },
    /* the house: two small bells */
    sen: function () { tone(523, 0.4, 0.07, 'sine'); tone(392, 0.5, 0.07, 'sine'); tone(95, 0.2, 0.16, 'sine', 50); },
    block: function () { tone(180, 0.16, 0.18, 'triangle', 90); },
    pick: function () { tone(440, 0.09, 0.08, 'square', 660); },
    held: function () { tone(196, 0.5, 0.18, 'triangle'); tone(294, 0.5, 0.11, 'triangle'); tone(392, 0.6, 0.08, 'sine'); },
    broke: function () { tone(320, 0.55, 0.14, 'sawtooth', 48); tone(1290, 0.4, 0.04, 'triangle', 500); tone(90, 0.4, 0.22, 'sine', 40); }
  };

  window.Ses = {
    play: function (name) { if (sounds[name]) sounds[name](); },
    muted: function () { return muted; },
    toggle: function () {
      muted = !muted;
      try { localStorage.setItem('pi_mute', muted ? '1' : '0'); } catch (e) { /* private mode */ }
      return muted;
    }
  };
})();
