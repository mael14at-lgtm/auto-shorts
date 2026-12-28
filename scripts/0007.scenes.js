// Video 7: the last digit of a barcode checks all the others. The code drawn here is real (EAN-13, in-store prefix 20).
(() => {
const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const inn = (t, a, l = 0.45) => eo(pr(t, a, a + l)), out = (t, a, l = 0.3) => 1 - pr(t, a, a + l);
const rnd = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const INK = '#0A0E2C', PAPER = '#F4F8FF', GR2 = '#4DFFA0';
const pill = (s, x, y, u, col = WH, sz = 42) => {
  if (!u) return; c.save(); c.font = `${sz}px Bld`; const w = c.measureText(s).width + 76; c.restore();
  card(x - w / 2, y - 56, w, 112, u); c.fillStyle = col; c.font = `${sz}px Bld`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + 3); c.restore();
};
const CODE = '2012345678903', WT = (i) => (i % 2 ? 3 : 1);
// ---- EAN-13 bars: 95 modules
const Lc = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'], inv = (s) => [...s].map((b) => (b === '1' ? '0' : '1')).join(''), Rc = Lc.map(inv), Gc = Rc.map((s) => [...s].reverse().join(''));
const PAR = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
const bits = (s) => '101' + [...PAR[+s[0]]].map((p, i) => (p === 'L' ? Lc : Gc)[+s[i + 1]]).join('') + '01010' + [...s.slice(7)].map((q) => Rc[+q]).join('') + '101';
const BITS = bits(CODE), dx = (i) => (i === 0 ? -56.5 : i < 7 ? -44.5 + 3.5 + (i - 1) * 7 : 2.5 + 3.5 + (i - 7) * 7); // digit centre, in modules
// printed label centred on (0,0), m = module width. hot = glow of the last digit
function label13(m, hot = 0) {
  c.save(); c.shadowColor = 'rgba(61,150,255,.55)'; c.shadowBlur = 70; c.fillStyle = PAPER; rr(-64 * m, -40 * m, 128 * m, 80 * m, 4 * m); c.fill(); c.shadowBlur = 0; c.fillStyle = INK;
  for (let i = 0; i < 95; i++) if (BITS[i] === '1') { const g = i < 3 || i > 91 || (i > 44 && i < 50); c.fillRect((i - 47.5) * m, -33 * m, m + 0.4, (g ? 60 : 54) * m); }
  c.font = `${9.4 * m}px Blk`; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 0; i < 13; i++) { const last = i === 12; if (last && hot) { c.save(); c.globalAlpha = hot; c.fillStyle = VI; c.shadowColor = VI; c.shadowBlur = 40; rr((dx(i) - 4.1) * m, 23.3 * m, 8.2 * m, 11.6 * m, 2 * m); c.fill(); c.restore(); } c.fillStyle = last && hot > 0.5 ? WH : INK; c.fillText(CODE[i], dx(i) * m, 29.6 * m); } c.restore();
}
// one digit tile
function tile(d, x, y, s, { col = PAPER, ink = INK, glow = 0, gc = CY, a = 1, sx = 1 } = {}) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s * Math.max(0.04, sx), s); c.shadowColor = gc; c.shadowBlur = 16 + 60 * glow; c.fillStyle = col; rr(-50, -62, 100, 124, 22); c.fill(); c.shadowBlur = 0; c.fillStyle = ink; c.font = '88px Blk'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(d, 0, 5); c.restore(); }
const big = (s, x, y, sz, col, a = 1, k = 1) => { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(k, k); c.font = `${sz}px Blk`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 34; c.fillText(s, 0, 0); c.restore(); };
const pos = (i) => (i < 6 ? [165 + i * 150, 830] : [165 + (i - 6) * 150, 1150]); // two rows of six
const laser = (h, w, u, col = RD) => { if (u <= 0 || u >= 1) return; const y = lp(-h, h, u); c.save(); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 40; c.fillRect(-w, y - 5, 2 * w, 10); const g = c.createLinearGradient(0, y - 120, 0, y); g.addColorStop(0, col + '00'); g.addColorStop(1, col + '55'); c.shadowBlur = 0; c.fillStyle = g; c.fillRect(-w, y - 120, 2 * w, 120); c.restore(); };

