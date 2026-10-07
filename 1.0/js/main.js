'use strict';
/* =========================================================
 * 开场：标题 → 黑屏独白 → 入职登记 → 工作台
 * ========================================================= */
const MAIN = {
  sky: null,
  boot() {
    U.load();
    console.log('%c未读', 'font:700 40px serif;color:#e5484d');
    console.log('%c你在看控制台。她不会用这个。\n她只会用寻度，查你那边的天气。\n\n（小提示：地址栏可以输入 home:// ）', 'font:14px serif;color:#888;line-height:1.8');
    if (S.ending && S.ending.at) return this.after();
    if (S.player) return this.title(true);
    this.title(false);
  },

  title(cont) {
    const t = U.$('#title'); t.hidden = false;
    this.sky = new Sky(U.$('#tsky'), { count: 260, drift: 0.012 });
    U.$('#tStart').textContent = cont ? '继续工作' : '开始';
    U.$('#tReset').hidden = !cont;
    U.$('#tStart').onclick = () => {
      SFX.ensure(); SFX.click();
      t.classList.add('out');
      setTimeout(() => { t.hidden = true; this.sky.running = false; cont ? OS.boot() : this.intro(); }, 900);
    };
    U.$('#tReset').onclick = () => { if (confirm('清除存档，从头开始？')) U.reset(); };
  },

  async intro() {
    const box = U.$('#intro'); box.hidden = false;
    const lines = [
      '一个人走了以后，会留下很多东西。',
      '衣服，照片，一盆没人浇的花。',
      '还有几万条数据。',
      '',
      '搜索记录，聊天记录，订单，足迹……',
      '它们不会自己消失。',
      '总得有人，替她跟这个世界告别。',
      '',
      '<b>拾遗科技 · 数字遗产整理服务</b>',
      '欢迎入职。',
    ];
    const p = U.$('#introText');
    let skip = false;
    const sk = U.$('#introSkip'); sk.onclick = () => { skip = true; };
    for (const l of lines) {
      if (skip) break;
      const el = document.createElement('p'); el.innerHTML = l || '&nbsp;'; p.appendChild(el);
      await U.sleep(30); el.classList.add('in');
      await U.sleep(l ? 900 + l.replace(/<[^>]+>/g, '').length * 75 : 500);
    }
    if (!skip) await U.sleep(1200);
    box.classList.add('out');
    await U.sleep(900);
    box.hidden = true;
    this.form();
  },

  form() {
    const f = U.$('#onboard'); f.hidden = false;
    const sel = U.$('#fBm'), sd = U.$('#fBd');
    for (let i = 1; i <= 12; i++) sel.add(new Option(i + ' 月', i));
    for (let i = 1; i <= 31; i++) sd.add(new Option(i + ' 日', i));
    const norm = s => s.trim().replace(/\s/g, '').replace(/(特别行政区|自治州|地区|市|省)$/, '');
    U.$('#onForm').onsubmit = e => {
      e.preventDefault();
      const name = U.$('#fName').value.trim().replace(/\s+/g, '');
      const city = norm(U.$('#fCity').value), home = norm(U.$('#fHome').value);
      const err = U.$('#fErr');
      if (!name || name.length > 8) return err.textContent = '请填写称呼（8 个字以内）';
      if (!city || !home || city.length > 12 || home.length > 12) return err.textContent = '请填写城市';
      if (new Date(2000, sel.value - 1, sd.value).getDate() !== +sd.value) return err.textContent = '这个日期不存在哦';
      if (!U.$('#fAgree').checked) return err.textContent = '请阅读并同意《保密与回避协议》';
      S.player = { name, city, home, bm: +sel.value, bd: +sd.value, id: 'SY' + String(10000 + U.hash(name + city) % 89999) };
      U.save();
      this.weather();
      SFX.unlock();
      f.classList.add('out');
      setTimeout(() => { f.hidden = true; OS.boot(); }, 700);
    };
  },

  /* 真实天气（开放接口，失败就算了） */
  async weather() {
    const P = S.player;
    if (!P || (S.weather && Date.now() - S.weather.at < 3 * 3600e3)) return;
    try {
      const ctl = new AbortController(); setTimeout(() => ctl.abort(), 6000);
      const g = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(P.city)}&count=1&language=zh`, { signal: ctl.signal })).json();
      const loc = g.results && g.results[0]; if (!loc) return;
      const f = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=2`, { signal: ctl.signal })).json();
      S.weather = { t: f.current.temperature_2m, code: f.current.weather_code, hi: f.daily.temperature_2m_max[1], lo: f.daily.temperature_2m_min[1], tcode: f.daily.weather_code[1], at: Date.now() };
      U.save();
      if (W && document.body.classList.contains('in-os')) OS.tick();
    } catch (e) { /* 离线也能玩 */ }
  },

  /* 通关后再次打开 */
  after() {
    W = buildWorld(S.player);
    const a = U.$('#after'); a.hidden = false;
    new Sky(U.$('#asky'), { count: 500, drift: 0.01 });
    const days = Math.floor((Date.now() - S.ending.at) / 864e5);
    const N = U.esc(S.player.name), C = U.esc(S.player.city), w = S.weather;
    this.weather().then(() => {
      const ww = S.weather;
      if (ww) U.$('#aWx').innerHTML = `今天${C} ${Math.round(ww.t)}°，${wxText(ww.code)}。明天 ${Math.round(ww.lo)}~${Math.round(ww.hi)}°。`;
    });
    U.$('#aText').innerHTML = `<p>${N}，你回来了。</p><p>${days ? `距离你读到那条消息，已经过去 ${days} 天。` : '你今天读过那条消息了。'}</p>
      <p id="aWx">${w ? `今天${C} ${Math.round(w.t)}°，${wxText(w.code)}。` : ''}</p><p class="q">今天，给家里发消息了吗？</p>`;
    U.$('#aCard').onclick = () => {
      const cv = FINALE.drawCard(); const img = new Image(); img.src = cv.toDataURL();
      const ov = document.createElement('div'); ov.className = 'card-ov in'; ov.onclick = () => ov.remove();
      ov.innerHTML = `<div class="card-in"><img src="${img.src}"><a class="btn light" download="未读.png" href="${img.src}">保存图片</a></div>`;
      document.body.appendChild(ov);
    };
    U.$('#aReset').onclick = () => { if (confirm('清除存档，从头开始？')) U.reset(); };
    document.title = '未读';
  },
};
addEventListener('DOMContentLoaded', () => MAIN.boot());
