'use strict';
/* =========================================================
 * 仿站：拾遗工作台 / 寻度 / 鸿雁邮箱 / 淘物 / 拾光相册 / 微聊 / 途迹
 * ========================================================= */
const CHECK = [
  { k: 'search', label: '寻度 · 搜索记录', url: 'xundu.com/history', hint: '先看看她平时都在搜什么：打开「寻度」，右上角「搜索历史」。' },
  { k: 'ticket', label: '鸿雁邮箱 · 12306 退票邮件', url: 'hongyan.mail', hint: '「鸿雁邮箱」里有好几封 12306 的邮件，点开一封「退票成功」。' },
  { k: 'hosp', label: '鸿雁邮箱 · 医院邮件', url: 'hongyan.mail', hint: '「鸿雁邮箱」里有医院发来的邮件。' },
  { k: 'cake', label: '淘物 · 每年都下的那个订单', url: 'taowu.com', hint: '「淘物」里有一个订单她每年都下，点开看详情。' },
  { k: 'album', label: '拾光相册 · 解锁', url: 'shiguang.photo', hint: '相册的密保问题是「你家门口种的是什么树？」——她的搜索记录、或者「途迹」里，都提到过。' },
  { k: 'note', label: '拾光相册 · 冰箱上的便签', url: 'shiguang.photo', hint: '相册里有一张冰箱便签的照片，点开看清楚。' },
  { k: 'chat', label: '微聊 · 解锁并查看置顶对话', url: 'weliao.web', hint: '便签上写着：微聊密码是孩子的生日（月+日，4 位数）。淘物的蛋糕订单里，写着每年送达的日期。' },
  { k: 'voice', label: '微聊 · 一条 37 秒的语音', url: 'weliao.web/c/kid', hint: '置顶对话里，有一条 37 秒的语音，一直没有被点开过。' },
  { k: 'map', label: '途迹 · 去过 9 次却没进去的地方', url: 'tuji.map', hint: '打开「途迹」，点一下地图上的火车站。' },
];
const ACCOUNTS = [
  { n: '寻度', t: '搜索记录', c: 18406, url: 'xundu.com/history', site: 'xundu' },
  { n: '鸿雁邮箱', t: '邮件', c: 1233, url: 'hongyan.mail', site: 'mail' },
  { n: '淘物', t: '订单', c: 412, url: 'taowu.com', site: 'taowu' },
  { n: '拾光相册', t: '照片', c: 3602, url: 'shiguang.photo', site: 'album', lock: 'album' },
  { n: '微聊', t: '聊天记录', c: 7622, url: 'weliao.web', site: 'weliao', lock: 'chat' },
  { n: '途迹', t: '位置足迹', c: 211, url: 'tuji.map', site: 'tuji' },
];
const progress = () => CHECK.filter(c => S.seen[c.k]).length;
const mark = k => { if (S.seen[k]) return; S.seen[k] = Date.now(); U.save(); OS.onMark(k); };
const L = (href, text, cls = '') => `<a class="${cls}" data-href="${U.esc(href)}">${text}</a>`;
const wxText = c => ({ 0: '晴', 1: '晴', 2: '多云', 3: '阴', 45: '雾', 48: '雾', 51: '小雨', 53: '小雨', 55: '小雨', 56: '冻雨', 57: '冻雨', 61: '小雨', 63: '中雨', 65: '大雨', 66: '冻雨', 67: '冻雨', 71: '小雪', 73: '中雪', 75: '大雪', 77: '雪', 80: '阵雨', 81: '阵雨', 82: '暴雨', 85: '阵雪', 86: '阵雪', 95: '雷雨', 96: '雷雨', 99: '雷雨' }[c] || '多云');

