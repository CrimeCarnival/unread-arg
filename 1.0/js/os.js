'use strict';
/* =========================================================
 * 模拟浏览器 + 组长老周 + 各种系统级小把戏
 * ========================================================= */
const ZHOU = {
  welcome: () => `欢迎入职，${U.esc(W.N)}。我是你组长老周。<br>第一单比较简单：一位逝者的账户注销，家属要求<b>全部删除</b>。按「审阅清单」把每个账户过一眼，确认没有需要保留的，就可以删了。<br>上面书签栏都是她的账户，已授权登录。`,
  welcome2: () => '别看太细。这行干久了你就知道，看太细的人干不长。',
  search: () => W.samecity
    ? `她天天查${U.esc(W.C)}的天气……跟你登记的城市是同一个。也正常，老人都关心本地天气。`
    : `她天天查${U.esc(W.C)}的天气……巧了，跟你登记的工作城市是同一个。几千万人在${U.esc(W.C)}，正常。`,
  ticket: () => '退票很常见。老人想去看孩子，又怕给孩子添麻烦。我们见多了，继续。',
  hosp: () => '肺癌。她没告诉家里。<br>……这种也很常见。',
  cake: () => '每年同一天送蛋糕。你留意一下送达日期，后面可能用得上。',
  album: () => '密保答出来了？你怎么知道是桂花的……算了，继续。',
  note: () => '便签上写了微聊密码。我不建议你打开那个对话框——不过流程要求审阅。',
  chat: () => `……${U.esc(W.N)}，系统刚才报了个异常：<br><b>本案申请人的信息，与你的入职登记信息匹配度 97%。</b><br>称呼、所在城市、生日。应该是 bug，我报给技术了。`,
  chat2: () => '如果不是 bug……按《回避协议》第 7 条，你应该退出这个案子。<br>你自己决定。',
  voice: () => '那条语音，她在世的时候，没有人点开过。',
  map: () => '9 次。0 次。',
  done: () => '都审完了。删除按钮可以点了。<br>点之前想清楚，删了就真没了。',
};
const zhouText = id => id.startsWith('hint:') ? '提示：' + (CHECK.find(c => c.k === id.slice(5)) || {}).hint : (ZHOU[id] ? ZHOU[id]() : '');

