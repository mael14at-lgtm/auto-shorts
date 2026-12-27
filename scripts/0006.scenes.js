// Video 6: the grid in a microwave oven door lets light out but keeps the waves in.
(() => {
const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const inn = (t, a, l = 0.45) => eo(pr(t, a, a + l)), out = (t, a, l = 0.3) => 1 - pr(t, a, a + l);
const rnd = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const tri = (v) => { const q = ((v % 2) + 2) % 2; return q < 1 ? q : 2 - q; };
const GO = '#FFC94D';
const pill = (s, x, y, u, col = WH, sz = 42) => {
  if (!u) return; c.save(); c.font = `${sz}px Bld`; const w = c.measureText(s).width + 76; c.restore();
  card(x - w / 2, y - 56, w, 112, u); c.fillStyle = col; c.font = `${sz}px Bld`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + 3); c.restore();
};
// perforated metal sheet, one tile
const tile = (col, r) => { const k = mk(96, 96), g = k.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, 96, 96); g.globalCompositeOperation = 'destination-out'; for (const [x, y] of [[24, 24], [72, 72], [72, 24], [24, 72]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } return k; };
const DARK = tile('#11163A', 20), STEEL = tile('#7485DC', 15);
const grid = (x, y, w, h, k, a = 1, m = DARK) => { c.save(); c.globalAlpha *= a; c.translate(x, y); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.scale(k, k); c.fillStyle = c.createPattern(m, 'repeat'); c.fillRect(0, 0, w / k, h / k); c.restore(); };
// a wave packet bouncing in a box: wavy trail behind a moving head
function bouncer(t, x0, y0, x1, y1, i, a = 1, col = RD, amp = 13, w = 7) {
  const P = (q) => [lp(x0, x1, tri(rnd(i) * 2 + q * (0.75 + rnd(i, 2) * 0.35))), lp(y0, y1, tri(rnd(i, 3) * 2 + q * (0.95 + rnd(i, 4) * 0.5)))];
  c.save(); c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 22; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; let last;
  for (let j = 0; j <= 44; j++) { const q = t - j * 0.011, [x, y] = P(q), [xb, yb] = P(q - 0.004), l = Math.hypot(x - xb, y - yb) || 1, o = Math.sin(q * 62) * amp, X0 = x - ((y - yb) / l) * o, Y0 = y + ((x - xb) / l) * o; if (last) { c.globalAlpha = a * (1 - j / 45); c.beginPath(); c.moveTo(...last); c.lineTo(X0, Y0); c.stroke(); } last = [X0, Y0]; } c.restore();
}
function dish(t, x, y, s, hot = 0.5) { // bowl of pasta on the turning plate
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(190,215,255,.28)'; c.strokeStyle = 'rgba(230,240,255,.6)'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 64, 200, 26, 0, 0, 7); c.fill(); c.stroke();
  for (let i = 0; i < 6; i++) { const a = t * 1.1 + i * PI / 3; c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(Math.cos(a) * 178, 64 + Math.sin(a) * 21, 4, 0, 7); c.fill(); }
  c.fillStyle = '#FFB13D'; c.beginPath(); c.ellipse(0, -18, 122, 46, 0, PI, 0); c.fill(); c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 13; i++) { const q = Math.sin(t * 1.1 + i) * 5; c.strokeStyle = i % 2 ? '#FFE09A' : '#F59A2A'; c.beginPath(); c.moveTo(-104 + i * 16, -16); c.quadraticCurveTo(-90 + i * 14 + q, -64 - (i % 3) * 9, -76 + i * 14, -20); c.stroke(); }
  c.fillStyle = '#FF5A4D'; c.beginPath(); c.arc(-18, -52, 17, 0, 7); c.arc(24, -47, 15, 0, 7); c.fill();
  const g = c.createLinearGradient(-130, 0, 130, 0); g.addColorStop(0, '#F4F8FF'); g.addColorStop(0.6, '#A9B8F2'); g.addColorStop(1, '#6272C8'); c.fillStyle = g; c.beginPath(); c.moveTo(-132, -20); c.quadraticCurveTo(-118, 62, -48, 62); c.lineTo(48, 62); c.quadraticCurveTo(118, 62, 132, -20); c.fill();
  for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; c.globalAlpha = Math.sin(q * PI) * 0.6 * hot; c.strokeStyle = '#fff'; c.lineWidth = 8; c.beginPath(); c.moveTo(-50 + i * 50, -70 - q * 60); c.bezierCurveTo(-75 + i * 50, -95 - q * 60, -25 + i * 50, -120 - q * 60, -50 + i * 50, -145 - q * 60); c.stroke(); } c.restore();
}
// oven seen from the front, centred, 900 x 560. o: door opening 0..1, wv: waves 0..1, tm: timer text, gr: grid strength
function oven(t, { o = 0, wv = 1, tm = '0:30', gr = 1, lit = 1 } = {}) {
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 70; c.shadowOffsetY = 30; let g = c.createLinearGradient(-450, -280, 450, 280); g.addColorStop(0, '#8D9CEB'); g.addColorStop(0.4, '#4C58AE'); g.addColorStop(1, '#262C6C'); c.fillStyle = g; rr(-450, -280, 900, 560, 46); c.fill(); c.restore();
  c.fillStyle = '#171C48'; for (const x of [-370, 290]) { rr(x, 280, 80, 22, 8); c.fill(); }
  c.save(); rr(-410, -235, 610, 470, 26); c.clip(); g = c.createRadialGradient(-105, -120, 20, -105, 0, 420); g.addColorStop(0, lit > 0.5 ? '#FFD98A' : '#5A4A6A'); g.addColorStop(0.45, lit > 0.5 ? '#B8742E' : '#2A2450'); g.addColorStop(1, '#2A1430'); c.fillStyle = g; c.fillRect(-410, -235, 610, 470); c.strokeStyle = 'rgba(255,235,200,.25)'; c.lineWidth = 4; c.strokeRect(-340, -180, 470, 330); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.moveTo(-105 + a * 235, -15 + b * 165); c.lineTo(-105 + a * 305, b * 235); c.stroke(); }
  dish(t, -105, 95, 1.05, 0.9); if (wv) for (let i = 0; i < 5; i++) bouncer(t, -385, -210, 175, 205, i + 1, wv, '#FF2F55', 15, 12); c.restore();
  // door
  c.save(); c.translate(-425, 0); c.transform(lp(1, -0.3, o), 0.16 * Math.sin(o * PI * 0.62), 0, 1, 0, 0); if (gr && o < 0.5) grid(15, -235, 610, 470, 0.24, gr); c.strokeStyle = '#1B2158'; c.lineWidth = 34; rr(10, -240, 620, 480, 34); c.stroke(); c.strokeStyle = 'rgba(190,205,255,.55)'; c.lineWidth = 4; rr(-8, -258, 656, 516, 48); c.stroke();
  if (o < 0.5) { c.save(); rr(15, -235, 610, 470, 20); c.clip(); c.fillStyle = 'rgba(255,255,255,.08)'; c.rotate(0.45); c.fillRect(60, -500, 110, 1000); c.fillRect(200, -500, 34, 1000); c.restore(); } else { c.fillStyle = 'rgba(17,22,58,.82)'; rr(15, -235, 610, 470, 20); c.fill(); }
  g = c.createLinearGradient(600, 0, 640, 0); g.addColorStop(0, '#F4F8FF'); g.addColorStop(1, '#8794DA'); c.fillStyle = g; rr(604, -150, 26, 300, 13); c.fill(); c.restore();
  // panel
  c.fillStyle = '#0A0E2C'; rr(248, -225, 170, 84, 16); c.fill(); c.font = '58px Blk'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = CY; c.shadowColor = CY; c.shadowBlur = 20; c.fillText(tm, 333, -180); c.shadowBlur = 0; for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(214,224,255,.75)'; c.beginPath(); c.arc(278 + (i % 3) * 55, -90 + Math.floor(i / 3) * 58, 18, 0, 7); c.fill(); } c.fillStyle = '#7B5CFF'; rr(252, 110, 162, 66, 30); c.fill();
}
const shade = (h = 760) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#04050A'); g.addColorStop(0.72, 'rgba(4,5,10,.9)'); g.addColorStop(1, 'rgba(4,5,10,0)'); c.fillStyle = g; c.fillRect(-60, -60, W + 120, h + 60); };
const sine = (x0, x1, y, A, L, ph, col, w, a = 1) => { c.save(); c.globalAlpha = a; c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 30; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.beginPath(); for (let x = x0; x <= x1; x += 4) c.lineTo(x, y - A * Math.sin(((x - ph) / L) * 2 * PI)); c.stroke(); c.restore(); };