const SITES = {
  /* ---------------- 拾遗工作台 ---------------- */
  work: {
    host: 'shiyi.work', name: '拾遗工作台', fav: ['拾', '#0f766e'],
    render() {
      const p = progress(), N = U.esc(W.N), all = p === CHECK.length;
      const nameShown = p >= 7 ? `<b class="red reveal">${N}</b>` : '<span class="mask">' + '●'.repeat(Math.max(2, W.N.length)) + '</span>';
      const cityShown = p >= 3 ? `<b class="reveal">${U.esc(W.C)}</b>` : '<span class="mask">●●</span>';
      const z = S.zhou.map(id => `<div class="zmsg"><i>周</i><p>${zhouText(id)}</p></div>`).join('');
      return {
        title: '拾遗工作台 · CASE #0412',
        html: `<div class="wb">
        <header class="wb-top"><div class="wb-logo"><b>拾遗</b><span>数字遗产整理系统 v3.2</span></div><div class="wb-user">实习整理员 · ${N} · 工号 ${S.player.id}</div></header>
        <div class="wb-grid">
          <section class="card wb-case">
            <div class="case-head"><span class="case-no">CASE #0412</span><span class="pill ${all ? 'ok' : ''}">${all ? '待执行' : '审阅中'}</span></div>
            <h2>逝者账户注销申请</h2>
            <table class="kv">
              <tr><td>逝者</td><td><b>林秀兰</b>（女，63 岁）</td></tr>
              <tr><td>常住地</td><td>${U.esc(W.H)}</td></tr>
              <tr><td>逝世时间</td><td>${U.date(W.death)} 04:12</td></tr>
              <tr><td>申请人</td><td>${nameShown}</td></tr>
              <tr><td>与逝者关系</td><td>子女（独生）</td></tr>
              <tr><td>申请人所在地</td><td>${cityShown}</td></tr>
              <tr><td>家属意见</td><td>全部删除，不保留</td></tr>
              <tr><td>申请人留言</td><td class="quote">“别给我看。直接删了吧。”</td></tr>
            </table>
          </section>
          <section class="card wb-acc">
            <h3>账户清单 <small>已获家属授权 · 共 ${U.num(W.TOTAL)} 条</small></h3>
            <table class="acc">${ACCOUNTS.map(a => `<tr data-href="${a.url}"><td><i class="fav" style="background:${SITES[a.site].fav[1]}">${SITES[a.site].fav[0]}</i>${a.n}</td><td>${a.t}</td><td class="r">${U.num(a.c)}</td><td class="r">${a.lock && !S.flags[a.lock] ? '<span class="lock">🔒 已加密</span>' : '<span class="open">可访问 ›</span>'}</td></tr>`).join('')}</table>
          </section>
          <section class="card wb-check">
            <h3>审阅清单 <small>${p} / ${CHECK.length}</small><a class="hintbtn" data-act="hint">我卡住了</a></h3>
            <div class="bar"><i style="width:${p / CHECK.length * 100}%"></i></div>
            <ul>${CHECK.map(c => `<li class="${S.seen[c.k] ? 'done' : ''}" data-href="${c.url}"><span class="box">${S.seen[c.k] ? '✓' : ''}</span>${c.label}</li>`).join('')}</ul>
            <p class="muted small">操作规范：逐项审阅 → 确认无需保留 → 执行永久删除。审阅期间请勿将个人情感代入案件（见《保密与回避协议》第 7 条）。</p>
          </section>
          <section class="card wb-chat"><h3>组长 · 老周</h3><div class="zlist">${z || '<p class="muted">暂无消息</p>'}</div></section>
          <section class="card wb-act">
            <button class="btn danger big" data-act="confirm" ${all ? '' : 'disabled'}>永久删除全部数据（${U.num(W.TOTAL)} 条）</button>
            <p class="muted small">${all ? '审阅已完成。此操作不可撤销。' : '完成审阅清单后可执行'}</p>
          </section>
        </div></div>`,
      };
    },
  },

  /* ---------------- 寻度 ---------------- */
  xundu: {
    host: 'xundu.com', name: '寻度', fav: ['寻', '#2563eb'],
    render(path, qs) {
      const top = `<div class="xd-bar">${L('xundu.com', '寻度首页')}${L('xundu.com/history', '搜索历史')}<span class="xd-user">秀兰 ▾</span></div>`;
      const form = (v = '') => `<form class="xd-form" data-act="search"><input name="wd" value="${U.esc(v)}" placeholder="${U.esc(W.C)}明天天气" autocomplete="off"><button>寻一下</button></form>`;
      if (path.startsWith('/history')) {
        mark('search');
        const maxC = W.cloud[0][1];
        const cloud = U.shuffle(W.cloud.slice(), U.rng(3)).map(([t, c]) => `<span style="font-size:${12 + Math.sqrt(c / maxC) * 52}px;opacity:${0.45 + Math.sqrt(c / maxC) * 0.55}">${U.esc(t)}</span>`).join('');
        const showAll = !!S.flags.xdAll;
        const list = showAll ? W.searches : W.searches.filter(s => s.d > U.ago(160));
        let html = '', last = '';
        list.forEach(s => {
          const k = U.date(s.d);
          if (k !== last) { html += `<h4>${U.rel(s.d)}<small>${U.date(s.d)} ${U.week(s.d)}</small></h4>`; last = k; }
          html += `<div class="xh-row ${s.tag === 'last' ? 'last' : ''}"><time>${U.time(s.d)}</time>${L('xundu.com/s?wd=' + encodeURIComponent(s.q), U.esc(s.q))}${s.tag === 'last' ? '<em>最后一条</em>' : ''}</div>`;
        });
        return {
          title: '搜索历史 - 寻度',
          html: `<div class="xd">${top}<div class="xd-wrap">${form()}
            <div class="xh-stat"><b>${U.num(W.TOTAL_SEARCH)}</b> 条搜索记录 · 其中「${U.esc(W.C)}天气」相关 <b class="red">${U.num(W.TOTAL_WEATHER)}</b> 条<br><small>平均每天 2 次 · 早上一次，睡前一次 · 持续 5 年 7 个月</small></div>
            <div class="xh-cloud">${cloud}</div><div class="xh-list">${html}</div>
            ${showAll ? '' : '<button class="btn ghost" data-act="xdAll">显示更早的记录</button>'}</div></div>`,
        };
      }
      if (path.startsWith('/s')) {
        const wd = (qs.get('wd') || '').trim();
        return { title: wd + ' - 寻度搜索', html: `<div class="xd">${top}<div class="xd-wrap res">${form(wd)}${this.results(wd)}</div></div>` };
      }
      const hot = ['降温来袭 多地气温创新低', '年轻人为什么不爱给父母打电话', '#你多久没回家了#', '如何教父母用智能手机', '父母的搜索记录有多扎心', '高铁票 退票率 节前上升'];
      return {
        title: '寻度一下，你就知道',
        html: `<div class="xd xd-home">${top}<div class="xd-logo"><b>寻</b><b>度</b></div>${form()}
          <div class="xd-hot"><h5>寻度热搜</h5>${hot.map((h, i) => `<div>${L('xundu.com/s?wd=' + encodeURIComponent(h), `<i>${i + 1}</i>${h}`)}</div>`).join('')}</div></div>`,
      };
    },
    results(wd) {
      const N = W.N, C = W.C, e = U.esc;
      let card = '';
      if (!wd) return '<p class="muted">请输入搜索内容</p>';
      if (/天气|气温|降温/.test(wd)) {
        const w = S.weather, city = wd.replace(/天气|明天|今天|气温|降温|这几天|最近|怎么样|[？?\s]/g, '') || C;
        const real = w && city === C;
        card = `<div class="xr-card wx"><div><b>${e(city)}</b> ${real ? '· 实时' : ''}</div><div class="big">${real ? Math.round(w.t) + '°' : '12°'}</div><div>${real ? wxText(w.code) : '多云'} · 明天 ${real ? Math.round(w.lo) + '~' + Math.round(w.hi) + '° ' + wxText(w.tcode) : '8~15°'}</div>
          ${real ? `<p class="muted small">这是 ${e(C)} 此刻真实的天气。</p>` : ''}</div>`;
      }
      if (wd.includes('林秀兰')) card += `<div class="xr-card"><b>未找到「林秀兰」的公开信息。</b><p class="muted">她不是名人。世界上大多数母亲都不是。</p></div>`;
      if (wd.includes(N)) card += `<div class="xr-card"><b>未找到「${e(N)}」的公开信息。</b><p>但在本账户的搜索记录中，这个词出现过 <b class="red">311</b> 次。</p></div>`;
      if (wd.includes('未读')) card += `<div class="xr-card"><b>未读</b> <span class="muted">[wèi dú]</span><p>消息已经送达，但对方还没有打开。</p><p class="muted">近义词：在忙。反义词：已读。</p></div>`;
      if (/^(家|回家|home)$/i.test(wd)) card += `<div class="xr-card">${L('home://', '<b>home://</b>')}<p class="muted">一盏一直亮着的灯。</p></div>`;
      if (wd.includes('秀兰')) card += `<div class="xr-card"><p>你在用她的账号搜索她自己的名字。</p><p class="muted">她生前从来没有搜过自己。</p></div>`;
      const r = U.rng(U.hash(wd));
      const src = ['寻度知道', '寻度百科', '健康问答网', '老年生活网', '知乎问答', '本地宝', '寻度经验'];
      const items = Array.from({ length: 6 }, (_, i) => {
        const s = src[Math.floor(r() * src.length)];
        const t = [`${wd}_${s}`, `关于“${wd}”的${120 + Math.floor(r() * 900)}个回答`, `${wd} - 最新资讯`, `${wd}？看完你就明白了`, `网友提问：${wd}`, `${wd}（图文详解）`][i];
        const d = ['很多父母都会搜索这个问题。最佳答案：别担心，孩子大了，有自己的生活……', '相关回答：其实只要多打几个电话就好了。采纳率 92%', '这个问题被浏览了 3.2 万次，大部分来自 55 岁以上的用户。', '建议：不要想太多，年轻人工作压力大，理解一下。', '提问者：秀兰 · 0 个回答', '步骤一：打开手机；步骤二：点开对话框；步骤三：……'][i];
        return `<div class="xr"><a>${e(t)}</a><cite>${s}</cite><p>${d}</p></div>`;
      }).join('');
      return card + items;
    },
  },

  /* ---------------- 鸿雁邮箱 ---------------- */
  mail: {
    host: 'hongyan.mail', name: '鸿雁邮箱', fav: ['鸿', '#c2410c'],
    render(path) {
      const side = `<aside class="ml-side"><div class="ml-acc">linxiulan1962@hongyan.mail</div>
        ${L('hongyan.mail', `收件箱 <b>${U.num(1233)}</b>`, path === '/' || path.startsWith('/m') ? 'on' : '')}${L('hongyan.mail/drafts', '草稿箱 <b>1</b>', path.startsWith('/drafts') ? 'on' : '')}<a>已发送 <b>0</b></a><a>垃圾邮件 <b>211</b></a></aside>`;
      const wrap = (inner, title) => ({ title: title + ' - 鸿雁邮箱', html: `<div class="ml"><header class="ml-top"><b>鸿雁</b>邮箱</header><div class="ml-body">${side}<main class="ml-main">${inner}</main></div></div>` });
      if (path.startsWith('/m/')) {
        const m = W.mails.find(x => x.id === path.slice(3));
        if (!m) return wrap('<p>邮件不存在</p>', '邮件');
        if (m.id.startsWith('ref')) mark('ticket');
        if (m.key === 'hosp') mark('hosp');
        return wrap(`${L('hongyan.mail', '‹ 返回收件箱', 'back')}<article class="ml-read"><h2>${U.esc(m.subj)}</h2><div class="ml-meta">发件人：${U.esc(m.from)} &lt;${m.addr}&gt;<br>时间：${U.dt(m.d)}<br>收件人：秀兰</div><div class="ml-content">${m.body}</div></article>`, m.subj);
      }
      if (path.startsWith('/drafts')) {
        const d = W.draftMail;
        return wrap(`<article class="ml-read"><h2>草稿 · ${d.subj}</h2><div class="ml-meta">收件人：${U.esc(d.to)}<br>最后编辑：${U.dt(U.ago(400, 23, 50))}</div><div class="ml-content draft">${U.esc(d.body).replace(/\n/g, '<br>')}<span class="caret"></span></div><p class="muted small">这封草稿在 400 天前被最后一次编辑。没有收件地址。</p></article>`, '草稿箱');
      }
      return wrap(`<div class="ml-list">${W.mails.map(m => `<div class="ml-row ${m.spam ? 'dim' : ''}" data-href="hongyan.mail/m/${m.id}"><b>${U.esc(m.from)}</b><span>${U.esc(m.subj)}</span><time>${U.rel(m.d)}</time></div>`).join('')}
        <div class="ml-row dim"><b>……</b><span>更早的 1,215 封邮件</span><time></time></div></div>`, '收件箱');
    },
  },

  /* ---------------- 淘物 ---------------- */
  taowu: {
    host: 'taowu.com', name: '淘物', fav: ['淘', '#ea580c'],
    render(path) {
      const top = `<header class="tw-top"><b>淘物</b><div class="tw-search">搜索宝贝</div><span>秀兰 · 我的淘物</span></header>`;
      if (path.startsWith('/o/')) {
        const o = W.orders.find(x => x.id === path.slice(3));
        if (!o) return { title: '淘物', html: top + '<p>订单不存在</p>' };
        if (o.id.startsWith('cake')) mark('cake');
        const ship = new Date(o.d.getTime() + 864e5), sign = new Date(o.d.getTime() + 864e5 * 2.5);
        return {
          title: '订单详情 - 淘物',
          html: `<div class="tw">${top}<div class="tw-wrap">${L('taowu.com', '‹ 我的订单', 'back')}
          <div class="tw-detail"><div class="tw-status">${o.status}</div>
          <div class="tw-addr">📍 ${U.esc(o.addr)}</div>
          <div class="tw-item"><div class="tw-ico">${o.icon}</div><div><b>${U.esc(o.title)}</b><p class="muted">${U.esc(o.spec)}</p><p>${U.esc(o.shop)}</p></div><div class="tw-price">¥${o.price}</div></div>
          ${o.note ? `<div class="tw-note"><b>买家留言</b><p>${U.esc(o.note)}</p></div>` : ''}
          <div class="tw-time"><p>下单时间：${U.dt(o.d)}</p><p>发货时间：${U.dt(ship)}</p><p>签收时间：${U.dt(sign)}</p></div>
          ${o.review ? `<div class="tw-review"><b>我的评价</b> ★★★★★<p>${U.esc(o.review)}</p></div>` : ''}</div></div></div>`,
        };
      }
      return {
        title: '我的订单 - 淘物',
        html: `<div class="tw">${top}<div class="tw-wrap"><h3>我的订单 <small>全部 412</small></h3>
        ${W.orders.map(o => `<div class="tw-order" data-href="taowu.com/o/${o.id}"><div class="tw-oh"><span>${U.esc(o.shop)}</span><span class="o">${o.status}</span></div>
          <div class="tw-item"><div class="tw-ico">${o.icon}</div><div><b>${U.esc(o.title)}</b><p class="muted">${U.esc(o.spec)} · ${U.date(o.d)}</p><p class="small">收货：${U.esc(o.addr)}</p></div><div class="tw-price">¥${o.price}</div></div></div>`).join('')}
        <p class="muted center">—— 更早的 400 个订单 ——</p></div></div>`,
      };
    },
  },

  /* ---------------- 拾光相册 ---------------- */
  album: {
    host: 'shiguang.photo', name: '拾光相册', fav: ['光', '#7c3aed'],
    render(path) {
      const top = `<header class="sg-top"><b>拾光</b>相册 <span>秀兰的相册</span></header>`;
      if (!S.flags.album) {
        return {
          title: '拾光相册 - 安全验证',
          html: `<div class="sg sg-lock">${top}<div class="lockbox"><div class="lockico">🔒</div><h3>该相册已加密</h3><p class="muted">由于登录设备变更，请回答密保问题</p>
          <form data-act="albumAns"><label>你家门口种的是什么树？</label><input name="a" maxlength="8" autocomplete="off" placeholder="2 个字"><button class="btn">验证</button></form>
          <p class="err" id="albErr"></p></div></div>`,
        };
      }
      mark('album');
      if (path.startsWith('/p/')) {
        const p = W.photos.find(x => x.id === path.slice(3));
        if (!p) return { title: '拾光相册', html: top };
        if (p.id === 'note') mark('note');
        const i = W.photos.indexOf(p), prev = W.photos[i - 1], next = W.photos[i + 1];
        return {
          title: '照片 - 拾光相册',
          html: `<div class="sg">${top}<div class="sg-view">${L('shiguang.photo', '‹ 全部照片', 'back')}<figure>${ART.photo(p, W)}<figcaption><time>${U.cdate(p.d)}</time><p>${U.esc(p.cap)}</p></figcaption></figure>
          <div class="sg-nav">${prev ? L('shiguang.photo/p/' + prev.id, '‹ 上一张') : '<span></span>'}${next ? L('shiguang.photo/p/' + next.id, '下一张 ›') : '<span></span>'}</div></div></div>`,
        };
      }
      return {
        title: '拾光相册',
        html: `<div class="sg">${top}<div class="sg-wrap"><p class="sg-stat">全部照片 <b>3,602</b> · 人物识别：<b>「孩子」2,880 张</b>、「自己」14 张</p>
        <div class="sg-grid">${W.photos.map(p => `<div class="sg-th" data-href="shiguang.photo/p/${p.id}">${ART.photo(p, W)}<span>${U.rel(p.d)}</span></div>`).join('')}
        ${Array.from({ length: 8 }, () => '<div class="sg-th ph"></div>').join('')}</div><p class="muted center">—— 还有 3,592 张，最早一张拍摄于 ${new Date().getFullYear() - 22} 年 ——</p></div></div>`,
      };
    },
  },

  /* ---------------- 微聊 ---------------- */
  weliao: {
    host: 'weliao.web', name: '微聊网页版', fav: ['微', '#16a34a'],
    render(path) {
      if (!S.flags.chat) {
        return {
          title: '微聊网页版 - 解锁',
          html: `<div class="wl wl-lock"><div class="wl-lockcard"><div class="wl-av big">🌸</div><b>秀兰</b><p class="muted">请输入 4 位密码</p>
          <div class="pin-dots" id="pinDots">${'<i></i>'.repeat(4)}</div>
          <div class="pinpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => k === '' ? '<span></span>' : `<button data-act="pin" data-k="${k}">${k}</button>`).join('')}</div>
          <p class="err" id="pinErr"></p></div></div>`,
        };
      }
      const N = U.esc(W.N), av = `<div class="wl-av kid">${U.esc([...W.N][0])}</div>`;
      const lastKid = W.chat[W.chat.length - 1];
      const convs = [{ id: 'kid', name: N, av, last: '[草稿] ' + U.esc(W.draft), d: lastKid.d, top: true }]
        .concat(W.groups.map(g => ({ id: g.id, name: U.esc(g.name), av: `<div class="wl-av">${g.avatar}</div>`, last: U.esc(g.msgs[g.msgs.length - 1].text), d: g.msgs[g.msgs.length - 1].d })));
      const cid = path.startsWith('/c/') ? path.slice(3) : null;
      const list = `<aside class="wl-list"><div class="wl-me"><div class="wl-av">🌸</div><b>秀兰</b></div>${convs.map(c => `<div class="wl-conv ${c.id === cid ? 'on' : ''} ${c.top ? 'top' : ''}" data-href="weliao.web/c/${c.id}">${c.av}<div><b>${c.name}</b><p class="${c.top ? 'draft' : ''}">${c.last}</p></div><time>${U.rel(c.d)}</time></div>`).join('')}</aside>`;
      let main = '<div class="wl-empty">🌸</div>', title = '微聊网页版';
      if (cid === 'kid') {
        mark('chat');
        title = W.N + ' - 微聊';
        let last = 0, body = '';
        W.chat.forEach((m, i) => {
          if (m.d - last > 3 * 3600e3) body += `<div class="wl-time">${U.rel(m.d)} ${U.time(m.d)}</div>`;
          last = m.d;
          if (m.t === 'sys') { body += `<div class="wl-sys">${U.esc(m.text)}</div>`; return; }
          const mine = m.from === 'me';
          let inner = '';
          if (m.t === 'text') inner = `<div class="bub">${U.esc(m.text)}</div>`;
          else if (m.t === 'voice') inner = `<div class="bub voice" data-act="voice" data-i="${i}"><span class="wave">${'<i></i>'.repeat(Math.min(14, 3 + Math.floor(m.sec / 5)))}</span>${m.sec}″${!m.read || m.key === 'voice' ? '<b class="dot"></b>' : ''}</div><div class="vtext" id="vt${i}"></div>`;
          else if (m.t === 'sticker') inner = `<div class="sticker">🌸🌸<br><b>早上好</b><br>☀️🌷</div>`;
          else if (m.t === 'img') inner = `<div class="bub img">${ART.photo({ id: m.art, art: m.art, cap: m.text }, W)}</div>`;
          else if (m.t === 'call') inner = `<div class="bub call">📹 ${U.esc(m.text)}</div>`;
          else if (m.t === 'transfer') inner = `<div class="bub transfer"><b>¥${m.amount}</b><p>${U.esc(m.text)}</p><small>${m.state}</small></div>`;
          body += `<div class="wl-msg ${mine ? 'mine' : ''}">${mine ? '<div class="wl-av">🌸</div>' : av}<div class="wl-b">${inner}${mine && m.t !== 'call' ? `<span class="rd ${m.read ? '' : 'no'}">${m.read ? '已读' : '未读'}</span>` : ''}</div></div>`;
        });
        main = `<div class="wl-chat"><header>${L('weliao.web', '‹', 'wl-back')}<b>${N}</b><small>置顶</small></header>
          <div class="wl-msgs" id="wlMsgs"><div class="wl-sys">—— 以上还有 7,558 条更早的消息 ——</div>${body}</div>
          <footer class="wl-input"><div class="draft-in"><em>[草稿]</em> ${U.esc(W.draft)}<span class="caret"></span></div><button data-act="draftSend">发送</button></footer></div>`;
      } else if (cid) {
        const g = W.groups.find(x => x.id === cid);
        if (g) {
          title = g.name + ' - 微聊';
          main = `<div class="wl-chat"><header>${L('weliao.web', '‹', 'wl-back')}<b>${U.esc(g.name)}</b></header><div class="wl-msgs">${g.msgs.map(m => `<div class="wl-time">${U.rel(m.d)} ${U.time(m.d)}</div><div class="wl-msg ${m.mine ? 'mine' : ''}"><div class="wl-av">${m.mine ? '🌸' : g.avatar}</div><div class="wl-b">${m.mine ? '' : `<small class="nm">${U.esc(m.from)}</small>`}<div class="bub">${U.esc(m.text)}</div></div></div>`).join('')}</div></div>`;
        }
      }
      return {
        title, html: `<div class="wl ${cid ? 'in-conv' : ''}">${list}<main class="wl-main">${main}</main></div>`,
        mount() { const m = U.$('#wlMsgs'); if (m) m.scrollTop = m.scrollHeight; },
      };
    },
  },

  /* ---------------- 途迹 ---------------- */
  tuji: {
    host: 'tuji.map', name: '途迹地图', fav: ['途', '#0284c7'],
    render() {
      return {
        title: '我的足迹 - 途迹地图',
        html: `<div class="tj"><header class="tj-top"><b>途迹</b> · 秀兰的足迹 <span class="muted">过去 5 年 · 活动半径 3.2 公里</span></header>
        <div class="tj-body"><div class="tj-map">${ART.map(W)}</div>
        <aside class="tj-side" id="tjSide"><h3>常去的地方</h3>${W.places.map(p => `<div class="tj-pl" data-act="place" data-id="${p.id}"><span>${p.icon}</span><b>${U.esc(p.name)}</b><em>${p.visits}</em></div>`).join('')}
        <div class="tj-info" id="tjInfo"><p class="muted">点击地图上的地点查看详情</p></div>
        <div class="tj-far">最远到过：<b>${U.esc(W.H)}站</b>（距家 4.1 公里）<br>${W.samecity ? '' : `距离 <b>${U.esc(W.C)}</b>：她查过 88 次，去过 0 次`}</div></aside></div></div>`,
      };
    },
  },

  /* ---------------- 隐藏页 home:// ---------------- */
  home: {
    host: 'home:', name: '家', fav: ['✦', '#1e293b'],
    render() {
      return { title: '家', html: `<div class="hm">${ART.night()}<p class="hm-t" id="hmT">凌晨的${U.esc(W.H)}。所有窗户都黑了。</p></div>` };
    },
  },
};

