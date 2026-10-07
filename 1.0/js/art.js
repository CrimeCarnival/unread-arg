'use strict';
/* ========== 手绘风 SVG：照片、地图、夜景 ========== */
const ART = {
  frame(inner, bg = '#e9e2d0', filter = true) {
    return `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" class="art">
      <defs><filter id="grain"><feTurbulence baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .08 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
      <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>
      <rect width="300" height="220" fill="${bg}"/>${inner}
      ${filter ? '<rect width="300" height="220" filter="url(#grain)"/><rect width="300" height="220" fill="url(#vig)"/>' : ''}</svg>`;
  },
  person(x, y, s = 1, c = '#5a6b7c') {
    return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-34" r="9" fill="#e8c9a8"/><path d="M-9-38q9-12 18 0" fill="#3a3a3a"/><path d="M-12-24h24l4 30h-32z" fill="${c}"/><rect x="-9" y="6" width="7" height="20" fill="#333"/><rect x="2" y="6" width="7" height="20" fill="#333"/></g>`;
  },
  bike() {
    return this.frame(`<rect y="150" width="300" height="70" fill="#9bb07a"/><path d="M0 150h300" stroke="#7f9560" stroke-width="3"/>
      <rect x="0" y="0" width="300" height="150" fill="#cfe0ea"/><circle cx="250" cy="40" r="18" fill="#f4e4a6"/>
      <g stroke="#b33" stroke-width="4" fill="none"><circle cx="120" cy="170" r="18"/><circle cx="180" cy="170" r="18"/><path d="M120 170l25-25h25l10 25M145 145l-5-12"/></g>
      ${this.person(150, 140, .7, '#e57e3a')}${this.person(95, 168, 1.1, '#7b5f8c')}
      <path d="M108 140q20 -6 32 -2" stroke="#e8c9a8" stroke-width="5" fill="none"/>`, '#d9c9a3');
  },
  station() {
    return this.frame(`<rect width="300" height="220" fill="#c9cfd6"/><rect x="40" y="40" width="220" height="110" fill="#8a96a3"/>
      <rect x="40" y="40" width="220" height="22" fill="#5b6672"/><text x="150" y="57" fill="#fff" font-size="14" text-anchor="middle" font-family="serif">出 站 口　·　进 站 口</text>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${55 + i * 42}" y="78" width="30" height="72" fill="#bcd3e0" opacity=".8"/>`).join('')}
      <rect y="150" width="300" height="70" fill="#a8a29a"/><rect x="40" y="170" width="70" height="8" fill="#6b4f3a"/><rect x="45" y="178" width="4" height="14" fill="#444"/><rect x="100" y="178" width="4" height="14" fill="#444"/>
      ${this.person(75, 172, .8, '#7b5f8c')}`, '#bbb');
  },
  osmanthus() {
    let dots = ''; const r = U.rng(7);
    for (let i = 0; i < 140; i++) dots += `<circle cx="${80 + r() * 140}" cy="${30 + r() * 110}" r="${1.5 + r() * 2}" fill="#f2b632"/>`;
    for (let i = 0; i < 30; i++) dots += `<circle cx="${60 + r() * 180}" cy="${190 + r() * 25}" r="1.6" fill="#f2b632"/>`;
    return this.frame(`<rect width="300" height="220" fill="#e7eef0"/><rect x="0" y="0" width="60" height="220" fill="#cbb79a"/><rect x="10" y="40" width="40" height="120" fill="#8a6a4a"/>
      <rect x="143" y="120" width="14" height="80" fill="#6a4b2e"/><ellipse cx="150" cy="85" rx="85" ry="65" fill="#3f6b3a"/><ellipse cx="120" cy="70" rx="45" ry="35" fill="#4c7d45"/><ellipse cx="185" cy="95" rx="40" ry="30" fill="#4c7d45"/>
      <rect y="195" width="300" height="25" fill="#b5ab9a"/>${dots}`);
  },
  dinner() {
    return this.frame(`<rect width="300" height="220" fill="#6b4a3a"/><ellipse cx="150" cy="130" rx="140" ry="70" fill="#a37450"/>
      ${[[95, 105, '#b5442e'], [200, 105, '#d9a441'], [100, 160, '#5f8b3a'], [205, 160, '#e3d6b5']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="38" ry="20" fill="#f4f1ea"/><ellipse cx="${x}" cy="${y}" rx="26" ry="12" fill="${c}"/>`).join('')}
      <rect x="140" y="182" width="20" height="16" rx="3" fill="#f4f1ea"/><path d="M162 190l40 -8M162 194l40 -6" stroke="#c8a165" stroke-width="2"/>
      <rect x="235" y="40" width="30" height="40" fill="#c33"/><text x="250" y="66" font-size="18" fill="#f5d36b" text-anchor="middle" font-family="serif">福</text>`, '#6b4a3a');
  },
  call() {
    return this.frame(`<rect width="300" height="220" fill="#1d1f24"/><rect x="40" y="10" width="220" height="200" rx="10" fill="#4a5560"/>
      ${this.person(150, 200, 2.6, '#2f3b4a')}<rect x="190" y="20" width="60" height="80" rx="6" fill="#d8c3a5" stroke="#fff" stroke-width="2"/>${this.person(220, 98, 1, '#7b5f8c')}
      <circle cx="150" cy="190" r="12" fill="#e5484d"/>`, '#1d1f24', false);
  },
  selfie() {
    return this.frame(`<rect width="300" height="220" fill="#f1e6d6"/><rect x="0" y="0" width="300" height="80" fill="#d6c4a6"/>
      <circle cx="150" cy="110" r="52" fill="#e8c9a8"/><path d="M98 100q52 -70 104 0q-10 -40 -52 -45q-42 5 -52 45" fill="#555"/>
      <circle cx="132" cy="108" r="4" fill="#333"/><circle cx="168" cy="108" r="4" fill="#333"/><path d="M135 132q15 12 30 0" stroke="#a5523f" stroke-width="3" fill="none"/>
      <rect x="120" y="100" width="24" height="16" rx="4" fill="none" stroke="#333" stroke-width="2"/><rect x="156" y="100" width="24" height="16" rx="4" fill="none" stroke="#333" stroke-width="2"/>
      <path d="M95 200q55 -50 110 0" fill="#7b5f8c"/><text x="230" y="60" font-size="26">✌️</text>`);
  },
  note(pin, N) {
    return this.frame(`<rect width="300" height="220" fill="#dfe3e6"/><rect x="0" y="0" width="300" height="220" fill="#eef1f3"/>
      <g transform="rotate(-3 150 110)"><rect x="60" y="22" width="180" height="180" fill="#fff59d"/><circle cx="150" cy="28" r="7" fill="#e5484d"/>
      <text font-family="'Kaiti SC','STKaiti','KaiTi',cursive" fill="#334" font-size="15">
      <tspan x="74" y="60">1. 降压药 早一粒</tspan><tspan x="74" y="86">2. 周三 复查（别告诉${U.esc(N.slice(0, 4))}）</tspan>
      <tspan x="74" y="112">3. 微聊密码 = ${U.esc(N.slice(0, 4))}的生日</tspan><tspan x="94" y="132" font-size="12" fill="#667">（月+日，四个数）</tspan>
      <tspan x="74" y="160">4. 围巾 冬天前织完</tspan><tspan x="74" y="186" font-size="13" fill="#a33">别忘了！</tspan></text></g>`, '#eef1f3');
  },
  scarf() {
    let rows = '';
    for (let i = 0; i < 14; i++) rows += `<path d="M60 ${50 + i * 9}q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0" stroke="#8d9196" stroke-width="5" fill="none"/>`;
    return this.frame(`<rect width="300" height="220" fill="#c9b49a"/>${rows}<path d="M60 175h160" stroke="#8d9196" stroke-width="6"/>
      <path d="M200 175l40 30M215 172l35 35" stroke="#c9a46a" stroke-width="4"/><circle cx="250" cy="70" r="26" fill="#8d9196"/><path d="M230 60q20 20 40 0" stroke="#7a7e83" fill="none" stroke-width="3"/>`);
  },
  window() {
    return this.frame(`<rect width="300" height="220" fill="#e8ecef"/><rect x="50" y="20" width="200" height="150" fill="#9fc6e8"/><circle cx="200" cy="60" r="20" fill="#fff4c2"/>
      <path d="M50 140q50 -30 100 -10t100 -15v55h-200z" fill="#86a77a"/><path d="M150 20v150M50 95h200" stroke="#fff" stroke-width="6"/><rect x="50" y="20" width="200" height="150" fill="none" stroke="#fff" stroke-width="8"/>
      <rect y="175" width="300" height="45" fill="#d9dde1"/><rect x="20" y="180" width="70" height="40" fill="#f6f6f6"/><path d="M245 110v70" stroke="#aaa" stroke-width="2"/><rect x="235" y="90" width="20" height="26" rx="3" fill="#e9f2f8" stroke="#aaa"/>`, '#e8ecef');
  },
  photo(p, W) {
    const image = `<img class="album-photo" src="assets/photos/${U.esc(p.id)}.png" alt="${U.esc(p.cap || '家庭照片')}" loading="lazy">`;
    if (p.art !== 'note') return image;
    return `<div class="photo-note">${image}<div class="photo-note-writing">
      <p>1. 降压药 早一粒</p><p>2. 周三 复查<br>（别告诉${U.esc(W.N.slice(0, 4))}）</p>
      <p>3. 微聊密码 =<br>${U.esc(W.N.slice(0, 4))}的生日<br><small>（月+日，四个数）</small></p>
      <p>4. 围巾 冬天前织完</p><strong>别忘了！</strong></div></div>`;
  },

  map(W, seen) {
    const P = W.places, home = P[0], st = P.find(p => p.id === 'station');
    const pins = P.map(p => `<g class="pin" data-place="${p.id}" transform="translate(${p.x},${p.y})"><circle r="20" fill="#fff" stroke="${p.id === 'home' ? '#e5484d' : '#1677ff'}" stroke-width="3"/><text y="7" font-size="20" text-anchor="middle">${p.icon}</text><text y="38" font-size="13" text-anchor="middle" fill="#333" class="pin-label">${U.esc(p.name)}</text></g>`).join('');
    return `<svg viewBox="0 0 700 480" class="map-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="480" fill="#f2efe9"/>
      <path d="M-10 300q200 -60 360 10t360 -40" stroke="#a9d3f5" stroke-width="28" fill="none"/>
      <rect x="360" y="270" width="120" height="70" rx="12" fill="#cfe8c4"/><rect x="40" y="60" width="100" height="80" rx="10" fill="#cfe8c4"/>
      <g stroke="#fff" stroke-width="12" fill="none"><path d="M0 200h700M0 380h700M150 0v480M380 0v480M560 0v480M0 80l700 120"/></g>
      <g stroke="#fbe3a3" stroke-width="8" fill="none"><path d="M0 200h700M380 0v480"/></g>
      <path d="M${home.x} ${home.y}C${home.x + 80} ${home.y - 120} ${st.x - 120} ${st.y + 80} ${st.x} ${st.y}" stroke="#e5484d" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" fill="none" class="map-trail"/>
      <path d="M${st.x + 26} ${st.y - 10}L680 30" stroke="#999" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
      <g transform="translate(600,26)"><rect x="-56" y="-14" width="110" height="26" rx="13" fill="#fff" stroke="#bbb"/><text x="0" y="4" font-size="12" text-anchor="middle" fill="#888">→ ${U.esc(W.C)} · 0 次</text></g>
      ${pins}</svg>`;
  },

  night(lit = true) {
    let w = ''; const r = U.rng(42);
    for (let b = 0; b < 5; b++) {
      const bx = 40 + b * 130, bh = 220 + r() * 120;
      w += `<rect x="${bx}" y="${480 - bh}" width="110" height="${bh}" fill="#0d1220"/>`;
      let row = 0;
      for (let y = 480 - bh + 20; y < 460; y += 26, row++) for (let x = bx + 12, col = 0; x < bx + 100; x += 22, col++) {
        const isMom = b === 2 && row === 5 && col === 2;
        w += `<rect x="${x}" y="${y}" width="12" height="14" fill="${isMom && lit ? '#ffcf6b' : (r() > 0.93 ? '#3a3f55' : '#161b2b')}" ${isMom ? 'class="mom-window" data-act="momwin"' : ''}/>`;
      }
    }
    return `<svg viewBox="0 0 720 480" class="night-svg" xmlns="http://www.w3.org/2000/svg"><rect width="720" height="480" fill="#070a14"/>${w}</svg>`;
  },
};
