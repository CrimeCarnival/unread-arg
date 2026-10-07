'use strict';
/* =========================================================
 * 世界生成：根据玩家入职登记的信息，生成“林秀兰”的一生数据
 * N = 玩家的称呼   C = 玩家现在所在城市   H = 玩家家乡
 * ========================================================= */
function buildWorld(P) {
  const N = P.name, C = P.city, H = P.home;
  const samecity = C === H;
  const r = U.rng(U.hash(N + C + H + P.bm + P.bd));
  const pin = U.pad(P.bm) + U.pad(P.bd);
  const now = new Date();
  const DEATH_AGO = 19;
  const death = U.ago(DEATH_AGO, 4, 12);

  // 生日：死亡前最近的若干个生日 & 下一个生日（定时消息的送达日）
  const bdayOf = y => new Date(y, P.bm - 1, P.bd, 9, 0);
  let nextBday = bdayOf(now.getFullYear());
  if (nextBday <= now) nextBday = bdayOf(now.getFullYear() + 1);
  const pastBdays = [];
  for (let y = now.getFullYear(); pastBdays.length < 6; y--) {
    const b = bdayOf(y);
    if (b < death) pastBdays.push(b);
  }
  const daysToBday = Math.ceil((nextBday - now) / 864e5);
  const Y = now.getFullYear();
  const yd = (yAgo, m, d, h = 21, mi = 13) => new Date(Y - yAgo, m - 1, d, h, mi);

  /* ---------------- 搜索记录 ---------------- */
  const Q = [];
  const q = (d, text, tag) => Q.push({ d, q: text, tag });
  const a = (days, h, m, text, tag) => { const d = new Date(death.getTime() - days * 864e5); d.setHours(h, m, 0, 0); q(d, text, tag); };

  // 死亡当天
  q(new Date(death.getTime() - 9 * 6e4), `${C}明天天气`, 'last');
  q(new Date(death.getTime() - 41 * 6e4), '晚上喘不上气 要不要打120', 'ill');
  q(new Date(death.getTime() - 43 * 6e4), '半夜喘不上气是怎么回事', 'ill');
  // 最近
  a(1, 22, 31, `${N}最近是不是很忙`);
  a(1, 22, 34, '微聊怎么看对方有没有看消息');
  a(2, 21, 50, '织围巾收针怎么收');
  a(3, 14, 5, '化疗后吃不下饭怎么办', 'ill');
  a(4, 10, 20, '假发 视频的时候看得出来吗', 'ill');
  a(5, 23, 2, '人走了以后微聊账号会怎么样');
  a(5, 23, 9, '微聊 定时发送消息 怎么设置');
  a(5, 23, 15, '定时消息 最长能设置多久');
  a(5, 23, 21, '定时消息 能不能定到明年');
  a(8, 20, 40, '男士围巾 简单织法 灰色');
  a(10, 15, 33, '化疗掉头发多久会长回来', 'ill');
  a(12, 9, 30, '异地就医 医保 怎么报销', 'ill');
  a(14, 22, 10, '告诉孩子自己生病了 会不会影响他工作');
  a(14, 22, 18, '要不要告诉孩子自己生病');
  a(16, 7, 40, `${H}到${C}高铁几个小时`);
  a(17, 8, 5, '化疗一个疗程多少钱', 'ill');
  a(20, 23, 40, '肺癌晚期能活多久', 'ill');
  a(20, 23, 44, '肺癌晚期 自己一个人能不能扛', 'ill');
  a(22, 11, 0, '肺上结节3公分严重吗', 'ill');
  a(24, 21, 15, `${C}冬天要穿秋裤吗`);
  a(27, 20, 3, '门口的桂花今年怎么没开');
  a(31, 9, 40, '咳嗽一个多月不好 挂什么科', 'ill');
  a(33, 21, 2, '“在忙”是什么意思');
  a(36, 22, 0, `${C}到${H}多远`);
  a(40, 20, 47, `${C}这几天降温吗`);
  a(44, 19, 30, '高铁票退票手续费多少');
  a(45, 21, 12, `${H}到${C}的高铁票`);
  a(52, 22, 9, '怎么给远方的人寄生日蛋糕');
  a(60, 21, 0, '老年人学手机 哪里有课');
  a(70, 22, 30, '年轻人加班到几点算正常');
  a(78, 20, 0, '咳嗽老不好 是不是天冷');
  a(85, 21, 40, `${C}最近有没有什么新闻`);
  // 往年（只给日期，按季节散布）
  const old = [
    [1, 1, 12, '一个人过年 做几个菜合适'], [1, 1, 20, '年夜饭 一个人吃 剩菜怎么办'], [1, 2, 3, '孩子过年不回家正常吗'],
    [1, 3, 15, '视频通话怎么打'], [1, 4, 2, '表情包怎么发'], [1, 5, 9, '母亲节 孩子没打电话'],
    [1, 6, 18, `${C}房租一般多少`], [1, 7, 25, `${C}夏天热不热`], [1, 9, 1, '国庆 高铁票 什么时候开抢'],
    [1, 9, 20, '桂花什么时候开'], [1, 10, 15, '秋裤 什么牌子 暖和'], [1, 11, 8, '香肠能不能寄快递'],
    [1, 12, 1, `${C}下雪了吗`], [2, 2, 10, 'emo是什么意思'], [2, 2, 11, '孩子说emo了 是不是不开心'],
    [2, 4, 4, '老花镜 多少度合适'], [2, 6, 1, '转账被退回是什么意思'], [2, 8, 30, '怎么把字调大'],
    [2, 10, 2, '孩子工作忙 不回消息'], [2, 12, 20, '冬至 一个人包饺子'], [3, 1, 30, '孩子说项目忙 是什么项目'],
    [3, 5, 20, '年轻人都喜欢什么礼物'], [3, 8, 8, `${C}有什么好吃的`], [3, 11, 11, '双十一 怎么买东西'],
    [4, 3, 3, '孩子不爱说话怎么办'], [4, 9, 9, `${C}安全吗`], [5, 8, 28, `孩子去${C}工作 要准备什么`],
    [5, 8, 30, `${C}离${H}多远`], [5, 9, 1, '孩子走了以后 家里太安静了'],
  ];
  old.forEach(([y, m, d, t]) => q(yd(y, m, d, 20 + Math.floor(r() * 3), Math.floor(r() * 59)), t));
  // 每天两次：早上查今天，晚上查明天
  let weatherCount = 0;
  for (let i = 1; i <= 120; i++) {
    const base = new Date(death.getTime() - i * 864e5);
    const m = new Date(base); m.setHours(6 + Math.floor(r() * 2), Math.floor(r() * 59), 0, 0);
    q(m, `${C}今天天气`, 'w'); weatherCount++;
    if (r() > 0.15) {
      const e = new Date(base); e.setHours(21 + Math.floor(r() * 2), Math.floor(r() * 59), 0, 0);
      q(e, `${C}明天天气`, 'w'); weatherCount++;
    }
  }
  const searches = Q.filter(x => x.d <= death).sort((x, y) => y.d - x.d);
  const TOTAL_WEATHER = 4213, TOTAL_SEARCH = 18406;

  // 词云
  const cloud = [
    [`${C}天气`, 4213], [`${C}明天天气`, 2105], [N, 311], ['高铁票', 96], ['退票', 9], ['在忙', 37], ['怎么看对方有没有看消息', 58],
    ['桂花', 24], ['降温', 141], ['秋裤', 19], ['化疗', 33], ['定时消息', 6], [`${H}到${C}`, 88], ['视频通话', 15],
    ['表情包', 12], ['加班', 27], ['emo', 3], ['蛋糕', 18], ['围巾', 11], ['一个人', 46], ['肺', 21], ['生日', 30],
  ];

  /* ---------------- 邮件 ---------------- */
  const mails = [];
  const M = (o) => mails.push(Object.assign({ tags: [] }, o));
  M({
    id: 'sched', from: '微聊团队', addr: 'no-reply@weliao.com', d: U.ago(DEATH_AGO + 5, 23, 24),
    subj: '【微聊】您的定时消息已设置成功', key: true,
    body: `<p>尊敬的微聊用户 <b>秀兰</b>：</p><p>您已成功设置一条<b>定时消息</b>。</p>
      <table class="kv"><tr><td>接收人</td><td>${U.esc(N)}</td></tr><tr><td>预定送达时间</td><td>${U.cdate(nextBday)} 09:00</td></tr><tr><td>状态</td><td>等待发送</td></tr></table>
      <p class="muted">温馨提示：定时消息在送达之前，接收方无法看到；根据《微聊用户协议》第 12.4 条，<b>已进入发送队列的定时消息无法被删除或撤回</b>。</p>`,
  });
  M({
    id: 'hosp2', from: '市第一人民医院', addr: 'service@h1hospital.cn', d: U.ago(DEATH_AGO + 9, 8, 0), key: 'hosp',
    subj: '住院缴费通知 · 肿瘤内科 23 床',
    body: `<p>林秀兰 患者您好：</p><p>您于 ${U.md(U.ago(DEATH_AGO + 10))} 办理入院，科室：<b>肿瘤内科</b>，床位：23 床。</p>
      <table class="kv"><tr><td>预交金余额</td><td>¥ 1,204.50</td></tr><tr><td>陪护人</td><td><span class="red">未登记</span></td></tr></table>
      <p>请尽快补缴费用。<b>如有家属，请家属到护士站登记陪护信息。</b></p>`,
  });
  M({
    id: 'hosp1', from: '市第一人民医院', addr: 'service@h1hospital.cn', d: U.ago(DEATH_AGO + 26, 10, 15), key: 'hosp',
    subj: '检查报告已出 · 胸部增强CT',
    body: `<p>林秀兰 您好：</p><p>您的 <b>胸部增强CT</b> 报告已出具，请登录查看或到门诊自助机打印。</p>
      <div class="report"><b>影像所见：</b>右肺上叶见一不规则软组织肿块，大小约 31mm×27mm，边缘可见分叶及毛刺……<br><b>印象：</b>考虑周围型肺癌可能性大，建议进一步检查。</div>
      <p>医生备注：<b>建议家属陪同复诊。</b></p>`,
  });
  M({
    id: 'neigh', from: `${H}市清河社区`, addr: 'qinghe@community.gov', d: U.ago(DEATH_AGO + 12, 16, 40),
    subj: '独居老人季度走访记录（抄送本人）',
    body: `<p>走访对象：林秀兰（63岁，独居）</p><p>走访情况：老人精神尚可，咳嗽较重，自述“小毛病”。家中整洁，阳台晾着一条织了一半的灰色围巾。</p>
      <table class="kv"><tr><td>紧急联系人</td><td>${U.esc(N)}（子女）</td></tr><tr><td>联系人所在地</td><td>${U.esc(C)}</td></tr><tr><td>是否已告知联系人</td><td>老人要求<b>暂不告知</b></td></tr></table>`,
  });
  M({
    id: 'album', from: '拾光相册', addr: 'safe@shiguang.com', d: U.ago(400, 19, 2),
    subj: '密保问题设置成功', key: 'album',
    body: `<p>秀兰 您好：</p><p>您为“拾光相册”设置了密保问题，忘记密码时可用于找回：</p>
      <table class="kv"><tr><td>密保问题</td><td><b>你家门口种的是什么树？</b></td></tr><tr><td>答案</td><td>●●（2个字）</td></tr></table>
      <p class="muted">提示：请设置只有您自己知道的答案。</p>`,
  });
  M({
    id: 'school', from: '夕阳红老年大学', addr: 'class@xiyanghong.edu', d: U.ago(480, 9, 0),
    subj: '报名成功：《智能手机入门》秋季班',
    body: `<p>林秀兰 学员您好，您已报名《智能手机入门》。课程安排：</p>
      <ol><li>怎么打字、怎么把字调大</li><li>怎么发语音</li><li><b>怎么看对方有没有读你的消息</b></li><li>怎么视频通话</li><li>怎么发表情包</li><li>怎么网购、寄快递</li></ol>
      <p>报名表“学习目的”一栏，您填写的是：<b>“想和孩子多说几句话。”</b></p>`,
  });
  // 高铁票：购票成功 → 退票
  const trips = [
    [U.ago(DEATH_AGO + 44, 21, 40), U.ago(DEATH_AGO + 40, 21, 50), '看看孩子'],
    [yd(1, 9, 29, 20, 11), yd(1, 9, 30, 22, 47), '国庆'],
    [yd(2, 1, 18, 19, 0), yd(2, 1, 20, 23, 5), '春节前'],
    [yd(2, 9, 20, 20, 30), yd(2, 9, 28, 22, 10), '国庆'],
    [yd(3, 5, 8, 20, 15), yd(3, 5, 9, 22, 12), '母亲节'],
    [yd(4, 1, 22, 21, 0), yd(4, 1, 24, 23, 30), '春节前'],
  ];
  trips.forEach(([buy, ref], i) => {
    const no = 'G' + (1000 + Math.floor(r() * 8000)), seat = `${2 + Math.floor(r() * 12)}车${U.pad(1 + Math.floor(r() * 17))}${'ABCDF'[Math.floor(r() * 5)]}号`;
    const price = 200 + Math.floor(r() * 380) + 0.5, fee = Math.round(price * 0.2);
    const go = new Date(ref.getTime() + 864e5); go.setHours(7, 32);
    M({
      id: 'ref' + i, from: '铁路12306', addr: '12306@rails.cn', d: ref, key: i === 0 ? 'ticket' : null,
      subj: `退票成功 ${no}次 ${H}→${C}`,
      body: `<p>尊敬的 林秀兰 女士：</p><p>您购买的 <b>${U.md(go)} ${no}次</b> ${U.esc(H)}站→${U.esc(C)}站 ${seat}（二等座）已办理退票。</p>
        <table class="kv"><tr><td>票价</td><td>¥${price.toFixed(1)}</td></tr><tr><td>退票手续费</td><td>¥${fee}.0</td></tr><tr><td>退款金额</td><td>¥${(price - fee).toFixed(1)}</td></tr></table>
        <p class="muted">退票时间：${U.dt(ref)}　｜　这是您在本账户的第 <b>${trips.length - i}</b> 张未出行的 ${U.esc(H)}→${U.esc(C)} 车票。</p>`,
    });
    M({
      id: 'buy' + i, from: '铁路12306', addr: '12306@rails.cn', d: buy,
      subj: `购票成功 ${no}次 ${H}→${C}`,
      body: `<p>尊敬的 林秀兰 女士：</p><p>您已成功购买 <b>${U.md(go)} ${no}次</b> ${U.esc(H)}站→${U.esc(C)}站 ${seat}，07:32 开。</p><p class="muted">订单备注（仅自己可见）：${trips[i][2]}</p>`,
    });
  });
  M({ id: 'cake0', from: '淘物', addr: 'notice@taowu.com', d: new Date(pastBdays[0].getTime() + 3600e3 * 5), subj: `您的宝贝已签收：生日蛋糕（6寸）· 收货地：${C}`, body: `<p>您购买的商品已由 <b>${U.esc(N)}</b> 签收。</p><p class="muted">签收照片：门口。</p>` });
  M({ id: 'spam1', from: '康养之家', addr: 'ad@kangyang.biz', d: U.ago(DEATH_AGO + 3, 10, 0), subj: '【限时】中老年蛋白粉 买二送一 子女孝心首选', body: '<p>子女不在身边？让蛋白粉陪伴您！</p><p class="muted">退订回T</p>', spam: true });
  M({ id: 'spam2', from: '云盘', addr: 'vip@cloudpan.com', d: U.ago(DEATH_AGO + 15, 12, 0), subj: '您的相册空间即将用完（98%）', body: '<p>您的相册已存储 3,602 张照片，其中 <b>2,941 张</b> 为同一人物。是否开通会员扩容？</p>', spam: true });
  M({ id: 'spam3', from: '老年大学', addr: 'class@xiyanghong.edu', d: U.ago(DEATH_AGO + 2, 9, 0), subj: '林秀兰同学，您已连续缺课 2 次', body: '<p>林秀兰同学：您已连续两次未到课，同学们都很想您，下周课程《如何设置定时消息》复习课，请准时参加。</p>' });
  mails.sort((x, y) => y.d - x.d);
  const draftMail = { to: N, subj: '（无主题）', body: `${N}：\n\n妈妈不太会写这个。\n\n你小时候` };

  /* ---------------- 订单 ---------------- */
  const orders = [];
  pastBdays.forEach((b, i) => {
    const d = new Date(b.getTime() - 864e5 * (2 + i % 2)); d.setHours(21, 30 + i);
    orders.push({
      id: 'cake' + i, shop: `${C}·麦芽烘焙`, icon: '🎂', title: '生日蛋糕 6寸 · 动物奶油', spec: '少糖（备注：不要太甜）',
      price: 168, d, status: '交易成功', addr: `${N}（收）· ${C}`, key: i === 0 ? 'cake' : null,
      note: `请在 ${U.md(b)} 上午送到，贺卡写：“生日快乐，好好吃饭。——妈”。不要打电话，放门口就行，别打扰孩子上班。`,
      review: i === 4 ? '孩子说收到了！还说好吃！五星！！' : ['不知道孩子吃了没有。应该吃了吧。', '应该送到了。孩子没说，应该是忙。', '快递说放门口了。今年也不知道甜不甜。', '送到了就好。', '孩子没说好不好吃。'][i] || '送到了就好。',
    });
  });
  const O = (o) => orders.push(Object.assign({ status: '交易成功', addr: '林秀兰（收）· ' + H }, o));
  O({ id: 'yarn', shop: '织趣毛线屋', icon: '🧶', title: '羊毛混纺毛线 · 灰色 · 6团', spec: '灰色', price: 59, d: U.ago(DEATH_AGO + 6, 20, 41), review: '颜色是孩子小时候说的那种灰。', key: 'yarn' });
  O({ id: 'wig', shop: '美发假发旗舰店', icon: '💇', title: '中老年女士假发 短发 自然款', spec: '自然黑', price: 239, d: U.ago(DEATH_AGO + 13, 22, 3), review: '戴上视频，孩子应该看不出来。' });
  O({ id: 'stand', shop: '数码配件店', icon: '📱', title: '手机支架 · 视频通话用', spec: '桌面款', price: 19.9, d: U.ago(500, 10, 11), review: '装好了。等孩子有空。' });
  O({ id: 'glass', shop: '明目眼镜', icon: '👓', title: '老花镜 +200度', spec: '+200', price: 45, d: yd(2, 4, 6, 11, 0), review: '戴上看孩子的消息清楚多了。' });
  O({ id: 'pants', shop: '暖冬保暖内衣', icon: '🧦', title: '加绒秋裤 男女同款', spec: '尺码：不知道选的L', price: 89, d: yd(1, 10, 16, 21, 5), addr: `${N}（收）· ${C}`, review: '尺码不知道对不对，没问。' });
  O({ id: 'sausage', shop: '顺丰速运', icon: '📦', title: '快递寄件：自制香肠 2斤', spec: '冷链', price: 46, d: yd(1, 11, 9, 9, 30), addr: `${N}（收）· ${C}`, review: '自己灌的，外面买的不干净。' });
  orders.sort((x, y) => y.d - x.d);

  /* ---------------- 照片 ---------------- */
  const photos = [
    { id: 'win', d: U.ago(DEATH_AGO + 3, 14, 2), art: 'window', cap: '病房窗外。今天天气好。不知道' + C + '天气好不好。' },
    { id: 'scarf', d: U.ago(DEATH_AGO + 4, 16, 30), art: 'scarf', cap: '还差一点。冬天前要织完。' },
    { id: 'note', d: U.ago(DEATH_AGO + 12, 9, 0), art: 'note', cap: '冰箱上的便签，怕自己忘了。', key: 'note' },
    { id: 'station2', d: U.ago(DEATH_AGO + 39, 7, 5), art: 'station', cap: '又来了一趟。没进去。孩子忙。' },
    { id: 'selfie', d: yd(1, 4, 3, 15, 0), art: 'selfie', cap: '学会自拍了。' },
    { id: 'call', d: yd(1, 3, 16, 20, 30), art: 'call', cap: '第一次视频成功！孩子瘦了。' },
    { id: 'dinner', d: yd(1, 1, 28, 19, 0), art: 'dinner', cap: '年夜饭。四个菜，' + N + '爱吃的。' },
    { id: 'osm', d: yd(2, 9, 26, 10, 0), art: 'osmanthus', cap: '门口那棵桂花又开了。' + N + '小时候最喜欢在树下捡桂花。' },
    { id: 'station1', d: yd(5, 9, 1, 8, 0), art: 'station', cap: N + '去' + C + '那天。没敢哭。' },
    { id: 'bike', d: yd(19, 5, 3, 16, 0), art: 'bike', cap: N + '第一次骑自行车，摔了没哭。（翻拍老照片）' },
  ];

  /* ---------------- 微聊 ---------------- */
  const me = 'me', kid = 'kid';
  const T = (from, d, text, read = true) => ({ t: 'text', from, d, text, read });
  const V = (from, d, sec, text, read = true) => ({ t: 'voice', from, d, sec: sec === 58 ? 37 : 15, audio: sec === 58 ? 'scarf' : 'miss-you', key: sec === 58 ? 'voice' : null, text, read });
  const chat = [
    T(me, yd(5, 9, 1, 21, 3), '到了吗？'),
    T(kid, yd(5, 9, 1, 23, 40), '到了，刚收拾完'),
    T(me, yd(5, 9, 1, 23, 41), '好，早点睡。吃饭了吗'),
    T(kid, yd(5, 9, 2, 0, 15), '吃了'),
    T(me, yd(4, 1, 22, 20, 0), '过年回来吗？'),
    T(kid, yd(4, 1, 23, 13, 2), '项目忙，今年先不回了'),
    T(me, yd(4, 1, 23, 13, 3), '好好好，工作要紧'),
    { t: 'sys', d: yd(3, 3, 9, 20, 0), text: '“秀兰”拍了拍“' + N + '”' },
    { t: 'call', from: me, d: yd(3, 3, 9, 20, 1), text: '视频通话 · 对方未接听', read: true },
    T(kid, yd(3, 3, 9, 22, 30), '刚开会呢'),
    T(me, yd(3, 3, 9, 22, 31), '没事没事，你忙'),
    T(me, yd(2, 2, 10, 21, 0), '你朋友圈说emo了，是什么意思，是不是不开心'),
    T(kid, yd(2, 2, 11, 1, 3), '没事，网上随便说的'),
    T(me, yd(2, 2, 11, 7, 2), '没事就好'),
    { t: 'transfer', from: me, d: yd(2, 6, 1, 19, 0), amount: '500.00', text: '买点好吃的', state: '已被退还', read: true },
    T(kid, yd(2, 6, 1, 23, 0), '妈我不缺钱，你自己留着'),
    V(me, yd(2, 6, 1, 23, 2), 32, '……也没什么事。就是想听听你声音。你忙你的，不用回。'),
    { t: 'img', from: me, d: yd(1, 1, 28, 19, 2), art: 'dinner', text: '[图片]', read: true },
    T(me, yd(1, 1, 28, 19, 2), '年夜饭。做了你爱吃的红烧肉'),
    T(kid, yd(1, 1, 29, 0, 1), '新年快乐妈'),
    T(me, yd(1, 1, 29, 0, 1), '新年快乐！！'),
    { t: 'sticker', from: me, d: yd(1, 4, 2, 7, 1), text: '早上好', read: true },
    T(kid, yd(1, 4, 2, 9, 30), '哈哈哈妈你从哪学的表情包'),
    T(me, yd(1, 4, 2, 9, 31), '老年大学！老师教的！'),
    T(me, yd(1, 4, 2, 9, 31), '以后天天给你发'),
    T(kid, yd(1, 4, 2, 9, 40), '[捂脸]'),
    T(me, yd(1, 9, 29, 20, 0), '国庆回来吗？'),
    T(kid, yd(1, 9, 30, 21, 0), '不回了，要加班'),
    T(me, yd(1, 9, 30, 22, 46), '好好好'),
    T(me, yd(1, 10, 16, 21, 10), '给你寄了秋裤，' + C + '要降温了，记得穿', false),
    T(me, yd(1, 11, 9, 9, 33), '香肠寄过去了，放冰箱冻着', true),
    T(kid, yd(1, 11, 10, 20, 0), '收到了'),
  ];
  // 近几个月：天气提醒，大多未读
  const wx = ['明天' + C + '降温，多穿点', C + '明天有雨，记得带伞', C + '这两天空气不好，出门戴口罩', '明天' + C + '晴天，可以晒晒被子', C + '晚上冷，被子盖好', '明天' + C + '大风，骑车慢点'];
  [88, 81, 74, 69, 63, 58, 55, 49].forEach((g, i) => chat.push(T(me, U.ago(DEATH_AGO + g, 21, 20 + i), wx[i % wx.length], g > 80)));
  chat.push(
    T(me, pastBdays[0], '生日快乐！给你订了蛋糕，中午前送到', true),
    T(kid, new Date(pastBdays[0].getTime() + 3600e3 * 11), '谢谢妈'),
    T(me, U.ago(DEATH_AGO + 45, 21, 41), '妈这几天想去你那看看，不打扰你，看一眼就回来', false),
    T(me, U.ago(DEATH_AGO + 40, 22, 49), '算了，你忙，妈不去了', false),
    T(me, U.ago(DEATH_AGO + 26, 11, 2), '今天去医院了，小毛病，不用担心', false),
    V(me, U.ago(DEATH_AGO + 24, 20, 30), 58, '孩子啊，妈最近在给你织围巾，灰色的，你小时候说灰色好看……也不知道你现在还喜不喜欢。你那儿冬天冷，你上班路上戴。妈手慢，可能要织一阵子。你别嫌土啊。', false),
    { t: 'call', from: me, d: U.ago(DEATH_AGO + 21, 20, 0), text: '视频通话 · 对方未接听', read: true },
    T(kid, U.ago(DEATH_AGO + 21, 23, 50), '妈我最近忙，有事打电话'),
    T(me, U.ago(DEATH_AGO + 21, 23, 51), '没事，妈就是想看看你。你忙，不打扰你了'),
    { t: 'sticker', from: me, d: U.ago(DEATH_AGO + 16, 7, 0), text: '早上好', read: false },
    { t: 'sticker', from: me, d: U.ago(DEATH_AGO + 9, 7, 0), text: '早上好', read: false },
    T(me, U.ago(DEATH_AGO + 6, 21, 3), '围巾快织好了', false),
    T(me, U.ago(DEATH_AGO + 3, 20, 10), C + '明天降温，多穿点', false),
    T(me, U.ago(DEATH_AGO + 1, 22, 35), N + '，最近是不是很忙', false),
  );
  for (let i = chat.length - 1; i >= 0; i--) if (chat[i].d > death) chat.splice(i, 1);
  chat.sort((x, y) => x.d - y.d);
  const draft = N + '，妈其实生病了，';
  const UNREAD_TOTAL = 2941;

  const groups = [
    {
      id: 'class', name: '夕阳红·智能手机3班（41）', avatar: '🌅', msgs: [
        { from: '张老师', d: U.ago(480, 15, 0), text: '同学们，消息发出去以后，下面显示“已读”，就说明对方看过啦～' },
        { from: '老刘', d: U.ago(480, 15, 1), text: '学会了！' },
        { from: '秀兰', d: U.ago(480, 15, 3), text: '老师，如果一直是“未读”呢', mine: true },
        { from: '张老师', d: U.ago(480, 15, 5), text: '那可能是对方忙，还没顾上看～不要着急哈' },
        { from: '秀兰', d: U.ago(480, 15, 5), text: '好的，谢谢老师。孩子是忙。', mine: true },
        { from: '秀兰', d: U.ago(DEATH_AGO + 5, 23, 30), text: '老师，定时消息最远能定多久？', mine: true },
        { from: '张老师', d: U.ago(DEATH_AGO + 5, 23, 58), text: '最长一年哦～秀兰阿姨是要给谁准备惊喜呀？' },
        { from: '秀兰', d: U.ago(DEATH_AGO + 4, 6, 40), text: '孩子生日。怕到时候忘了。', mine: true },
      ]
    },
    {
      id: 'wang', name: '王阿姨（楼下）', avatar: '👵', msgs: [
        { from: '王阿姨', d: U.ago(DEATH_AGO + 30, 18, 0), text: '秀兰，晚上跳舞去不？' },
        { from: '秀兰', d: U.ago(DEATH_AGO + 30, 18, 20), text: '不去了，咳得厉害', mine: true },
        { from: '王阿姨', d: U.ago(DEATH_AGO + 30, 18, 21), text: '你家孩子啥时候回来啊？' },
        { from: '秀兰', d: U.ago(DEATH_AGO + 30, 18, 25), text: '孩子在' + C + '干大事呢，忙', mine: true },
        { from: '秀兰', d: U.ago(DEATH_AGO + 10, 9, 0), text: '王姐，我住院的事，别跟孩子说', mine: true },
        { from: '王阿姨', d: U.ago(DEATH_AGO + 10, 9, 3), text: '唉，你这人' },
        { from: '王阿姨', d: U.ago(DEATH_AGO - 1, 8, 0), text: '秀兰？' },
        { from: '王阿姨', d: U.ago(DEATH_AGO - 1, 8, 1), text: '[未接来电]' },
      ]
    },
    {
      id: 'doc', name: '李医生（社区）', avatar: '🩺', msgs: [
        { from: '李医生', d: U.ago(DEATH_AGO + 25, 10, 0), text: '林阿姨，CT结果需要家属一起来听一下，治疗方案要商量' },
        { from: '秀兰', d: U.ago(DEATH_AGO + 25, 10, 30), text: '我自己来就行。孩子在外地，忙', mine: true },
        { from: '李医生', d: U.ago(DEATH_AGO + 25, 10, 31), text: '这个……最好还是告诉孩子' },
        { from: '秀兰', d: U.ago(DEATH_AGO + 25, 10, 40), text: '等过完年再说吧。别让孩子分心', mine: true },
      ]
    },
    {
      id: 'self', name: '文件传输助手', avatar: '📁', msgs: [
        { from: '秀兰', d: U.ago(600, 21, 0), text: `${N}爱吃：红烧肉、糖醋排骨。不吃香菜。`, mine: true },
        { from: '秀兰', d: U.ago(590, 21, 0), text: `${N}的鞋码：不知道。下次问。`, mine: true },
        { from: '秀兰', d: U.ago(300, 21, 0), text: `${N}生日：${P.bm}月${P.bd}日。蛋糕提前三天订。`, mine: true },
        { from: '秀兰', d: U.ago(DEATH_AGO + 14, 22, 30), text: '要跟孩子说的话：', mine: true },
      ]
    },
  ];

  /* ---------------- 足迹 ---------------- */
  const places = [
    { id: 'home', name: '家', x: 300, y: 330, icon: '🏠', info: `${H} · 清河小区 3 栋 2 单元。门口有一棵桂花树。`, visits: '—' },
    { id: 'market', name: '清河菜市场', x: 180, y: 250, icon: '🥬', info: '每天早上 7:10 左右。买一个人的菜。', visits: '1,604 次' },
    { id: 'school', name: '夕阳红老年大学', x: 430, y: 220, icon: '🏫', info: '每周三下午。智能手机班。', visits: '58 次' },
    { id: 'express', name: '快递驿站', x: 220, y: 400, icon: '📦', info: `寄件 47 次。收件地址全部是：${C}。`, visits: '47 次' },
    { id: 'hosp', name: '市第一人民医院', x: 470, y: 400, icon: '🏥', info: '最近一个月 14 次。总是一个人来。', visits: '31 次' },
    { id: 'station', name: `${H}站`, x: 560, y: 120, icon: '🚉', info: '到达 9 次。进站 0 次。<br>每次停留 40 分钟左右，坐在 2 号口外的长椅上。', visits: '9 次', key: true },
  ];

  /* ---------------- 碎片（终章文字雨） ---------------- */
  const fr = new Set();
  searches.slice(0, 160).forEach(s => fr.add(s.q));
  chat.forEach(m => m.text && m.from === me && fr.add(m.text.slice(0, 22)));
  orders.forEach(o => fr.add(o.title));
  mails.forEach(m => fr.add(m.subj.slice(0, 22)));
  ['未读', '未读', '未读', '已退票', '在忙', '好好好', '你忙', '不打扰你了', '多穿点', '早上好'].forEach(x => fr.add(x));
  const fragments = [...fr];

  return {
    N, C, H, samecity, pin, death, nextBday, daysToBday, pastBdays, searches, cloud, TOTAL_WEATHER, TOTAL_SEARCH,
    mails, draftMail, orders, photos, chat, draft, groups, UNREAD_TOTAL, places, fragments,
    TOTAL: 31486, weatherCount,
    finalMsg: `${N}：\n\n生日快乐。\n\n今天${C}冷不冷？妈查了，多穿点。\n\n围巾织好了，在衣柜第二层，灰色的。妈手慢，你别嫌土。\n\n蛋糕今年订不了了，你自己买一个，少糖的，别太甜。\n\n妈没什么事。就是想你了。\n\n不用回。你忙。\n\n妈`,
  };
}
