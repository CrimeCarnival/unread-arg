'use strict';
/* =========================================================
 * 星空：标题、终章、回访页共用
 * ========================================================= */
class Sky {
  constructor(canvas, { count = 0, drift = 0.02 } = {}) {
    this.c = canvas; this.x = canvas.getContext('2d');
    this.stars = []; this.texts = []; this.mode = 'drift'; this.t = 0; this.drift = drift; this.mx = 0; this.my = 0;
    this.resize(); addEventListener('resize', () => this.resize());
    addEventListener('pointermove', e => { this.mx = e.clientX / innerWidth - 0.5; this.my = e.clientY / innerHeight - 0.5; });
    for (let i = 0; i < count; i++) this.add(Math.random() * innerWidth, Math.random() * innerHeight);
    this.loop = this.loop.bind(this); this.running = true; requestAnimationFrame(this.loop);
  }
  resize() {
    const d = Math.min(2, devicePixelRatio || 1);
    this.w = innerWidth; this.h = innerHeight;
    this.c.width = this.w * d; this.c.height = this.h * d; this.x.setTransform(d, 0, 0, d, 0, 0);
  }
  add(x, y, o = {}) {
    const s = Object.assign({ x, y, hx: x, hy: y, tx: null, ty: null, r: 0.4 + Math.random() * 1.1, b: 0.35 + Math.random() * 0.65, sp: 0.5 + Math.random() * 2, ph: Math.random() * 7, g: 0, gt: 0, born: this.t, z: 0.2 + Math.random() }, o);
    this.stars.push(s); return s;
  }
  text(str, x, y) {
    this.texts.push({ s: str, x, y, vy: -(0.25 + Math.random() * 0.6), vx: (Math.random() - 0.5) * 0.3, life: 0, max: 160 + Math.random() * 160, f: 11 + Math.random() * 8 });
  }
  form(ch) {
    const off = document.createElement('canvas'), size = Math.min(this.w, this.h) * 0.62;
    off.width = this.w; off.height = this.h;
    const o = off.getContext('2d');
    o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle';
    o.font = `900 ${size}px "Songti SC","STSong","Noto Serif SC","SimSun",serif`;
    o.fillText(ch, this.w / 2, this.h / 2);
    const data = o.getImageData(0, 0, this.w, this.h).data, pts = [];
    const step = Math.max(3, Math.round(size / 75));
    for (let y = 0; y < this.h; y += step) for (let x = 0; x < this.w; x += step) if (data[(y * this.w + x) * 4 + 3] > 128) pts.push([x + (Math.random() - .5) * step, y + (Math.random() - .5) * step]);
    U.shuffle(pts);
    const ss = U.shuffle(this.stars.slice());
    ss.forEach((s, i) => { if (i < pts.length) { s.tx = pts[i][0]; s.ty = pts[i][1]; s.gt = 1; } else { s.tx = null; s.gt = 0; } });
    this.mode = 'form';
  }
  release() { this.stars.forEach(s => { s.tx = null; s.gt = 0; }); this.mode = 'drift'; }
  loop() {
    if (!this.running) return;
    const x = this.x, t = (this.t += 1);
    x.clearRect(0, 0, this.w, this.h);
    // 文字碎片
    x.textAlign = 'center';
    for (let i = this.texts.length - 1; i >= 0; i--) {
      const p = this.texts[i];
      p.life++; p.x += p.vx; p.y += p.vy;
      const k = p.life / p.max, a = k < 0.2 ? k / 0.2 : 1 - (k - 0.2) / 0.8;
      x.globalAlpha = Math.max(0, a) * 0.85; x.fillStyle = '#c9d3ee';
      x.font = `${p.f}px "PingFang SC","Microsoft YaHei",sans-serif`;
      x.fillText(p.s, p.x, p.y);
      if (p.life >= p.max) { this.texts.splice(i, 1); for (let j = 0; j < 3; j++) this.add(p.x + (Math.random() - .5) * 60, p.y + (Math.random() - .5) * 20); }
    }
    // 星星
    const px = this.mx * 14, py = this.my * 14;
    for (const s of this.stars) {
      if (s.tx != null) { s.x += (s.tx - s.x) * 0.045; s.y += (s.ty - s.y) * 0.045; }
      else {
        s.hx += Math.sin(t * 0.002 + s.ph) * this.drift; s.hy -= this.drift * 0.3 * s.z;
        if (s.hy < -5) s.hy = this.h + 5;
        s.x += (s.hx - s.x) * 0.02; s.y += (s.hy - s.y) * 0.02;
      }
      s.g += (s.gt - s.g) * 0.03;
      const fade = Math.min(1, (t - s.born) / 40);
      const a = s.b * (0.55 + 0.45 * Math.sin(t * 0.03 * s.sp + s.ph)) * fade;
      const r = s.r * (1 + s.g * 0.6);
      const dx = s.tx != null ? 0 : px * s.z, dy = s.tx != null ? 0 : py * s.z;
      if (s.g < 0.98) { x.globalAlpha = a * (1 - s.g); x.fillStyle = '#e8eeff'; x.beginPath(); x.arc(s.x + dx, s.y + dy, r, 0, 6.283); x.fill(); }
      if (s.g > 0.02) { x.globalAlpha = Math.min(1, a * 1.3) * s.g; x.fillStyle = '#ffd27a'; x.beginPath(); x.arc(s.x + dx, s.y + dy, r, 0, 6.283); x.fill(); }
      if (s.big) {
        const gr = x.createRadialGradient(s.x, s.y, 0, s.x, s.y, 26 * s.big);
        gr.addColorStop(0, 'rgba(255,214,130,.9)'); gr.addColorStop(1, 'rgba(255,214,130,0)');
        x.globalAlpha = 0.6 + 0.4 * Math.sin(t * 0.04); x.fillStyle = gr; x.beginPath(); x.arc(s.x, s.y, 26 * s.big, 0, 6.283); x.fill();
        x.globalAlpha = 1; x.fillStyle = '#fff6dc'; x.beginPath(); x.arc(s.x, s.y, 2.6, 0, 6.283); x.fill();
      }
    }
    x.globalAlpha = 1;
    requestAnimationFrame(this.loop);
  }
}

