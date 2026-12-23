// Video 2: a contactless bank card has no battery, the terminal powers it.
(() => {
const GO = '#F2C46B';
const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const inn = (t, a, l = 0.45) => eo(pr(t, a, a + l));

// gold contact chip, centred, size s; on = 0 (dead) to 1 (powered)
function chip(x, y, s, on = 0) {
  c.save(); c.translate(x, y);
  if (on > 0) { c.shadowColor = CY; c.shadowBlur = 70 * on; }
  const g = c.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2), k = 0.42 + 0.58 * on;
  const m = (a) => `rgb(${a.map((v) => Math.round(v * k)).join(',')})`;
  g.addColorStop(0, m([255, 232, 170])); g.addColorStop(0.5, m([242, 190, 95])); g.addColorStop(1, m([176, 116, 40]));
  c.fillStyle = g; rr(-s / 2, -s * 0.4, s, s * 0.8, s * 0.13); c.fill(); c.shadowBlur = 0;
  c.strokeStyle = 'rgba(40,24,5,.75)'; c.lineWidth = Math.max(1.5, s * 0.014);
  rr(-s * 0.17, -s * 0.2, s * 0.34, s * 0.4, s * 0.07); c.stroke();
  for (const q of [-1, 1]) {
    for (const v of [-0.13, 0.13]) { c.beginPath(); c.moveTo(q * s * 0.17, v * s); c.lineTo(q * s * 0.5, v * s); c.stroke(); }
    c.beginPath(); c.moveTo(0, q * s * 0.2); c.lineTo(0, q * s * 0.4); c.stroke();
  }
  c.restore();
}
// antenna: 5 turns of wire along the card edge. u = drawn part, e = current (0..1)
const turn = (i) => { rr(-292 + i * 13, -174 + i * 13, 584 - i * 26, 348 - i * 26, 34 - i * 3); };
function coil(t, u, e) {
  for (let i = 0; i < 5; i++) {
    const w = cl(u * 5 - i); if (!w) continue; const L = 2 * (584 + 348 - i * 52);
    c.save(); c.strokeStyle = e > 0.02 ? CY : GO; c.lineWidth = 4.5; c.shadowColor = c.strokeStyle; c.shadowBlur = 10 + 26 * e;
    c.globalAlpha = 0.85; c.setLineDash([L * w, L]); turn(i); c.stroke();
    if (e > 0.02) { c.globalAlpha = e; c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([1, 92]); c.lineDashOffset = -t * 330 - i * 21; turn(i); c.stroke(); }
    c.restore();
  }
}
// bank card, centred, 640 x 404. o: x = x-ray, u = antenna drawn, e = current, on = chip power
function bank(t, x, y, s, rot, o = {}) {
  const X_ = o.x || 0;
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 60; c.shadowOffsetY = 34;
  const g = c.createLinearGradient(-320, -202, 320, 202);
  g.addColorStop(0, '#6E4DFF'); g.addColorStop(0.55, '#2B3BC4'); g.addColorStop(1, '#0E8FB4');
  c.globalAlpha = 1 - 0.8 * X_; c.fillStyle = g; rr(-320, -202, 640, 404, 36); c.fill(); c.restore();
  c.save(); rr(-320, -202, 640, 404, 36); c.clip();
  c.globalAlpha = 0.16 * (1 - X_ * 0.6); c.fillStyle = '#fff'; const sh = ((t * 0.28) % 1.6) * 1100 - 750;
  c.beginPath(); c.moveTo(sh, -202); c.lineTo(sh + 130, -202); c.lineTo(sh - 60, 202); c.lineTo(sh - 190, 202); c.fill(); c.restore();
  c.strokeStyle = X_ > 0.3 ? 'rgba(61,245,255,.8)' : 'rgba(255,255,255,.35)'; c.lineWidth = 3; rr(-320, -202, 640, 404, 36); c.stroke();
  c.globalAlpha = 1 - 0.75 * X_; c.fillStyle = WH; c.textBaseline = 'middle'; c.textAlign = 'right';
  c.font = '34px Blk'; c.letterSpacing = '5px'; c.fillText('BRIWALD', 262, -140); c.letterSpacing = '4px';
  c.textAlign = 'left'; c.font = '40px Bld'; c.fillText('••••  ••••  ••••  4207', -262, 92);
  c.letterSpacing = '0px'; c.strokeStyle = WH; c.lineWidth = 6; c.lineCap = 'round';
  for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-140, -14, 14 + i * 13, -0.75, 0.75); c.stroke(); }
  c.globalAlpha = 1;
  if (o.u) coil(t, o.u, o.e || 0);
  chip(-212, -14, 104, o.on === undefined ? 0.85 : o.on);
  c.restore();
}
// payment terminal, centred, 440 x 640
function term(t, x, y, s, msg, ok, glow = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.save(); c.shadowColor = glow ? CY : 'rgba(0,0,0,.7)'; c.shadowBlur = 40 + 50 * glow;
  const g = c.createLinearGradient(0, -320, 0, 320); g.addColorStop(0, '#2A3160'); g.addColorStop(1, '#0C0F26');
  c.fillStyle = g; rr(-220, -320, 440, 640, 56); c.fill(); c.restore();
  c.strokeStyle = 'rgba(160,185,255,.5)'; c.lineWidth = 4; rr(-220, -320, 440, 640, 56); c.stroke();
  c.fillStyle = ok ? '#0B4F4A' : '#0A1536'; rr(-180, -275, 360, 210, 26); c.fill();
  c.strokeStyle = ok ? CY : 'rgba(160,185,255,.35)'; c.lineWidth = 3; c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = ok ? CY : WH; c.font = '58px Bld'; c.fillText(msg, 0, -168);
  for (let i = 0; i < 12; i++) { c.fillStyle = i === 9 ? '#8A2F45' : i === 11 ? '#1C7F72' : '#3A4378'; rr(-168 + (i % 3) * 118, -25 + Math.floor(i / 3) * 80, 100, 58, 15); c.fill(); }
  c.restore();
}
// field lines rising from (x, y)
function field(t, x, y, h, k, w = 330) {
  for (let i = 0; i < 8; i++) {
    const q = (t * 0.75 + i / 8) % 1; c.save(); c.globalAlpha = Math.sin(q * PI) * k; c.strokeStyle = i % 2 ? VI : CY; c.shadowColor = c.strokeStyle;
    c.shadowBlur = 24; c.lineWidth = 6; c.beginPath(); c.ellipse(x, y - q * h, w * (0.55 + 0.45 * q), w * 0.24 * (0.55 + 0.45 * q), 0, 0, 7); c.stroke(); c.restore();
  }
}
const CODE = 'A7F3 91C2 5E08 D46B';
const roll = (t, u) => [...CODE].map((k, i) => (k === ' ' ? k : u * CODE.length > i ? k : '0123456789ABCDEF'[Math.floor(t * 23 + i * 7.3 + i * i) % 16])).join('');