window.SCENES = [
  { sfx: [[0.6, 'riser'], [0.7, 'shimmer'], [1.7, 'impact'], [1.75, 'alert']],
    draw(t) {
      const u = eio(pr(t, 0.1, 1.7)), z = lp(0.98, 1.62, u) + t * 0.02, k = inn(t, 0.5);
      bg('#2A1B5E', 0.5, 0.56); stars(t, 0.4); c.save(); c.translate(540, 1070); c.rotate(lp(-0.05, 0.012, u)); c.scale(z, z); c.translate(lp(0, 105, u), 0); oven(t); c.restore();
      c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const a = i * 0.698 + t * 0.12, q = 0.5 + 0.5 * Math.sin(t * 2 + i * 2); const g = c.createLinearGradient(540, 1000, 540 + Math.cos(a) * 760, 1000 + Math.sin(a) * 760); g.addColorStop(0, '#FFD98A00'); g.addColorStop(0.35, '#FFC94D44'); g.addColorStop(1, '#FFC94D00'); c.globalAlpha = k * (0.4 + 0.6 * q); c.fillStyle = g; c.beginPath(); c.moveTo(540, 1000); c.lineTo(540 + Math.cos(a - 0.11) * 900, 1000 + Math.sin(a - 0.11) * 900); c.lineTo(540 + Math.cos(a + 0.11) * 900, 1000 + Math.sin(a + 0.11) * 900); c.fill(); } c.restore();
      shade(740); text('La *lumière* sort.', 385, 98, t + 0.35, 0, { h: GO }); text('Les micro-ondes, *non.*', 500, 92, t, 1.45, { h: RD });
    } },
  { sfx: [[0.3, 'whoosh'], ...[...Array(12)].map((_, i) => [0.5 + i * 0.11, 'blip']), [1.95, 'impact'], [2, 'ping']],
    draw(t) {
      bg('#3A1238', 0.5, 0.52); stars(t, 0.5); const u = eio(pr(t, 0.4, 1.9)), x0 = 150, L = 780, cm = L / 12, z = 1 + t * 0.01;
      c.save(); c.translate(540, 1000); c.rotate(-0.03 + t * 0.006); c.scale(z, z); c.translate(-540, -1000);
      sine(-60, 1140, 905, 165 + 10 * Math.sin(t * 3), L, x0, RD, 8, 0.22); const e = x0 + L * u; if (u > 0.005) sine(x0, e, 905, 165 + 10 * Math.sin(t * 3), L, x0, RD, 18); { const q = t < 2.1 ? u : ((t - 2.1) * 0.55) % 1; dot(x0 + L * q, 905 - (165 + 10 * Math.sin(t * 3)) * Math.sin(q * 2 * PI), 17, t, RD); }
      c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 40; const g = c.createLinearGradient(0, 1160, 0, 1320); g.addColorStop(0, '#FFE9A8'); g.addColorStop(1, '#F0A93A'); c.fillStyle = g; rr(x0 - 45, 1160, L + 90, 160, 20); c.fill(); c.restore();
      c.fillStyle = '#3A2408'; c.textAlign = 'center'; c.font = '38px Blk'; for (let i = 0; i <= 120; i++) { const x = x0 + (i * cm) / 10, h = i % 10 ? (i % 5 ? 20 : 32) : 50; c.fillRect(x - (i % 10 ? 1 : 2), 1160, i % 10 ? 2 : 4, h); if (i % 10 === 0) c.fillText(i / 10, x, 1256); }
      c.save(); c.strokeStyle = WH; c.lineWidth = 5; c.setLineDash([12, 12]); c.globalAlpha = 0.8; for (const x of [x0, e]) { c.beginPath(); c.moveTo(x, 700); c.lineTo(x, 1160); c.stroke(); } c.restore(); c.restore();
      const v = Math.round(12 * u); c.save(); c.textAlign = 'center'; c.font = '150px Blk'; c.fillStyle = WH; c.shadowColor = RD; c.shadowBlur = 40; const k = t > 1.9 ? 1 + 0.12 * Math.exp(-(t - 1.9) * 6) : 1; c.translate(540, 1500); c.scale(k, k); c.fillText('≈ ' + v + ' cm', 0, 0); c.restore();
      text('Une micro-onde, c’est|*long* comme ça', 370, 94, t, 0.15, { h: RD });
    } },
  { sfx: [[0.7, 'whoosh'], [1.2, 'impact'], [1.22, 'fall'], [2.7, 'impact'], [4.2, 'impact']],
    draw(t) {
      const T0 = 1.2, P = 1.5, n = Math.floor((t - T0) / P), h = t >= T0 ? Math.exp(-(t - T0 - n * P) * 4) : 0;
      bg('#1A1650', 0.4, 0.55); stars(t, 0.4); const gx = 690 + h * 14; c.save(); c.translate(540, 1050); c.scale(1.02 + t * 0.008, 1.02 + t * 0.008); c.translate(-540, -1050);
      // grid in perspective
      c.save(); c.transform(0.62, -0.12, 0, 1, gx, 1050); grid(-210, -400, 480, 800, 0.8, 1, STEEL); c.strokeStyle = '#7F92E8'; c.lineWidth = 14; c.strokeRect(-210, -400, 480, 800); c.globalAlpha = 0.8 * h; c.fillStyle = RD; c.fillRect(-210, -400, 480, 800); c.restore();
      // the wave comes from the left, hits the metal, goes back
      const hx = lp(-500, 575, eio(pr(t, 0.2, T0))), bx = lp(575, -120, pr(t, T0, T0 + 0.9)), ph = (t - T0) * 640 / P;
      const tr = (x0, x1, f, col, w, a) => { if (x1 <= x0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 34; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); for (let x = x0; x <= x1; x += 5) c.lineTo(x, 1050 - f(x)); c.stroke(); c.restore(); };
      tr(bx, 575, (x) => 150 * Math.sin(((x + ph) / 640) * 2 * PI) * pr(x, bx, bx + 90), '#FF9DB0', 12, 0.75 * pr(t, T0, T0 + 0.3)); tr(-80, hx, (x) => 225 * Math.sin(((x - ph) / 640) * 2 * PI), RD, 24, 1);
      if (h > 0.05) for (let i = 0; i < 18; i++) { const a = PI / 2 + rnd(i) * PI, d = (1 - h) * (120 + 240 * rnd(i, 2)); c.save(); c.globalAlpha = h; c.fillStyle = i % 2 ? RD : WH; c.beginPath(); c.arc(565 + Math.cos(a) * d, 1050 + Math.sin(a) * d, 9 * h + 2, 0, 7); c.fill(); c.restore(); } c.restore();
      pill('trou : bien moins d’un dixième de l’onde', 540, 1510, inn(t, 1.6), '#FFB3C0', 38);
      text('Les trous sont|*bien* *trop* *petits*', 370, 96, t, 0.15, { h: RD });
    } },
  { sfx: [[0.3, 'shimmer'], [1, 'riser'], [1.1, 'ping'], [2.3, 'impact'], [2.4, 'shimmer']],
    draw(t) {
      bg('#123A7A', 0.6, 0.55); stars(t, 0.6); c.save(); const z = lp(1.15, 1, eo(pr(t, 0, 1.2))) + t * 0.008; c.translate(540, 1030); c.scale(z, z); c.translate(-540, -1030);
      const cols = ['#FF5A6E', '#FFA53D', '#FFE14D', '#5DF08A', '#3DF5FF', '#6E8BFF', '#B57BFF'], gx = 430, run = pr(t, 0.2, 1.2);
      c.save(); c.transform(0.62, -0.12, 0, 1, gx, 1030); grid(-200, -350, 400, 680, 1.4, 1, STEEL); c.strokeStyle = '#7F92E8'; c.lineWidth = 14; c.strokeRect(-200, -350, 400, 680); c.restore();
      for (let i = 0; i < 7; i++) { const y0 = 800 + i * 76, end = lp(-80, 860, eio(run)); c.save(); const g = c.createLinearGradient(-80, 0, 860, 0); g.addColorStop(0, cols[i] + '00'); g.addColorStop(0.3, cols[i]); g.addColorStop(1, cols[i]); c.strokeStyle = g; c.shadowColor = cols[i]; c.shadowBlur = 24; c.lineWidth = 9; c.beginPath(); for (let x = -80; x <= end; x += 3) { const w = pr(x, 480, 860), y = lp(y0, 1030 + (i - 3) * 14, w); c.lineTo(x, y + 7 * Math.sin(x * 0.34 - t * 22 + i)); } c.stroke(); c.restore(); }
      const o = inn(t, 0.9), bl = Math.abs(t - 3.4) < 0.1 ? 0.1 : 1; c.save(); c.translate(890, 1030); c.scale(o, o * bl); c.fillStyle = WH; c.shadowColor = CY; c.shadowBlur = 60; c.beginPath(); c.moveTo(-125, 0); c.quadraticCurveTo(0, -125, 125, 0); c.quadraticCurveTo(0, 125, -125, 0); c.fill(); c.shadowBlur = 0; const ig = c.createRadialGradient(-12, 0, 8, -12, 0, 54); ig.addColorStop(0, '#0A1030'); ig.addColorStop(0.42, '#0A1030'); ig.addColorStop(0.5, CY); ig.addColorStop(1, '#2D5BFF'); c.fillStyle = ig; c.beginPath(); c.arc(-12, 0, 54, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-28, -18, 11, 0, 7); c.fill(); c.restore(); c.restore();
      const k = inn(t, 1.6); if (k) { card(150, 1400, 780, 170, k); const v = Math.round((200000 * eo(pr(t, 1.6, 2.6))) / 1000) * 1000; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '88px Blk'; c.fillStyle = GO; c.shadowColor = GO; c.shadowBlur = 24; c.fillText('≈ ' + v.toLocaleString('fr-FR').replace(/\s/g, ' ') + ' fois', 540, 1462); c.shadowBlur = 0; c.font = '38px Txt'; c.fillStyle = WH; c.fillText('plus courte qu’une micro-onde', 540, 1534); c.restore(); }
      text('La *lumière,* elle,|est minuscule : elle passe', 370, 90, t, 0.15, { h: GO });
    } },
  { sfx: [[0.3, 'whoosh'], [0.8, 'blip'], [1.2, 'blip'], [1.6, 'blip'], [2, 'blip'], [2.4, 'shimmer'], [2.6, 'impact']],
    draw(t) {
      const hot = pr(t, 0.6, 3.6); bg('#2A1240', 0.5, 0.55); stars(t, 0.3); c.save(); c.translate(540, 1040); const z = lp(1.15, 0.96, eo(pr(t, 0, 1.3))) + t * 0.012; c.scale(z, z); c.rotate(Math.sin(t * 0.8) * 0.012);
      const X1 = 420, Y1 = 330; c.fillStyle = '#150D2C'; rr(-X1, -Y1, 2 * X1, 2 * Y1, 24); c.fill(); let g = c.createRadialGradient(0, 130, 20, 0, 130, 420); g.addColorStop(0, `rgba(255,120,60,${0.15 + 0.5 * hot})`); g.addColorStop(1, 'rgba(255,120,60,0)'); c.fillStyle = g; rr(-X1, -Y1, 2 * X1, 2 * Y1, 24); c.fill();
      // ray that builds up bounce after bounce and ends in the dish
      const Q = [[-395, -230], [-60, 305], [395, -120], [120, -305], [-395, 60], [-150, -305], [330, 305], [395, 150], [0, 90]], n = Q.length - 1, f = Math.min(n, pr(t, 0.3, 2.6) * n);
      for (let j = 0; j < 4; j++) bouncer(t * 0.8, -395, -305, 395, 290, j + 11, 0.5 * inn(t, 1), RD, 14, 7);
      c.save(); c.strokeStyle = RD; c.shadowColor = RD; c.shadowBlur = 30; c.lineWidth = 11; c.lineCap = c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < n; i++) { const e = Math.min(1, f - i); if (e <= 0) break; const [ax, ay] = Q[i], [bx, by] = Q[i + 1], l = Math.hypot(bx - ax, by - ay); for (let s = 0; s <= l * e; s += 5) { const w = 16 * Math.sin((s / 70) * 2 * PI - t * 16) * Math.min(1, s / 40, (l - s) / 40); c.lineTo(ax + ((bx - ax) * s) / l - ((by - ay) / l) * w, ay + ((by - ay) * s) / l + ((bx - ax) / l) * w); } } c.globalAlpha = 0.9; c.stroke(); c.restore();
      dish(t, 0, 175, 1.35, hot); c.save(); c.globalAlpha = hot * (0.35 + 0.1 * Math.sin(t * 5)); c.globalCompositeOperation = 'lighter'; g = c.createRadialGradient(0, 150, 0, 0, 150, 220); g.addColorStop(0, '#FF7A3D'); g.addColorStop(1, '#FF7A3D00'); c.fillStyle = g; c.fillRect(-240, -80, 480, 440); c.restore();
      g = c.createLinearGradient(-450, -350, 450, 350); g.addColorStop(0, '#DCE5FF'); g.addColorStop(0.5, '#6E7FD0'); g.addColorStop(1, '#A9B8F2'); c.strokeStyle = g; c.lineWidth = 34; rr(-X1 - 17, -Y1 - 17, 2 * X1 + 34, 2 * Y1 + 34, 40); c.stroke();
      for (let i = 1; i < n; i++) { const e = f - i; if (e < 0 || e > 1.6) continue; const q = e / 1.6; c.save(); c.globalAlpha = 1 - q; c.strokeStyle = WH; c.lineWidth = 7; c.beginPath(); c.arc(Q[i][0], Q[i][1], 14 + q * 80, 0, 7); c.stroke(); c.restore(); } c.restore();
      pill('métal partout : une cage de Faraday', 540, 1500, inn(t, 1.2), '#C8D4FF', 40);
      text('Alors l’onde *rebondit*|jusqu’à ton plat', 370, 94, t, 0.15, { h: RD });
    } },
  { sfx: [[0.1, 'tick'], [0.7, 'tick'], [1.3, 'tick'], [1.6, 'whoosh'], [1.75, 'impact'], [1.8, 'fall'], [3.2, 'ping'], [3.3, 'shimmer']],
    draw(t) {
      const o = bk(pr(t, 1.55, 2.1)), k = t > 1.7, w = 1 - pr(t, 1.6, 1.75), sh = k ? Math.exp(-(t - 1.7) * 7) * 14 : 0; bg(k ? '#13307E' : '#3A1238', 0.5, 0.55); stars(t, 0.5);
      c.save(); c.translate(540 + Math.sin(t * 90) * sh + 45 * Math.min(1, o), 1050); const z = lp(1, 0.9, pr(t, 1.5, 2.2)) + t * 0.008; c.scale(z, z); c.rotate(Math.sin(t * 1.1) * 0.01); oven(t, { o: Math.max(0, o), wv: w, tm: t < 0.7 ? '0:03' : t < 1.3 ? '0:02' : '0:01' });
      if (k) { const q = pr(t, 1.7, 2.6); c.save(); c.globalAlpha = 1 - q; c.strokeStyle = CY; c.lineWidth = 9; rr(-105 - 305 * (1 + q * 0.4), -235 * (1 + q * 0.5), 610 * (1 + q * 0.4), 470 * (1 + q * 0.5), 40); c.stroke(); c.restore(); }
      const f = inn(t, 3.2); if (f) { c.save(); c.globalAlpha = f * (0.7 + 0.3 * Math.sin(t * 7)); c.strokeStyle = GO; c.shadowColor = GO; c.shadowBlur = 30; c.lineWidth = 8; const e = 1 + (1 - f) * 0.7; c.translate(333, -183); c.scale(e, e); rr(-105, -62, 210, 124, 28); c.stroke(); c.restore(); } c.restore();
      if (k) pill('sécurité : ondes coupées', 540, 1500, inn(t, 1.9), CY, 44);
      text('Tu ouvres la porte ?|Tout *s’arrête*', 370, 94, t, 0.15, { a: out(t, 3, 0.2) }); if (t > 3.1) text('Toi aussi, tu ouvres|*avant* *le* *bip* ?', 370, 96, t, 3.2, { h: GO });
    } },
  { draw: outro },
];
})();