/* ---------------- 互动 ---------------- */
let pinBuf = '', pinFail = 0, albFail = 0;
const ACT = {
  search(f) { const v = f.wd.value.trim(); if (v) OS.nav('xundu.com/s?wd=' + encodeURIComponent(v)); },
  xdAll() { S.flags.xdAll = 1; U.save(); OS.render(true); },
  albumAns(f) {
    const v = f.a.value.trim().replace(/\s/g, '');
    if (/桂花|丹桂|金桂|银桂|osmanthus/i.test(v)) {
      S.flags.album = 1; U.save(); SFX.unlock(); OS.toast('验证成功'); OS.render(true);
    } else {
      albFail++; SFX.error(); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
      U.$('#albErr').textContent = albFail >= 2 ? '答案错误。提示：她搜过“门口的X今年怎么没开”。' : '答案错误';
    }
  },
  pin(b) {
    const k = b.dataset.k;
    SFX.click();
    if (k === '⌫') pinBuf = pinBuf.slice(0, -1);
    else if (pinBuf.length < 4) pinBuf += k;
    U.$$('#pinDots i').forEach((d, i) => d.classList.toggle('on', i < pinBuf.length));
    if (pinBuf.length === 4) {
      if (pinBuf === W.pin) { pinBuf = ''; S.flags.chat = 1; U.save(); OS.chatUnlock(); }
      else {
        pinFail++; SFX.error(); const d = U.$('#pinDots'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake');
        setTimeout(() => { pinBuf = ''; U.$$('#pinDots i').forEach(x => x.classList.remove('on')); }, 400);
        U.$('#pinErr').innerHTML = pinFail >= 3 ? '密码错误。<br>便签上写着：孩子的生日（月+日）。<br>淘物的蛋糕订单，每年是哪天送到的？' : '密码错误';
      }
    }
  },
  voice(b) {
    const i = +b.dataset.i, m = W.chat[i], box = U.$('#vt' + i);
    if (!box) return;
    if (this.voiceAudio && this.voiceButton === b && !this.voiceAudio.paused) {
      this.voiceAudio.pause(); b.classList.remove('playing'); return;
    }
    this.stopVoice();
    const audio = new Audio('assets/audio/' + m.audio + '.mp3');
    audio.muted = !!S.muted;
    this.voiceAudio = audio; this.voiceButton = b;
    box.innerHTML = '<small>语音转文字</small><p></p>';
    box.querySelector('p').textContent = m.text;
    audio.onended = () => this.stopVoice();
    audio.onerror = () => { this.stopVoice(); OS.toast('语音加载失败，请重试。'); };
    audio.play().then(() => {
      if (this.voiceAudio !== audio) { audio.pause(); return; }
      b.classList.add('playing');
      const dot = b.querySelector('.dot'); if (dot) dot.remove();
      if (m.key) mark(m.key);
    }).catch(() => { if (this.voiceAudio === audio) { this.stopVoice(); OS.toast('无法播放语音，请再次点击。'); } });
  },
  stopVoice() {
    if (this.voiceAudio) { this.voiceAudio.pause(); this.voiceAudio.onended = null; this.voiceAudio.onerror = null; }
    if (this.voiceButton) this.voiceButton.classList.remove('playing');
    this.voiceAudio = null; this.voiceButton = null;
  },
  draftSend() { SFX.error(); OS.toast('你没有权限代替逝者发送消息。'); },
  place(el) {
    const p = W.places.find(x => x.id === (el.dataset.id || el.dataset.place));
    U.$$('.tj-pl').forEach(x => x.classList.toggle('on', x.dataset.id === p.id));
    U.$$('.pin').forEach(x => x.classList.toggle('on', x.dataset.place === p.id));
    U.$('#tjInfo').innerHTML = `<h4>${p.icon} ${U.esc(p.name)}</h4><p>${p.info}</p><p class="muted">记录：${p.visits}</p>`;
    if (p.id === 'station') mark('map');
  },
  momwin(el) {
    el.classList.add('on');
    U.$('#hmT').innerHTML = '只有一扇窗还亮着。<br><br>王阿姨说，她晚上从来不关那盏灯。<br>“万一孩子哪天半夜回来呢。”';
  },
  hint() {
    const c = CHECK.find(x => !S.seen[x.k]);
    OS.zhouSay(c ? '提示：' + c.hint : '都审完了，去点删除吧。');
  },
  confirm() { OS.confirmDelete(); },
};