/* =========================================================
 * 终章
 * ========================================================= */
const FINALE = {
  root: null, sky: null,
  waitClick(ms) {
    return new Promise(res => {
      let done = false;
      const fin = () => { if (done) return; done = true; this.root.removeEventListener('pointerdown', fin); res(); };
      setTimeout(fin, ms);
      setTimeout(() => this.root.addEventListener('pointerdown', fin), 350);
    });
  },
  async say(lines, { gap = 1500, hold = 2600, cls = '' } = {}) {
    const box = U.$('#fx');
    box.className = 'fx ' + cls; box.innerHTML = '';
    for (const l of lines) {
      const p = document.createElement('p');
      p.innerHTML = l || '&nbsp;';
      box.appendChild(p);
      await U.sleep(30); p.classList.add('in');
      await this.waitClick(gap + (l || '').replace(/<[^>]+>/g, '').length * 70);
    }
    await this.waitClick(hold);
    box.classList.add('out'); await U.sleep(1000);
    box.innerHTML = ''; box.className = 'fx';
  },
  choose(opts) {
    return new Promise(res => {
      const box = U.$('#fx');
      const d = document.createElement('div'); d.className = 'fchoice';
      opts.forEach(([k, label]) => {
        const b = document.createElement('button'); b.className = 'btn ghost light'; b.innerHTML = label;
        b.onclick = e => { e.stopPropagation(); SFX.click(); d.remove(); res(k); };
        d.appendChild(b);
      });
      box.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
    });
  },

  async run(resume = false) {
    S.flags.deleted = 1; U.save();
    const r = this.root = document.createElement('div');
    r.id = 'finale';
    r.innerHTML = `<canvas id="fsky"></canvas><div id="fcount"></div><div id="fx" class="fx"></div><div id="fmsgWrap"></div><button id="fmute" class="fmute">${S.muted ? '🔇' : '🔊'}</button>`;
    document.body.appendChild(r);
    U.$('#fmute').onclick = e => { e.stopPropagation(); SFX.setMuted(!S.muted); e.target.textContent = S.muted ? '🔇' : '🔊'; };
    document.title = '未读';
    if (!resume) { await this.erase(); await this.shatter(); }
    U.$('#os').hidden = true; document.body.classList.remove('in-os');
    r.classList.add('night');
    this.sky = new Sky(U.$('#fsky'), { count: 60, drift: 0.015 });
    MUSIC.start();
    await this.rain(resume);
    await this.story();
  },

  /* 1. 页面上的字一个个消失 */
  async erase() {
    const page = U.$('#page');
    const els = U.$$('#page *').filter(e => !e.children.length || e.tagName === 'svg');
    U.shuffle(els);
    const bar = document.createElement('div'); bar.className = 'erase-bar';
    bar.innerHTML = '<span>正在永久删除…</span><i></i>';
    U.$('#os').appendChild(bar);
    const n = els.length, t0 = performance.now();
    await new Promise(res => {
      const f = () => {
        const k = Math.min(1, (performance.now() - t0) / 3200);
        els.slice(0, Math.floor(n * 0.82 * k * k)).forEach(e => e.classList.add('gone'));
        bar.querySelector('i').style.width = k * 100 + '%';
        bar.querySelector('span').textContent = `正在永久删除… ${U.num(Math.floor(W.TOTAL * k))} / ${U.num(W.TOTAL)}`;
        if (k < 1) requestAnimationFrame(f); else res();
      };
      requestAnimationFrame(f);
    });
    U.$$('.tab span').forEach(s => s.textContent = '');
    U.$('#addrIn').value = '';
    bar.querySelector('span').textContent = '删除失败：1 条数据被占用';
    bar.classList.add('fail');
    SFX.error();
    await U.sleep(1300);
    U.$('#os').classList.add('glitch');
    await U.sleep(1200);
  },

  /* 2. 浏览器像玻璃一样碎掉 */
  async shatter() {
    const src = U.$('#os'), w = innerWidth, h = innerHeight, cols = 5, rows = 4;
    const st = U.$('#page').scrollTop;
    const P = [];
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
      const jx = i > 0 && i < cols ? (Math.random() - .5) * w / cols * 0.7 : 0, jy = j > 0 && j < rows ? (Math.random() - .5) * h / rows * 0.7 : 0;
      P.push([i * w / cols + jx, j * h / rows + jy]);
    }
    const layer = document.createElement('div'); layer.className = 'shards';
    const pieces = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const a = P[j * (cols + 1) + i], b = P[j * (cols + 1) + i + 1], c = P[(j + 1) * (cols + 1) + i + 1], d = P[(j + 1) * (cols + 1) + i];
      const tris = Math.random() > 0.5 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]];
      tris.forEach(t => {
        const cl = src.cloneNode(true); cl.removeAttribute('id'); cl.classList.add('shard'); cl.classList.remove('glitch');
        cl.style.clipPath = `polygon(${t.map(p => `${p[0]}px ${p[1]}px`).join(',')})`;
        const cx = (t[0][0] + t[1][0] + t[2][0]) / 3, cy = (t[0][1] + t[1][1] + t[2][1]) / 3;
        cl.style.transformOrigin = `${cx}px ${cy}px`;
        layer.appendChild(cl); pieces.push([cl, cx, cy]);
      });
    }
    this.root.appendChild(layer);
    U.$$('.br-page', layer).forEach(p => p.scrollTop = st);
    src.style.visibility = 'hidden';
    SFX.thud();
    await U.sleep(60);
    pieces.forEach(([el, cx, cy]) => {
      const dx = (cx - w / 2) * (0.3 + Math.random() * 0.6), dy = h * (0.9 + Math.random() * 0.8) + (cy - h / 2) * 0.3;
      el.style.transition = `transform ${1.6 + Math.random() * 1.4}s cubic-bezier(.55,0,.85,.35) ${Math.random() * 0.25}s, opacity 2.4s ease ${0.6 + Math.random() * 0.6}s, filter 2s`;
      el.style.transform = `translate(${dx}px,${dy}px) rotate(${(Math.random() - .5) * 120}deg) scale(${0.7 + Math.random() * 0.3})`;
      el.style.opacity = '0'; el.style.filter = 'brightness(.4)';
    });
    this.root.classList.add('night');
    await U.sleep(3200);
    layer.remove();
  },

  /* 3. 数据化成文字，升空，变成星星 */
  async rain(fast) {
    const sky = this.sky, cnt = U.$('#fcount'), fr = U.shuffle(W.fragments.slice());
    const dur = fast ? 2500 : 9000, t0 = performance.now();
    cnt.classList.add('in');
    let i = 0;
    await new Promise(res => {
      const f = () => {
        const k = Math.min(1, (performance.now() - t0) / dur);
        const want = Math.floor(k * Math.min(fr.length, 260));
        while (i < want) { sky.text(fr[i % fr.length], 40 + Math.random() * (sky.w - 80), sky.h * (0.35 + Math.random() * 0.65)); i++; }
        if (Math.random() < 0.5) sky.add(Math.random() * sky.w, Math.random() * sky.h);
        cnt.textContent = `已删除 ${U.num(Math.floor(W.TOTAL * k))} / ${U.num(W.TOTAL)}`;
        if (k < 1) requestAnimationFrame(f); else res();
      };
      requestAnimationFrame(f);
    });
    while (sky.stars.length < 1300) sky.add(Math.random() * sky.w, Math.random() * sky.h);
    await U.sleep(fast ? 500 : 3500);
    cnt.textContent = `已删除 ${U.num(W.TOTAL - 1)} / ${U.num(W.TOTAL)}`;
    await U.sleep(1200);
    cnt.classList.remove('in');
  },

  async story() {
    const N = U.esc(W.N), C = U.esc(W.C);
    await this.say(['她搜索过的 18,406 次，', '她没被读过的 2,941 条，', '她买了又退掉的 6 张车票，', '都在这里了。'], { gap: 1300, hold: 4500 });
    await this.say(['<span class="red">1 条数据删除失败。</span>', '<small>原因：该定时消息已进入发送队列，无法删除或撤回。</small>', `<small>预定送达：${U.cdate(W.nextBday)} 09:00　·　${W.daysToBday} 天后</small>`], { gap: 1400, hold: 2600, cls: 'sys' });
    await this.message();
    // 星空拼出一个字
    MUSIC.swell();
    this.sky.form('家');
    await U.sleep(9000);
    this.sky.release(); MUSIC.soften();
    await U.sleep(2500);
    await this.reveal();
  },

  message() {
    return new Promise(res => {
      const wrap = U.$('#fmsgWrap');
      wrap.innerHTML = `<div class="fmsg"><div class="fmsg-h"><span class="fav-w">🌸</span><b>秀兰</b><small>定时消息 · 发给 ${U.esc(W.N)}</small></div>
        <div class="fmsg-b" id="fmB"></div><div class="fmsg-f"><span id="fmRd" class="rd no">未读</span></div>
        <button class="btn light" id="fmBtn">打开</button></div>`;
      requestAnimationFrame(() => wrap.classList.add('in'));
      const btn = U.$('#fmBtn');
      btn.onclick = async e => {
        e.stopPropagation(); btn.hidden = true; SFX.click();
        const b = U.$('#fmB'), chars = [...W.finalMsg];
        b.classList.add('open');
        for (const ch of chars) {
          b.textContent += ch;
          await U.sleep(ch === '\n' ? 420 : /[，。、]/.test(ch) ? 260 : 75);
          b.scrollTop = b.scrollHeight;
        }
        await U.sleep(1800);
        const rd = U.$('#fmRd'); rd.className = 'rd yes'; rd.textContent = '已读'; SFX.unlock();
        const note = document.createElement('p'); note.className = 'fmsg-note';
        note.textContent = `你比预定的时间，早 ${W.daysToBday} 天读到了它。`;
        U.$('.fmsg').appendChild(note);
        await U.sleep(3800);
        wrap.classList.remove('in'); wrap.classList.add('out');
        await U.sleep(1600); wrap.innerHTML = '';
        res();
      };
    });
  },

  async reveal() {
    const N = U.esc(W.N), C = U.esc(W.C), H = U.esc(W.H), P = S.player;
    await this.say(['林秀兰不存在。'], { hold: 3000, cls: 'big' });
    await this.say([
      `你在她手机里看到的那个孩子——`,
      `叫「${N}」，在「${C}」，${P.bm} 月 ${P.bd} 日生日——`,
      '是你入职的时候，亲手填写的。',
    ], { hold: 3000 });
    await this.say(['我们只是把你，', '放进了一位母亲的手机里。'], { hold: 3500 });
    await this.say([
      '但现实中，大概率也有一部手机，',
      '早就存着这些。',
      `它属于一个，每天查两次「${C}天气」的人。`,
    ], { hold: 4500 });
    // 现实世界
    const now = new Date(), hr = now.getHours(), w = S.weather, bat = OS.battery;
    const lines = [`现在是 ${U.time(now)}。`];
    if (hr >= 23 || hr < 5) lines.push('这么晚还没睡。TA要是知道，又该念叨你了。');
    else if (hr < 9) lines.push('这个点，TA大概刚查完你那边今天的天气。');
    else if (hr >= 21) lines.push('这个点，TA大概正在查你那边明天的天气。');
    if (w) lines.push(`${C}此刻 ${Math.round(w.t)}°，${wxText(w.code)}。明天 ${Math.round(w.lo)}~${Math.round(w.hi)}°。`, '这条，TA今天可能已经替你查过了。');
    if (bat && !bat.charging) lines.push(`你的设备还剩 ${Math.round(bat.level * 100)}% 的电。`, '够打一个电话。');
    else if (bat) lines.push('你的设备正在充电。', '等它充满的工夫，够打一个电话。');
    await this.say(lines, { gap: 1400, hold: 3800 });
    await this.ask();
  },

  async ask() {
    const box = U.$('#fx');
    box.className = 'fx'; box.innerHTML = '<p class="in">你和家里的聊天框，最后一条消息，是谁发的？</p>';
    const k = await this.choose([['me', '是我'], ['them', '是TA'], ['together', '我们住在一起'], ['gone', 'TA已经不在了']]);
    box.innerHTML = '';
    S.ending = { who: k }; U.save();
    if (k === 'me') await this.say(['那就再发一条。', '不用说什么特别的。', '问问TA那边的天气就好。', '<b>这一次，换你来问。</b>'], { hold: 2000 });
    if (k === 'them') await this.say(['那条消息，你回了吗？', '去看看。', '<b>这一次，别让它停在「未读」。</b>'], { hold: 2000 });
    if (k === 'together') await this.say(['那今晚，别各自看手机了。', '去敲一下TA的房门。', '<b>有些话，当面说，不会有「未读」。</b>'], { hold: 2000 });
    if (k === 'gone') return this.gone();
    const box2 = U.$('#fx'); box2.innerHTML = '';
    const go = await this.choose([['go', k === 'together' ? '我去了' : '我去发消息'], ['later', '现在不方便']]);
    if (go === 'later') {
      S.ending.sent = false; U.save();
      await this.say(['没关系。', '她也总是说：', '「你忙。」', '', '但今天之内，记得。'], { hold: 2600 });
      return this.card();
    }
    S.ending.sent = true; U.save();
    await this.waitAway();
    await this.say(['欢迎回来。', '不管TA回了什么——或者还没回——', '你发出的那一条，不会「未读」太久的。', '<b>因为在那头，有人一直开着提醒。</b>'], { hold: 3500 });
    const st = this.sky.add(this.sky.w / 2, this.sky.h * 0.28, { big: 1, gt: 1, g: 1, b: 1, r: 2.4 });
    st.tx = st.x; st.ty = st.y;
    SFX.unlock();
    await U.sleep(2500);
    this.card();
  },

  waitAway() {
    return new Promise(res => {
      const box = U.$('#fx');
      box.className = 'fx'; box.innerHTML = '<p class="in big">去吧。</p><p class="in">我在这儿等你。</p>';
      document.title = '去吧，我等你。';
      let away = false, t0 = Date.now();
      const btn = document.createElement('button'); btn.className = 'btn ghost light later-btn'; btn.textContent = '我回来了';
      setTimeout(() => { box.appendChild(btn); requestAnimationFrame(() => btn.classList.add('in')); }, 12000);
      const done = () => { document.removeEventListener('visibilitychange', vis); document.title = '未读'; box.innerHTML = ''; res(); };
      const vis = () => {
        if (document.hidden) { away = true; t0 = Date.now(); document.title = '去吧，我等你。'; }
        else if (away && Date.now() - t0 > 4000) done();
      };
      document.addEventListener('visibilitychange', vis);
      btn.onclick = e => { e.stopPropagation(); done(); };
    });
  },

  async gone() {
    S.ending.sent = 'gone'; U.save();
    await this.say(['对不起。', '', '这里有一个对话框。', '它不会被保存，不会被发送，也不会被任何人看到。', '写点什么吧。那些来不及说的。'], { hold: 1500 });
    await new Promise(res => {
      const box = U.$('#fx');
      box.className = 'fx'; box.innerHTML = `<div class="gone-box in"><textarea id="goneT" maxlength="300" placeholder="……"></textarea><button class="btn light" id="goneB">发送</button></div>`;
      U.$('#goneT').focus();
      U.$('#goneB').onclick = async e => {
        e.stopPropagation();
        const ta = U.$('#goneT'), v = ta.value.trim() || '……';
        const r = ta.getBoundingClientRect();
        box.innerHTML = '';
        [...v].forEach((ch, i) => {
          const s = document.createElement('span'); s.className = 'float-ch'; s.textContent = ch;
          s.style.left = (r.left + 16 + (i % 18) * 18) + 'px'; s.style.top = (r.top + 16 + Math.floor(i / 18) * 26) + 'px';
          document.body.appendChild(s);
          setTimeout(() => {
            s.style.transform = `translate(${(Math.random() - .5) * 200}px, ${-r.top - 80 - Math.random() * 200}px)`; s.style.opacity = 0;
            const sx = parseFloat(s.style.left), sy = parseFloat(s.style.top);
            setTimeout(() => { this.sky.add(sx + (Math.random() - .5) * 200, Math.random() * 120, { gt: 1, g: 1 }); s.remove(); }, 4200);
          }, 200 + i * 40);
        });
        await U.sleep(5500);
        await this.say(['它们变成了星星。', '', '愿你身边，还有可以发消息的人。', '<b>今天，给TA发一条吧。</b>'], { hold: 3500 });
        res();
      };
    });
    this.card();
  },

  /* 分享卡 */
  drawCard() {
    const cv = document.createElement('canvas'), w = 1080, h = 1440;
    cv.width = w; cv.height = h;
    const x = cv.getContext('2d'), e = S.ending || {}, C = W.C;
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#05070f'); g.addColorStop(0.6, '#0d1430'); g.addColorStop(1, '#1b1838');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    const r = U.rng(U.hash(W.N));
    for (let i = 0; i < 420; i++) { x.globalAlpha = 0.2 + r() * 0.7; x.fillStyle = r() > 0.92 ? '#ffd27a' : '#e8eeff'; x.beginPath(); x.arc(r() * w, r() * h, r() * 1.8 + 0.3, 0, 6.283); x.fill(); }
    x.globalAlpha = 1;
    const serif = '"Songti SC","STSong","Noto Serif SC","SimSun",serif';
    x.fillStyle = 'rgba(255,255,255,.5)'; x.font = `28px ${serif}`; x.textAlign = 'left'; x.fillText('UNREAD', 96, 140);
    x.fillStyle = '#fff'; x.font = `700 200px ${serif}`; x.fillText('未读', 90, 360);
    x.fillStyle = '#e5484d'; x.beginPath(); x.arc(520, 200, 40, 0, 6.283); x.fill();
    x.fillStyle = '#fff'; x.font = `700 48px -apple-system,"PingFang SC",sans-serif`; x.textAlign = 'center'; x.fillText('1', 520, 217); x.textAlign = 'left';
    x.fillStyle = 'rgba(255,255,255,.6)'; x.font = `36px ${serif}`; x.fillText('有些消息，等了很多年。', 96, 440);
    const lines = [
      [`我删除了一位母亲的 31,486 条数据。`, '#dfe6ff'],
      [`她查了 4,213 次「${C}天气」，`, '#dfe6ff'],
      [`退了 6 张来看我的车票，`, '#dfe6ff'],
      [`织了一条没织完的灰色围巾。`, '#dfe6ff'],
      ['', ''],
      [e.sent === true ? '然后，我给家里发了一条消息。' : e.sent === 'gone' ? '然后，我写了一条永远不会被读到的消息。' : '然后，我决定今天给家里发一条消息。', '#ffd27a'],
    ];
    x.font = `44px ${serif}`;
    lines.forEach(([t, c], i) => { x.fillStyle = c; x.fillText(t, 96, 620 + i * 84); });
    x.strokeStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.moveTo(96, 1200); x.lineTo(w - 96, 1200); x.stroke();
    x.fillStyle = '#fff'; x.font = `40px ${serif}`; x.fillText('你上一次给家里发消息，是什么时候？', 96, 1280);
    x.fillStyle = 'rgba(255,255,255,.45)'; x.font = `26px ${serif}`; x.fillText('《未读》· 一个 ARG 网页游戏', 96, 1360);
    return cv;
  },
  shareText() {
    const e = S.ending || {};
    const tail = e.sent === true ? '然后，我给家里发了一条消息。' : e.sent === 'gone' ? '然后，我写了一条永远不会被读到的消息。' : '然后，我决定今天给家里发一条消息。';
    const url = /^https?:/.test(location.href) ? '\n' + location.href.split('#')[0] : '';
    return `我在《未读》里，删除了一位母亲的 31,486 条数据。她查了 4,213 次我所在城市的天气。${tail}\n有些消息，等了很多年。${url}`;
  },
  card() {
    S.ending = Object.assign(S.ending || {}, { at: Date.now() }); U.save();
    const cv = this.drawCard(), src = cv.toDataURL('image/png');
    const box = document.createElement('div'); box.className = 'card-ov';
    box.innerHTML = `<div class="card-in"><img src="${src}" alt="分享卡"><div class="card-btns">
      <a class="btn light" download="未读.png" href="${src}">保存图片</a><button class="btn ghost light" id="cpBtn">复制分享文案</button></div>
      <p class="muted small">手机上可以长按图片保存</p>
      <p class="credit">献给所有在凌晨查过别人城市天气的人。<br>林秀兰是虚构的。她的搜索记录，不是。</p>
      <p class="small"><a id="rsBtn">重新开始</a></p></div>`;
    this.root.appendChild(box);
    requestAnimationFrame(() => box.classList.add('in'));
    U.$('#cpBtn').onclick = async e => {
      e.stopPropagation();
      const t = this.shareText();
      try { await navigator.clipboard.writeText(t); e.target.textContent = '已复制 ✓'; }
      catch (err) { prompt('复制下面的文字：', t); }
    };
    U.$('#rsBtn').onclick = () => { if (confirm('清除存档，从头开始？')) U.reset(); };
  },
};