const OS = {
  tabs: [], cur: 0, lastMark: Date.now(), battery: null, queue: Promise.resolve(),

  boot() {
    document.body.classList.add('in-os');
    U.$('#os').hidden = false;
    W = buildWorld(S.player);
    U.$('#books').innerHTML = ['work', 'xundu', 'mail', 'taowu', 'album', 'weliao', 'tuji'].map(k => {
      const s = SITES[k];
      return `<a class="bk" data-open="${s.host}${k === 'xundu' ? '/history' : ''}"><i class="fav" style="background:${s.fav[1]}">${s.fav[0]}</i><span>${s.name}</span>${k === 'work' ? '<b id="bkBadge"></b>' : ''}</a>`;
    }).join('');
    const saved = S.tabs && S.tabs.list && S.tabs.list.length ? S.tabs : { list: ['shiyi.work/case/0412'], cur: 0 };
    this.tabs = saved.list.map(u => ({ hist: [u], i: 0 }));
    this.cur = Math.min(saved.cur, this.tabs.length - 1);
    this.bind();
    this.render();
    this.badge();
    this.tick(); setInterval(() => this.tick(), 15000);
    if (navigator.getBattery) navigator.getBattery().then(b => { this.battery = b; }).catch(() => { });
    if (!S.zhou.includes('welcome')) { setTimeout(() => this.zhou('welcome'), 1600); setTimeout(() => this.zhou('welcome2'), 9000); }
    // 长时间没进展，老周会给提示
    setInterval(() => {
      if (S.flags.deleted || Date.now() - this.lastMark < 150000) return;
      const c = CHECK.find(x => !S.seen[x.k]);
      if (c && !S.zhou.includes('hint:' + c.k)) { this.lastMark = Date.now(); this.zhou('hint:' + c.k); }
    }, 10000);
    this.titleTrick();
    if (S.flags.deleted && !S.ending) FINALE.run(true);
  },

  bind() {
    const page = U.$('#page');
    document.addEventListener('click', e => {
      if (!document.body.classList.contains('in-os')) return;
      const t = e.target;
      const open = t.closest('[data-open]');
      if (open) { e.preventDefault(); this.open(open.dataset.open); return; }
      const tab = t.closest('[data-tab]');
      if (tab) {
        if (t.closest('.x')) this.closeTab(+tab.dataset.tab); else { this.cur = +tab.dataset.tab; this.render(); }
        return;
      }
      const act = t.closest('[data-act]');
      if (act && act.tagName !== 'FORM' && ACT[act.dataset.act]) { e.preventDefault(); ACT[act.dataset.act](act); return; }
      const pl = t.closest('[data-place]');
      if (pl) { ACT.place(pl); return; }
      const href = t.closest('[data-href]');
      if (href && page.contains(href)) {
        e.preventDefault();
        // 工作台里的链接在新标签页打开，工作台本身保持不动
        if (this.tab().key === 'work') this.open(href.dataset.href); else this.nav(href.dataset.href);
        return;
      }
      const toast = t.closest('.toast');
      if (toast) { this.open('shiyi.work/case/0412'); toast.remove(); }
    });
    page.addEventListener('submit', e => {
      const f = e.target.closest('form[data-act]');
      if (f) { e.preventDefault(); ACT[f.dataset.act](f); }
    });
    U.$('#addr').addEventListener('submit', e => {
      e.preventDefault();
      let v = U.$('#addrIn').value.trim();
      v = v.replace(/^https?:\/\//, '');
      if (!v) return;
      if (!/^home:/i.test(v) && !/\.|\//.test(v)) v = 'xundu.com/s?wd=' + encodeURIComponent(v);
      this.nav(v); U.$('#addrIn').blur();
    });
    U.$('#addrIn').addEventListener('focus', e => e.target.select());
    U.$('#bBack').onclick = () => this.step(-1);
    U.$('#bFwd').onclick = () => this.step(1);
    U.$('#bRe').onclick = () => this.render();
    U.$('#bNew').onclick = () => { this.tabs.push({ hist: ['xundu.com'], i: 0 }); this.cur = this.tabs.length - 1; this.render(); };
    U.$('#bMute').onclick = () => { SFX.setMuted(!S.muted); if (ACT.voiceAudio) ACT.voiceAudio.muted = !!S.muted; this.muteIco(); };
    this.muteIco();
  },
  muteIco() { U.$('#bMute').textContent = S.muted ? '🔇' : '🔊'; },

  parse(url) {
    url = url.replace(/^https?:\/\//, '');
    if (/^home:/i.test(url)) return { key: 'home', path: '/', qs: new URLSearchParams() };
    const m = url.match(/^([^\/?#]+)([^?#]*)(\?[^#]*)?/) || [];
    const host = (m[1] || '').toLowerCase(), path = m[2] || '/', qs = new URLSearchParams(m[3] || '');
    const key = Object.keys(SITES).find(k => SITES[k].host === host);
    return { key, host, path, qs };
  },
  show(url) { return /^home:/i.test(url) ? 'home://' : 'https://' + url; },
  tab() { return this.tabs[this.cur]; },
  url() { const t = this.tab(); return t.hist[t.i]; },

  open(url) {
    const host = this.parse(url).key;
    const i = this.tabs.findIndex(t => this.parse(t.hist[t.i]).key === host);
    if (i >= 0) { this.cur = i; const t = this.tabs[i]; if (t.hist[t.i] !== url && host !== 'work') { t.hist = t.hist.slice(0, t.i + 1); t.hist.push(url); t.i++; } }
    else { this.tabs.push({ hist: [url], i: 0 }); this.cur = this.tabs.length - 1; }
    this.render();
  },
  nav(url) {
    const t = this.tab();
    t.hist = t.hist.slice(0, t.i + 1); t.hist.push(url); t.i++;
    this.render();
  },
  step(d) { const t = this.tab(); const n = t.i + d; if (n < 0 || n >= t.hist.length) return; t.i = n; this.render(); },
  closeTab(i) {
    if (this.tabs.length === 1) { this.tabs[0] = { hist: ['shiyi.work/case/0412'], i: 0 }; }
    else { this.tabs.splice(i, 1); if (this.cur >= this.tabs.length) this.cur = this.tabs.length - 1; else if (i < this.cur) this.cur--; }
    this.render();
  },

  render(keepScroll) {
    ACT.stopVoice();
    const url = this.url(), p = this.parse(url), page = U.$('#page');
    const st = page.scrollTop;
    let out;
    if (!p.key) out = { title: '无法访问此网站', html: `<div class="e404"><div>☁️</div><h2>无法访问此网站</h2><p>找不到 <b>${U.esc(p.host)}</b> 的服务器 IP 地址。</p><p class="muted">她的收藏夹里只有这几个网站。</p></div>` };
    else out = SITES[p.key].render(p.path, p.qs);
    this.tab().title = out.title; this.tab().key = p.key;
    page.innerHTML = out.html;
    page.className = 'br-page site-' + (p.key || 'none');
    page.scrollTop = keepScroll ? st : 0;
    if (out.mount) out.mount();
    U.$('#addrIn').value = this.show(url);
    U.$('#tabs').innerHTML = this.tabs.map((t, i) => {
      const s = SITES[t.key] || { fav: ['!', '#999'] };
      return `<div class="tab ${i === this.cur ? 'on' : ''}" data-tab="${i}"><i class="fav" style="background:${s.fav[1]}">${s.fav[0]}</i><span>${U.esc(t.title || '')}</span><b class="x">×</b></div>`;
    }).join('');
    U.$('#tabs').querySelector('.on')?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    U.$$('.bk').forEach(b => b.classList.toggle('on', this.parse(b.dataset.open).key === p.key));
    U.$('#bBack').disabled = this.tab().i === 0;
    U.$('#bFwd').disabled = this.tab().i >= this.tab().hist.length - 1;
    S.tabs = { list: this.tabs.map(t => t.hist[t.i]), cur: this.cur }; U.save();
    if (!document.hidden) document.title = out.title;
  },

  badge() {
    const p = progress(), b = U.$('#bkBadge');
    if (b) b.textContent = p === CHECK.length ? '!' : `${p}/${CHECK.length}`;
  },
  onMark(k) {
    this.lastMark = Date.now();
    this.badge();
    if (this.parse(this.url()).key === 'work') this.render(true);
    const after = { search: ['search'], ticket: ['ticket'], hosp: ['hosp'], cake: ['cake'], album: ['album'], note: ['note'], chat: ['chat', 'chat2'], voice: ['voice'], map: ['map'] }[k] || [];
    after.forEach((id, i) => setTimeout(() => this.zhou(id), 1800 + i * 6000));
    if (progress() === CHECK.length) setTimeout(() => this.zhou('done'), 2500 + after.length * 6000);
  },

  zhou(id) {
    if (S.zhou.includes(id) || S.flags.deleted) return;
    S.zhou.push(id); U.save();
    this.toast(zhouText(id), true);
    if (this.parse(this.url()).key === 'work') this.render(true);
  },
  zhouSay(text) { this.toast(text, true); },
  toast(html, zhou = false) {
    const box = U.$('#toasts'), el = document.createElement('div');
    el.className = 'toast' + (zhou ? ' z' : '');
    el.innerHTML = zhou ? `<i>周</i><div><b>组长 · 老周</b><p>${html}</p></div>` : `<p>${html}</p>`;
    box.appendChild(el);
    while (box.children.length > 3) box.firstElementChild.remove();
    if (zhou) SFX.ding();
    setTimeout(() => el.classList.add('out'), zhou ? 9000 : 2600);
    setTimeout(() => el.remove(), zhou ? 9600 : 3200);
  },

  tick() {
    const now = new Date(), w = S.weather;
    U.$('#tray').innerHTML = `${w ? `<span>${U.esc(W.C)} ${Math.round(w.t)}° ${wxText(w.code)}</span>` : ''}<span>${U.week(now)} ${U.time(now)}</span>`;
  },

  titleTrick() {
    let saved = '';
    document.addEventListener('visibilitychange', () => {
      if (S.flags.deleted || !document.body.classList.contains('in-os')) return;
      if (document.hidden) {
        saved = document.title;
        document.title = S.flags.chat ? '(1) 秀兰：在吗？' : '(1) 拾遗工作台 · 新消息';
      } else if (saved) document.title = saved;
    });
  },

  async chatUnlock() {
    SFX.unlock();
    const ov = document.createElement('div');
    ov.className = 'unread-burst';
    ov.innerHTML = `<div class="ub-n">0</div><div class="ub-t">她发出的消息里，有这么多条——<b>未读</b></div>`;
    document.body.appendChild(ov);
    const n = ov.querySelector('.ub-n'), T = W.UNREAD_TOTAL, t0 = performance.now();
    await new Promise(res => {
      const f = t => {
        const k = Math.min(1, (t - t0) / 2600), e = 1 - Math.pow(1 - k, 3);
        n.textContent = U.num(Math.round(T * e));
        n.style.fontSize = (8 + e * 22) + 'vw';
        if (k < 1) requestAnimationFrame(f); else res();
      };
      requestAnimationFrame(f);
    });
    ov.classList.add('show-t');
    await U.sleep(2600);
    ov.classList.add('out');
    this.nav('weliao.web/c/kid');
    await U.sleep(900); ov.remove();
  },

  confirmDelete() {
    const N = U.esc(W.N), C = U.esc(W.C);
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = `<div class="modal-card"><h3>⚠ 永久删除确认</h3>
      <table class="kv"><tr><td>逝者</td><td>林秀兰（${U.esc(W.H)}）</td></tr><tr><td>数据</td><td>${U.num(W.TOTAL)} 条 · 6 个账户</td></tr>
      <tr><td>申请人</td><td><b>${N}</b>（子女）· ${C} · 生日 ${S.player.bm}月${S.player.bd}日</td></tr>
      <tr><td>执行人</td><td><b>${N}</b>（实习整理员）· ${C} · 生日 ${S.player.bm}月${S.player.bd}日</td></tr></table>
      <p class="red small">系统提示：申请人与执行人信息一致。</p>
      <label class="chk"><input type="checkbox" id="mChk"> 我已知晓：删除后，以上数据将永远无法恢复。</label>
      <div class="modal-btns"><button class="btn ghost" id="mNo">再看看</button><button class="btn danger" id="mYes" disabled>永久删除</button></div></div>`;
    document.body.appendChild(m);
    U.$('#mChk', m).onchange = e => { U.$('#mYes', m).disabled = !e.target.checked; };
    U.$('#mNo', m).onclick = () => m.remove();
    U.$('#mYes', m).onclick = () => { m.remove(); FINALE.run(); };
  },
};