window.SCENES = [
  { sfx: (at) => [[0.55, 'ping'], [0.7, 'ping'], [at('pile', 1.4) - 0.05, 'alert'], [at('pile', 1.4), 'impact']],
    draw(t, at) {
      bg('#141B52', 0.5, 0.6); stars(t, 0.5);
      const k = eo(pr(t, 0, 0.55)), p = at('pile', 1.4) - 0.1, b = bk(pr(t, p, p + 0.4)), z = 1 + 0.05 * t;
      c.save(); c.translate(W / 2, 1180); c.scale(z, z); c.translate(-W / 2, -1180);
      term(t, 540, 1420, 1, t > 0.55 ? 'PAYÉ ✓' : '12,50', t > 0.55, pr(t, 0.5, 0.7));
      if (t > 0.5) { const q = pr(t, 0.5, 1.5); c.globalAlpha = 1 - q; c.strokeStyle = CY; c.lineWidth = 8; c.beginPath(); c.arc(540, 1080, 80 + q * 560, 0, 7); c.stroke(); c.globalAlpha = 1; }
      bank(t, lp(760, 540, k), lp(560, 910, k) + Math.sin(t * 2.4) * 9, 1.12, lp(0.5, -0.1, k) + Math.sin(t * 1.7) * 0.02);
      c.restore();
      if (t > p) { // crossed-out battery
        c.save(); c.translate(810, 1215); c.scale(b, b); c.rotate(0.08); c.fillStyle = '#0A0D22'; c.shadowColor = RD; c.shadowBlur = 50; c.beginPath(); c.arc(0, 0, 145, 0, 7); c.fill();
        c.strokeStyle = RD; c.lineWidth = 12; c.stroke(); c.shadowBlur = 0; c.strokeStyle = WH; c.lineWidth = 9; rr(-78, -38, 140, 76, 14); c.stroke(); c.fillStyle = WH; rr(66, -16, 14, 32, 5); c.fill();
        rr(-62, -22, 36, 44, 5); c.fill(); c.strokeStyle = RD; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(-98, 98); c.lineTo(98, -98); c.stroke(); c.restore();
      }
      text('Ta carte bancaire|n’a *PAS* de pile.', 380, 96, t + 0.35, 0, { h: RD });
    } },
  { sfx: (at) => [[at('mini-ordinateur', 1.4), 'riser'], [at('mini-ordinateur', 1.4), 'ping'], [at('éteint', 2.4), 'boom'], [at('éteint', 2.4), 'fall']],
    draw(t, at) {
      const m = at('mini-ordinateur', 1.4), e = at('éteint', 2.4), on = inn(t, m - 0.1) * (1 - eo(pr(t, e, e + 0.5)));
      bg(on > 0.4 ? '#13245C' : '#0C1030', 0.5, 0.58); const z = lp(0.75, 1, eo(pr(t, 0, 1.4))) + t * 0.012;
      c.save(); c.translate(540, 1090); c.scale(z, z);
      for (let s = 0; s < 4; s++) { c.save(); c.rotate(s * PI / 2);
        for (let i = -3; i <= 3; i++) { const x = i * 58, L = 300 + 60 * ((i * i + s) % 3); c.strokeStyle = on > 0.05 ? CY : '#2C3768'; c.globalAlpha = 0.35 + 0.65 * on; c.lineWidth = 5; c.shadowColor = CY; c.shadowBlur = 20 * on;
          c.beginPath(); c.moveTo(x, -190); c.lineTo(x, -L); c.lineTo(x + i * 26, -L - Math.abs(i) * 26 - 20); c.stroke();
          c.fillStyle = c.strokeStyle; c.beginPath(); c.arc(x + i * 26, -L - Math.abs(i) * 26 - 20, 8, 0, 7); c.fill();
          if (on > 0.05) { const q = (t * 1.3 + i * 0.21 + s * 0.13) % 1; c.fillStyle = '#fff'; c.globalAlpha = on; c.beginPath(); c.arc(x, lp(-L, -190, q), 7, 0, 7); c.fill(); } }
        c.restore(); }
      c.globalAlpha = 1; chip(0, 0, 500, on); c.restore();
      const a = inn(t, e + 0.15); if (a) { card(300, 1430, 480, 120, a); c.fillStyle = RD; c.shadowColor = RD; c.shadowBlur = 24 * (0.6 + 0.4 * Math.sin(t * 5)); c.beginPath(); c.arc(372, 1490, 15, 0, 7); c.fill(); c.shadowBlur = 0; c.fillStyle = WH; c.font = '46px Bld'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Hors tension', 416, 1492); c.restore(); }
      text('Elle cache pourtant un|*mini-ordinateur*', 370, 84, t, 0.15); text('éteint toute la journée', 570, 48, t, e - 0.1, { f: 'Txt', c: '#AFC0E8' });
    } },
  { sfx: (at) => [[0.3, 'whoosh'], [at('antenne', 1.6), 'ping'], ...[0, 1, 2, 3, 4].map((i) => [at('antenne', 1.6) + i * 0.24, 'blip'])],
    draw(t, at) {
      bg('#0E1A4C', 0.5, 0.58); stars(t, 0.4); const x = eio(pr(t, 0.3, 1.3)), a = at('antenne', 1.6) - 0.15, u = pr(t, a, a + 1.4), z = lp(1.2, 1.36, eo(pr(t, 0, 4)));
      bank(t, 540, 1050, z, -0.13 + Math.sin(t * 0.9) * 0.035, { x, u, on: 0.35 });
      if (t < 1.5) { const y = lp(740, 1370, x); const g = c.createLinearGradient(0, y - 130, 0, y); g.addColorStop(0, 'rgba(61,245,255,0)'); g.addColorStop(1, 'rgba(61,245,255,.45)'); c.globalAlpha = 1 - pr(t, 1.2, 1.5); c.fillStyle = g; c.fillRect(0, y - 130, W, 130); c.fillStyle = CY; c.fillRect(0, y, W, 5); c.globalAlpha = 1; }
      const f = at('fil', 2.8) - 0.15, k = inn(t, f); if (k) { card(250, 1420, 580, 120, k); c.fillStyle = GO; c.font = '46px Bld'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('un simple fil en boucle', 540, 1482); c.restore(); }
      text('Dans le plastique,|une *antenne* *cachée*', 370, 86, t, 0.15);
    } },
  { sfx: (at) => [...[0, 1, 2, 3].map((i) => [0.5 + i * 0.4, 'blip']), [at('courant', 3.4), 'riser'], [at('courant', 3.4), 'impact'], [at('courant', 3.4), 'shimmer']],
    draw(t, at) {
      const e = at('courant', 3.4) - 0.1, on = eo(pr(t, e, e + 0.5)); bg('#101C58', 0.5, 0.62); stars(t, 0.4);
      const y = 890 + Math.sin(t * 1.6) * 10;
      term(t, 540, 1620, 1, '12,50', false, 0.7); field(t, 540, 1330, 520, 0.95 * inn(t, 0.2, 0.7));
      c.save(); c.translate(540, y); c.scale(1.35, 0.62); c.rotate(Math.sin(t * 0.7) * 0.04);
      c.fillStyle = `rgba(61,120,255,${0.10 + 0.14 * on})`; c.strokeStyle = 'rgba(61,245,255,.75)'; c.lineWidth = 3; rr(-320, -202, 640, 404, 36); c.fill(); c.stroke();
      coil(t, 1, on); chip(-205, 0, 104, 0.3 + 0.7 * on); c.restore();
      const k = inn(t, at('magnétique', 1.4)); if (k) { card(215, 1130, 650, 130, k); c.fillStyle = WH; c.font = '44px Bld'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(on > 0.5 ? 'La puce reçoit du courant' : '13,56 MHz', 540, 1197); c.restore(); }
      text('Le terminal émet un champ,|la boucle en fait du *courant*', 370, 80, t, 0.15);
    } },
  { quiet: true, sfx: (at) => [[0.4, 'ping'], ...[...Array(12)].map((_, i) => [at('calcule', 1.2) + i * 0.09, 'blip']), [at('unique', 2.2), 'impact'], [at('unique', 2.2), 'ping']],
    draw(t, at) {
      bg('#17308A', 0.5, 0.5); stars(t, 0.6); const on = inn(t, 0.15, 0.6), k0 = at('calcule', 1.2) - 0.1, n = at('unique', 2.2), k = inn(t, k0), u = pr(t, k0, n + 0.1);
      c.save(); c.translate(540, 880); for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; c.globalAlpha = (1 - q) * 0.6 * on; c.strokeStyle = CY; c.lineWidth = 6; rr(-190 - q * 220, -155 - q * 220, 380 + q * 440, 310 + q * 440, 50 + q * 60); c.stroke(); } c.globalAlpha = 1; c.restore();
      chip(540, 880, 360 * (1 + 0.02 * Math.sin(t * 6)), 0.3 + 0.7 * on);
      if (k) { card(90, 1170, 900, 250, k); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '34px Txt'; c.fillStyle = '#AFC0E8'; c.fillText('Code de cet achat', 540, 1226); c.font = '76px Bld'; const done = u >= 1; c.fillStyle = done ? CY : WH; if (done) { c.shadowColor = CY; c.shadowBlur = 30; } 
        [...roll(t, u)].forEach((q, i) => c.fillText(q, 540 + (i - 9) * 44, 1330)); c.restore(); }
      const o = inn(t, n + 0.25); if (o) { c.save(); c.globalAlpha = o; c.font = '42px Txt'; c.fillStyle = WH; c.textAlign = 'center'; c.fillText('Il ne servira pas une deuxième fois.', 540, 1500 + (1 - o) * 30); c.restore(); }
      text('La puce s’allume et calcule|un code *unique*', 370, 82, t, 0.15);
    } },
  { sfx: (at) => [[0.5, 'whoosh'], [at("s'éteint", 1.6), 'fall'], [at("s'éteint", 1.6) + 0.1, 'boom']],
    draw(t, at) {
      const off = at("s'éteint", 1.6), on = 1 - eo(pr(t, off - 0.05, off + 0.45)), u = eio(pr(t, 0.2, off + 0.5)); bg(on > 0.5 ? '#13245C' : '#0B0E28', 0.5, 0.6); stars(t, 0.4);
      term(t, 540, 1500, 1, 'MERCI', true, 0.5 * on); field(t, 540, 1240, 420, 0.8 * on);
      bank(t, lp(540, 600, u), lp(1060, 850, u) + Math.sin(t * 2) * 6, 1.05, lp(-0.04, -0.22, u), { x: 0.85, u: 1, e: on, on: 0.25 + 0.75 * on });
      text('Tu retires la carte ?|Elle *s’éteint.*', 380, 92, t, 0.1);
    } },
  { draw: outro },
];
})();