window.SCENES = [
  { sfx: [[0.3, 'whoosh'], [0.85, 'ping'], [1.2, 'riser'], [1.3, 'impact'], [1.4, 'shimmer']],
    draw(t) {
      const u = eio(pr(t, 0.9, 2.1)), z = lp(1, 1.75, u) + t * 0.015, h = inn(t, 1.2), m = 7; bg('#1B2A8A', 0.5, 0.56); stars(t, 0.5);
      c.save(); c.translate(540, 1070); c.rotate(lp(-0.09, -0.02, eo(pr(t, 0, 0.9))) + Math.sin(t * 1.3) * 0.01); c.scale(z, z); c.translate(-lp(0, 250, u), -lp(0, 95, u)); label13(m, h); laser(40 * m, 64 * m, pr(t, 0.15, 0.85));
      if (h) for (let i = 0; i < 12; i++) { const k = inn(t, 1.35 + (11 - i) * 0.05); if (!k) continue; const x0 = dx(12) * m, x1 = dx(i) * m, y = 22.5 * m; c.save(); c.globalAlpha = k * (0.55 + 0.35 * Math.sin(t * 5 - i)); c.strokeStyle = VI; c.shadowColor = VI; c.shadowBlur = 20; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y - 60 - (12 - i) * 16, x1, y); c.stroke(); c.restore(); } c.restore();
      const g = c.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, '#04050A'); g.addColorStop(0.72, '#04050A'); g.addColorStop(1, 'rgba(4,5,10,0)'); c.fillStyle = g; c.fillRect(-60, -60, W + 120, 780);
      text('Ce *dernier* *chiffre*|surveille tous les autres', 380, 94, t + 0.35, 0);
    } },
  { sfx: [[0.2, 'whoosh'], ...[...Array(12)].map((_, i) => [1 + i * 0.2, i % 2 ? 'tock' : 'tick']), [3.5, 'impact']],
    draw(t) {
      bg('#13246A', 0.5, 0.55); stars(t, 0.5); let sum = 0; c.save(); c.translate(540, 1000); const z = 1 + t * 0.006; c.scale(z, z); c.translate(-540, -1000);
      for (let i = 0; i < 12; i++) { const [x, y0] = pos(i), a = inn(t, 0.1 + i * 0.05), t0 = 1 + i * 0.2, w = inn(t, t0, 0.3), three = WT(i) === 3, p = t > t0 ? Math.exp(-(t - t0) * 5) : 0, y = y0 + Math.sin(t * 2 + i) * 5 + (1 - a) * 200, col = three ? '#C3AEFF' : CY; if (t > t0 + 0.05) sum += +CODE[i] * WT(i);
        tile(CODE[i], x, y, 1 + 0.16 * p, { a, glow: p, gc: col }); if (w) { c.save(); c.globalAlpha = w; c.font = '50px Blk'; c.textAlign = 'center'; c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 22; c.fillText('×' + WT(i), x, y + 122); c.restore(); } } c.restore();
      const k = inn(t, 0.9), p = t > 3.45 ? Math.exp(-(t - 3.45) * 4) : 0; if (k) { card(270, 1345, 540, 200, k); c.restore(); big('total ' + sum, 540, 1448, 112, t > 3.4 ? CY : WH, k, 1 + 0.12 * p); }
      text('Multiplie par *1,* puis *3…*|et additionne', 370, 94, t, 0.15);
    } },
  { sfx: [[0.3, 'whoosh'], [1.2, 'riser'], [1.3, 'impact'], [1.7, 'blip'], [2, 'blip'], [2.3, 'blip'], [2.5, 'shimmer'], [2.55, 'ping']],
    draw(t) {
      const n = Math.min(3, Math.max(0, Math.floor((t - 1.6) / 0.3) + 1)), v = 87 + n, done = inn(t, 2.35); bg(done > 0.5 ? '#0F4A5E' : '#1A1650', 0.5, 0.55); stars(t, 0.6);
      // vertical scale from 80 to 90
      c.save(); c.translate(0, 0); const yv = (q) => 1490 - ((q - 80) / 10) * 800, lv = 87 + 3 * eio(pr(t, 1.6, 2.4)), k = inn(t, 0.2); c.globalAlpha = k; c.fillStyle = 'rgba(244,248,255,.1)'; rr(170, 690, 190, 800, 40); c.fill(); c.save(); rr(170, 690, 190, 800, 40); c.clip(); let g = c.createLinearGradient(0, 690, 0, 1490); g.addColorStop(0, CY); g.addColorStop(1, VI); c.fillStyle = g; const yy = lp(1490, yv(lv), eo(pr(t, 0.2, 1))); c.beginPath(); c.moveTo(170, 1500); for (let x = 170; x <= 360; x += 10) c.lineTo(x, yy + Math.sin(x * 0.045 + t * 4) * 9 * (1 - done)); c.lineTo(360, 1500); c.fill(); c.restore();
      c.font = '40px Bld'; c.textBaseline = 'middle'; for (let q = 80; q <= 90; q++) { const e = q === 90; c.fillStyle = e ? CY : 'rgba(244,248,255,.6)'; c.fillRect(372, yv(q) - 2, e ? 44 : 22, e ? 6 : 3); if (q % 5 === 0) c.fillText(q, 430, yv(q) + 2); } c.restore();
      if (done) { c.save(); c.globalAlpha = done; c.strokeStyle = CY; c.shadowColor = CY; c.shadowBlur = 40; c.lineWidth = 9; rr(162, 682, 206, 816, 48); c.stroke(); c.restore(); }
      const a = inn(t, 1.15), p = done ? Math.exp(-(t - 2.35) * 4) : 0; big(v, 740, 880, 230, done > 0.5 ? CY : WH, k, 1 + 0.15 * p); if (a) { big('+', 600, 1230, 130, WH, a); tile('3', 770, 1230 + Math.sin(t * 2.4) * 8 - (1 - a) * 260, 1.9, { col: VI, ink: WH, gc: VI, glow: 0.6 + 0.4 * p, a }); }
      if (done) for (let i = 0; i < 30; i++) { const q = pr(t, 2.35, 3.6), an = i * 2.4, r = eo(q) * (160 + 260 * rnd(i)); c.save(); c.globalAlpha = 1 - q; c.fillStyle = i % 2 ? CY : '#C3AEFF'; c.beginPath(); c.arc(740 + Math.cos(an) * r, 880 + Math.sin(an) * r, 8, 0, 7); c.fill(); c.restore(); }
      pill('le compte est rond', 740, 1470, inn(t, 2.6), CY, 42); text('Le dernier *complète*|jusqu’à la dizaine', 370, 94, t, 0.15);
    } },
  { sfx: [[0.8, 'whoosh'], [1, 'alert'], [1.9, 'impact'], [2.6, 'boom'], [2.65, 'alert']],
    draw(t) {
      const f = pr(t, 0.8, 1.2), bad = f > 0.5, no = t > 2.6, q = no ? t - 2.6 : -1, sh = q > 0 ? Math.exp(-q * 6) * 24 : 0; bg(no ? '#4A1030' : bad ? '#2F1240' : '#13246A', 0.5, 0.55); stars(t, 0.4); c.save(); c.translate(Math.sin(t * 90) * sh, Math.cos(t * 80) * sh); c.translate(540, 1000); const z = 1 + t * 0.006; c.scale(z, z); c.translate(-540, -1000);
      for (let i = 0; i < 13; i++) { const last = i === 12, r = i < 7 ? 0 : 1, x = r ? 540 + (i - 9.5) * 134 : 540 + (i - 3) * 134, y = (r ? 1010 : 800) + Math.sin(t * 2 + i) * 5, a = inn(t, 0.02 * i), h = i === 7; if (h) { const e = bad ? inn(t, 1, 0.3) : 0; tile(bad ? '8' : '6', x, y, 1.02 + 0.2 * e + 0.03 * Math.sin(t * 8) * e, { a, sx: Math.abs(Math.cos(f * PI)), col: bad ? RD : PAPER, ink: bad ? WH : INK, gc: RD, glow: e }); } else tile(CODE[i], x, y, 0.95, { a: a * (bad && !last ? 0.55 : 1), col: last ? VI : PAPER, ink: last ? WH : INK, gc: last ? VI : CY }); }
      const k = inn(t, 1.5), v = Math.round(lp(90, 96, eo(pr(t, 1.5, 2)))); if (k) big('total ' + v, 540, 1235, 130, bad ? '#FFB3C0' : WH, k, 1 + 0.1 * (t > 1.9 ? Math.exp(-(t - 1.9) * 5) : 0));
      if (no) { const s = lp(2.4, 1, eo(pr(q, 0, 0.22))) * (1 + 0.03 * Math.sin(q * 5)); c.save(); c.translate(540, 1440); c.rotate(-0.07); c.scale(s, s); c.globalAlpha = pr(q, 0, 0.1); c.strokeStyle = RD; c.lineWidth = 12; c.shadowColor = RD; c.shadowBlur = 40; c.fillStyle = 'rgba(40,6,22,.88)'; rr(-290, -82, 580, 164, 28); c.fill(); c.stroke(); c.font = '110px Blk'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = RD; c.fillText('REFUSÉ', 0, 6); c.restore(); } c.restore();
      text('Un chiffre *mal* *lu* ?', 380, 96, t, 0.15, { h: RD }); text('Le compte n’est plus rond', 495, 80, t, 1.6);
    } },
  { sfx: [[0.3, 'whoosh'], ...[...Array(13)].map((_, i) => [0.6 + i * 0.13, 'blip']), [2.4, 'impact'], [2.45, 'shimmer']],
    draw(t) {
      bg('#1A1650', 0.5, 0.55); stars(t, 0.5); let n = 0; const s = 66, x0 = 540 - 6 * s, y0 = 830; c.save(); c.translate(540, 1060); const z = lp(1.1, 1, eo(pr(t, 0, 1.4))) + t * 0.006; c.scale(z, z); c.rotate(Math.sin(t * 0.8) * 0.01); c.translate(-540, -1060); c.textAlign = 'center'; c.textBaseline = 'middle';
      for (let i = 0; i < 13; i++) { const last = i === 12; c.font = '50px Blk'; c.fillStyle = last ? '#C3AEFF' : WH; c.globalAlpha = inn(t, i * 0.03); c.fillText(CODE[i], x0 + i * s, y0 - 74); c.globalAlpha = 1; let j = 0; for (let k = 0; k < 10; k++) { if (String(k) === CODE[i]) continue; const t0 = 0.6 + i * 0.13 + j * 0.025, u = pr(t, t0, t0 + 0.25), w = 0.5 + 0.5 * Math.sin(t * 3 - i * 0.5 - j * 0.6), x = x0 + i * s, y = y0 + j * 62; if (u >= 1) n++; j++; c.save(); c.translate(x, y); const e = u ? bk(u) : 0.8; c.scale(e, e); c.globalAlpha = u ? 0.6 + 0.4 * w : 0.25; c.fillStyle = u ? RD : '#3A4796'; if (u) { c.shadowColor = RD; c.shadowBlur = 14 * w; } rr(-27, -25, 54, 50, 13); c.fill(); c.shadowBlur = 0; c.globalAlpha = 1; c.font = '32px Bld'; c.fillStyle = u ? WH : '#8FA0E8'; c.fillText(k, 0, 2); c.restore(); } } c.restore();
      const p = t > 2.45 ? Math.exp(-(t - 2.45) * 4) : 0, k = inn(t, 0.5); if (k) { card(190, 1400, 700, 160, k); c.restore(); big(n + ' / 117 erreurs repérées', 540, 1482, 47, n === 117 ? CY : WH, k, 1 + 0.1 * p); }
      text('*Un* *seul* chiffre faux ?|Toujours repéré', 370, 94, t, 0.15, { h: RD });
    } },
  { sfx: [[0.4, 'alert'], ...[...Array(13)].map((_, i) => [1.2 + i * 0.15, 'blip']), [3.4, 'ping'], [3.45, 'impact'], [3.5, 'shimmer']],
    draw(t) {
      const n = Math.max(0, Math.min(13, Math.floor((t - 1.2) / 0.15) + 1)), ok = t > 3.4, q = ok ? t - 3.4 : 0; bg(ok ? '#0F4A4E' : '#26123F', 0.5, 0.55); stars(t, 0.4); c.save(); c.translate(540, 1080); const z = lp(1.12, 1, eo(pr(t, 0, 1.2))) + t * 0.006; c.scale(z, z); c.rotate(-0.02 + Math.sin(t) * 0.008); c.translate(-540, -1080);
      let g = c.createLinearGradient(200, 640, 880, 1540); g.addColorStop(0, '#5E6CC0'); g.addColorStop(1, '#1E2460'); c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 60; c.fillStyle = g; rr(170, 650, 740, 860, 56); c.fill(); c.restore(); c.fillStyle = '#060A20'; rr(210, 690, 660, 150, 26); c.fill();
      c.font = '66px Blk'; c.textBaseline = 'middle'; c.textAlign = 'center'; if (t < 1.1) { c.fillStyle = RD; c.shadowColor = RD; c.shadowBlur = 24; c.globalAlpha = 0.55 + 0.45 * Math.sin(t * 14); c.fillText('illisible', 540, 768); c.globalAlpha = 1; } else for (let i = 0; i < n; i++) { const l = i === 12; c.fillStyle = l ? '#C3AEFF' : ok ? CY : WH; c.shadowColor = c.fillStyle; c.shadowBlur = l ? 34 : 10; c.fillText(CODE[i], 540 + (i - 6) * 49, 768); } c.shadowBlur = 0;
      const K = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '', '0', '']; K.forEach((d, i) => { const x = 330 + (i % 3) * 210, y = 940 + Math.floor(i / 3) * 145; if (!d) return; let p = 0; for (let j = 0; j < 13; j++) if (CODE[j] === d) { const e = t - 1.2 - j * 0.15; if (e >= 0) p = Math.max(p, Math.exp(-e * 9)); } c.save(); c.translate(x, y + p * 8); c.scale(1 - 0.08 * p, 1 - 0.08 * p); c.fillStyle = p > 0.15 ? CY : '#E3E9FF'; c.shadowColor = CY; c.shadowBlur = 70 * p; rr(-88, -58, 176, 116, 26); c.fill(); c.shadowBlur = 0; c.fillStyle = INK; c.font = '66px Blk'; c.fillText(d, 0, 4); c.restore(); });
      if (ok) { for (let i = 0; i < 3; i++) { const u = pr(q, i * 0.14, i * 0.14 + 0.9); c.save(); c.globalAlpha = 1 - u; c.strokeStyle = GR2; c.lineWidth = 10; rr(170 - u * 130, 650 - u * 130, 740 + u * 260, 860 + u * 260, 56 + u * 90); c.stroke(); c.restore(); } const s = bk(pr(q, 0, 0.35)); c.save(); c.translate(770, 1375); c.scale(s, s); c.fillStyle = GR2; c.shadowColor = GR2; c.shadowBlur = 50; rr(-108, -58, 216, 116, 56); c.fill(); c.shadowBlur = 0; c.fillStyle = INK; c.font = '72px Blk'; c.fillText('BIP', 0, 5); c.restore(); } c.restore();
      text('Ça ne bipe pas ?|On tape les *13* à la main', 370, 92, t, 0.15, { a: out(t, 3.15, 0.2) }); if (t > 3.3) text('Et le dernier|*veille* encore', 370, 98, t, 3.4);
    } },
  { draw: outro },
];
})();
