'use strict';
/* ========== 通用工具 ========== */
const U = {
  $: (s, r = document) => r.querySelector(s),
  $$: (s, r = document) => Array.from(r.querySelectorAll(s)),
  esc: s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  pad: n => String(n).padStart(2, '0'),
  num: n => Number(n).toLocaleString('en-US'),
  sleep: ms => new Promise(r => setTimeout(r, ms)),
  rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  },
  hash(str) {
    let h = 2166136261;
    for (const c of str) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
    return h >>> 0;
  },
  ago(days, h = 12, m = 0) {
    const d = new Date();
    d.setDate(d.getDate() - days);
    d.setHours(h, m, 0, 0);
    return d;
  },
  date: d => `${d.getFullYear()}-${U.pad(d.getMonth() + 1)}-${U.pad(d.getDate())}`,
  cdate: d => `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`,
  md: d => `${d.getMonth() + 1}月${d.getDate()}日`,
  time: d => `${U.pad(d.getHours())}:${U.pad(d.getMinutes())}`,
  dt: d => `${U.date(d)} ${U.time(d)}`,
  week: d => '星期' + '日一二三四五六'[d.getDay()],
  sameDay: (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(),
  rel(d) {
    const now = new Date();
    const days = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    if (days === 0) return '今天';
    if (days === 1) return '昨天';
    if (days < 7) return days + '天前';
    if (d.getFullYear() === now.getFullYear()) return `${d.getMonth() + 1}月${d.getDate()}日`;
    return U.date(d);
  },
  shuffle(arr, r = Math.random) {
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    return arr;
  },
};

/* ========== 存档 ========== */
const SAVE_KEY = 'weidu.save.v1';
let S = null;   // 存档状态
let W = null;   // 由玩家信息生成的世界数据
U.newState = () => ({ v: 1, player: null, seen: {}, flags: {}, zhou: [], tabs: null, ending: null, weather: null, muted: false, created: Date.now() });
U.load = () => {
  try { S = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { S = null; }
  if (!S || S.v !== 1) S = U.newState();
  return S;
};
U.save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* 隐私模式 */ } };
U.reset = () => { try { localStorage.removeItem(SAVE_KEY); } catch (e) { } location.reload(); };

/* ========== 声音（全部用 WebAudio 合成，无外部资源） ========== */
const SFX = {
  ctx: null,
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = S && S.muted ? 0 : 0.8;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },
  tone(freq, t0, dur, vol = 0.15, type = 'sine') {
    const c = this.ensure(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(this.master);
    o.start(t0); o.stop(t0 + dur + 0.05);
  },
  ding() { const c = this.ensure(); if (!c) return; const t = c.currentTime; this.tone(1318.5, t, 0.5, 0.06); this.tone(1760, t + 0.09, 0.8, 0.045); },
  click() { const c = this.ensure(); if (!c) return; this.tone(2200, c.currentTime, 0.04, 0.02, 'square'); },
  error() { const c = this.ensure(); if (!c) return; const t = c.currentTime; this.tone(220, t, 0.18, 0.06, 'triangle'); this.tone(196, t + 0.12, 0.25, 0.06, 'triangle'); },
  unlock() { const c = this.ensure(); if (!c) return; const t = c.currentTime;[659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, t + i * 0.08, 0.6, 0.05)); },
  thud() {
    const c = this.ensure(); if (!c) return;
    const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(28, t + 1.6);
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 2);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 2.1);
    // 碎裂噪声
    const len = c.sampleRate * 1.2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const n = c.createBufferSource(), ng = c.createGain(), hp = c.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 2500;
    n.buffer = buf; ng.gain.value = 0.12; n.connect(hp); hp.connect(ng); ng.connect(this.master); n.start(t + 0.05);
  },
  setMuted(m) {
    S.muted = m; U.save();
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.1);
  },
};

/* 八音盒：原创五声音阶旋律 + 柔和垫音 */
const MUSIC = {
  playing: false,
  start() {
    if (this.playing) return;
    const c = SFX.ensure(); if (!c) return;
    this.playing = true;
    this.pad = c.createGain(); this.pad.gain.value = 0.0001; this.pad.connect(SFX.master);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 800; lp.connect(this.pad);
    this.oscs = [130.81, 196.0, 261.63, 293.66].map((f, i) => {
      const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = i % 2 ? 7 : -7;
      o.connect(lp); o.start(); return o;
    });
    this.pad.gain.linearRampToValueAtTime(0.03, c.currentTime + 8);
    const C5 = 523.25, D5 = 587.33, E5 = 659.25, G5 = 783.99, A5 = 880, G4 = 392, A4 = 440, C6 = 1046.5;
    const notes = [E5, 0, G5, 0, A5, 0, G5, E5, D5, 0, 0, 0, C5, 0, D5, E5, G4, 0, A4, 0, C5, 0, D5, 0, E5, 0, 0, 0, 0, 0, 0, 0,
      A4, 0, C5, 0, D5, 0, E5, G5, A5, 0, G5, 0, E5, 0, 0, 0, D5, 0, E5, D5, C5, 0, A4, 0, C5, 0, 0, 0, 0, 0, C6, 0];
    let i = 0, next = c.currentTime + 0.6;
    const beat = 0.6;
    const sched = () => {
      while (next < c.currentTime + 1.2) {
        const n = notes[i % notes.length];
        if (n) { SFX.tone(n, next, 2.6, 0.05); SFX.tone(n * 2, next, 1.0, 0.008); }
        next += beat; i++;
      }
    };
    sched(); this.timer = setInterval(sched, 200);
  },
  swell() { if (this.pad) this.pad.gain.linearRampToValueAtTime(0.06, SFX.ctx.currentTime + 4); },
  soften() { if (this.pad) this.pad.gain.linearRampToValueAtTime(0.025, SFX.ctx.currentTime + 6); },
};
