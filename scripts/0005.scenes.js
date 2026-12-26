// Video 5: the tiny hole in an airplane window balances the pressure and limits fog.
(() => {
const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const inn = (t, a, l = 0.45) => eo(pr(t, a, a + l)), out = (t, a, l = 0.3) => 1 - pr(t, a, a + l);
const rnd = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const pill = (s, x, y, u, col = WH, sz = 42) => {
  if (!u) return; c.save(); c.font = `${sz}px Bld`; const w = c.measureText(s).width + 76; c.restore();
  card(x - w / 2, y - 56, w, 112, u); c.fillStyle = col; c.font = `${sz}px Bld`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + 3); c.restore();
};
const cloud = (x, y, s, a, col = '#FFFFFF') => { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); const g = c.createLinearGradient(0, -100, 0, 60); g.addColorStop(0, col); g.addColorStop(1, col + '00'); c.fillStyle = g; c.beginPath(); c.arc(-110, 0, 60, 0, 7); c.arc(-30, -40, 85, 0, 7); c.arc(70, -15, 70, 0, 7); c.arc(145, 10, 48, 0, 7); c.fill(); c.restore(); };
// ---- window seen from the seat, centred on (0,0): opening 480 x 680
const PW = 480, PH = 680, HX = 0, HY = 262; // HX, HY = the hole
function view(t) { // sky, clouds and wing behind the glass
  const g = c.createLinearGradient(0, -PH / 2, 0, PH / 2); g.addColorStop(0, '#0A1C78'); g.addColorStop(0.4, '#2560D8'); g.addColorStop(0.6, '#6DAFEF'); g.addColorStop(0.68, '#D9A48E'); g.addColorStop(0.8, '#4C62C4'); g.addColorStop(1, '#2C3C9C'); c.fillStyle = g; c.fillRect(-PW / 2, -PH / 2, PW, PH);
  const s = c.createRadialGradient(-120, 70, 0, -120, 70, 260); s.addColorStop(0, '#FFF3D0'); s.addColorStop(0.12, '#FFE2A8AA'); s.addColorStop(1, '#FFD9A000'); c.fillStyle = s; c.fillRect(-PW / 2, -PH / 2, PW, PH);
  for (let i = 0; i < 5; i++) cloud(420 - ((t * 46 + i * 190) % 950), 150 + (i % 3) * 26, 0.75, 0.6, '#A9B6F0');
  const w = Math.sin(t * 1.4) * 5, m = c.createLinearGradient(-190, 40, 260, 260); m.addColorStop(0, '#E6ECFF'); m.addColorStop(0.45, '#98A6DE'); m.addColorStop(1, '#4A579F');
  c.fillStyle = m; c.beginPath(); c.moveTo(300, 96); c.lineTo(-150, 66 + w); c.lineTo(-182, -14 + w); c.lineTo(-196, -14 + w); c.lineTo(-178, 84 + w); c.lineTo(300, 300); c.fill();
  c.strokeStyle = 'rgba(40,55,130,.45)'; c.lineWidth = 4; c.beginPath(); c.moveTo(300, 236); c.lineTo(-120, 88 + w); c.stroke();
  for (let i = 0; i < 4; i++) cloud(460 - ((t * 120 + i * 270) % 1080), 325 + (i % 2) * 30, 1.05, 0.8, '#8E9CE6');
}
function win(t, over) {
  c.save(); // wall panel
  let g = c.createLinearGradient(-700, -900, 700, 900); g.addColorStop(0, '#39448F'); g.addColorStop(0.5, '#222A66'); g.addColorStop(1, '#141942'); c.fillStyle = g; c.fillRect(-1300, -1500, 2600, 3000);
  c.strokeStyle = 'rgba(160,185,255,.16)'; c.lineWidth = 5; for (const x of [-560, 560]) { c.beginPath(); c.moveTo(x, -1500); c.lineTo(x, 1500); c.stroke(); }
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 60; g = c.createLinearGradient(-300, -430, 300, 430); g.addColorStop(0, '#F4F8FF'); g.addColorStop(0.5, '#A9B8F2'); g.addColorStop(1, '#5563B8'); c.fillStyle = g; rr(-PW / 2 - 66, -PH / 2 - 66, PW + 132, PH + 132, 280); c.fill(); c.shadowBlur = 0;
  g = c.createLinearGradient(0, -400, 0, 400); g.addColorStop(0, '#5E6CC0'); g.addColorStop(1, '#DDE6FF'); c.fillStyle = g; rr(-PW / 2 - 26, -PH / 2 - 26, PW + 52, PH + 52, 246); c.fill();
  c.save(); rr(-PW / 2, -PH / 2, PW, PH, 222); c.clip(); view(t); over && over();
  c.fillStyle = 'rgba(255,255,255,.13)'; c.save(); c.rotate(0.5); c.fillRect(-190 + t * 14, -700, 90, 1400); c.fillRect(-70 + t * 14, -700, 26, 1400); c.restore(); c.restore();
  c.fillStyle = 'rgba(8,12,44,.55)'; c.beginPath(); c.arc(HX, HY, 11, 0, 7); c.fill(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 3; c.stroke(); c.restore();
}
// ---- one glass pane in perspective. col = edge colour
const SKX = 0.6, SKY = -0.2;
function pane(x, y, s, col, a, glow = 0, inside) {
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.transform(SKX, SKY, 0, 1, 0, 0);
  for (let i = 7; i >= 0; i--) { c.save(); c.translate(-i * 5, 0); rr(-190, -290, 380, 580, 180); c.strokeStyle = col; c.globalAlpha = a * (i ? 0.25 : 1); c.lineWidth = i ? 6 : 8; if (!i) { c.shadowColor = col; c.shadowBlur = 26 + 60 * glow; } c.stroke(); c.restore(); }
  const g = c.createLinearGradient(-190, -290, 190, 290); g.addColorStop(0, '#CFE4FF66'); g.addColorStop(0.45, '#6E9BFF22'); g.addColorStop(1, '#BFD4FF44'); rr(-190, -290, 380, 580, 180); c.fillStyle = g; c.fill(); if (glow) { c.globalAlpha = a * glow * 0.3; c.fillStyle = col; c.fill(); c.globalAlpha = a; }
  c.save(); rr(-190, -290, 380, 580, 180); c.clip(); inside && inside(); c.fillStyle = 'rgba(255,255,255,.16)'; c.rotate(0.5); c.fillRect(-150, -500, 80, 1000); c.fillRect(-40, -500, 22, 1000); c.restore(); c.restore();
}
const holeOn = (t, u) => () => { c.fillStyle = '#060818'; c.beginPath(); c.ellipse(0, 225, 17, 13, 0, 0, 7); c.fill(); c.strokeStyle = WH; c.lineWidth = 5; c.stroke(); if (!u) return; for (let i = 0; i < 2; i++) { const q = (t * 0.9 + i / 2) % 1; c.save(); c.globalAlpha = (1 - q) * u; c.strokeStyle = CY; c.lineWidth = 7; c.beginPath(); c.ellipse(0, 225, 24 + q * 90, 18 + q * 72, 0, 0, 7); c.stroke(); c.restore(); } };
const arrow = (x, y, l, col, a, w = 16) => { c.save(); c.globalAlpha = a; c.strokeStyle = c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 24; c.lineWidth = w; c.lineCap = 'round'; const q = Math.sign(l); c.beginPath(); c.moveTo(x, y); c.lineTo(x + l - q * w * 1.6, y); c.stroke(); c.beginPath(); c.moveTo(x + l, y); c.lineTo(x + l - q * w * 2.1, y - w * 1.5); c.lineTo(x + l - q * w * 2.1, y + w * 1.5); c.fill(); c.restore(); };
const tri = (v) => { const q = ((v % 2) + 2) % 2; return q < 1 ? q : 2 - q; }; // bounce between 0 and 1

window.SCENES = [
  { sfx: [[0.75, 'riser'], [0.8, 'impact'], [0.85, 'ping'], [2, 'shimmer']],
    draw(t) {
      const u = eio(pr(t, 0.05, 1.5)), z = lp(0.94, 2.15, u) + t * 0.03, k = inn(t, 0.7);
      c.save(); c.translate(540, lp(1080, 1130, u)); c.rotate(lp(-0.05, 0.015, u)); c.scale(z, z); c.translate(-HX, -lp(0, HY - 30, u)); win(t);
      for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; c.save(); c.globalAlpha = (1 - q) * k; c.strokeStyle = CY; c.shadowColor = CY; c.shadowBlur = 30; c.lineWidth = 6; c.beginPath(); c.arc(HX, HY, 18 + q * 85, 0, 7); c.stroke(); c.restore(); }
      c.save(); c.globalAlpha = k; c.strokeStyle = CY; c.shadowColor = CY; c.shadowBlur = 30; c.lineWidth = 6; c.beginPath(); c.arc(HX, HY, 22 + (1 - k) * 120, 0, 7); c.stroke(); c.restore(); c.restore();
      const g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#04050A'); g.addColorStop(0.7, 'rgba(4,5,10,.88)'); g.addColorStop(1, 'rgba(4,5,10,0)'); c.fillStyle = g; c.fillRect(-60, -60, W + 120, 820);
      text('Ce trou dans ton hublot|est fait *exprès*', 380, 92, t + 0.35, 0);
    } },
  { sfx: [[0.1, 'whoosh'], [2, 'ping'], [2.2, 'impact'], [3, 'alert']],
    draw(t) {
      const a = eio(pr(t, 0, 2)) * 0.98 + 0.02 * pr(t, 2, 5), alt = Math.min(11000, Math.round(11000 * eio(pr(t, 0, 2)) / 50) * 50), mix = (p, q) => `rgb(${[0, 1, 2].map((i) => Math.round(lp(p[i], q[i], a))).join()})`;
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mix([20, 60, 170], [4, 5, 16])); g.addColorStop(0.62, mix([70, 150, 255], [18, 44, 140])); g.addColorStop(1, mix([190, 235, 255], [70, 140, 255])); c.fillStyle = g; c.fillRect(-60, -60, W + 120, H + 120); stars(t, a * 0.9);
      const k = c.createLinearGradient(0, 0, 0, 700); k.addColorStop(0, 'rgba(4,5,10,.85)'); k.addColorStop(1, 'rgba(4,5,10,0)'); c.fillStyle = k; c.fillRect(-60, -60, W + 120, 760);
      for (let i = 0; i < 6; i++) cloud(1300 - ((t * (150 + 30 * i) + i * 330) % 1700), 650 + i * 150 + a * 900, 1.2, 0.6);
      for (let i = 0; i < 5; i++) cloud(1300 - ((t * 60 + i * 370) % 1800), 1540 + (i % 2) * 60 + (1 - a) * 300, 1.5, 0.75);
      c.save(); c.font = '32px Txt'; c.textBaseline = 'middle'; const py = 1000; for (let m = -2; m <= 14; m++) { const y = py + (alt / 1000 - m) * 150; if (y < 660 || y > 1260 || m < 0) continue; c.globalAlpha = Math.min(1, (y - 660) / 80, (1260 - y) / 80) * 0.8; c.fillStyle = WH; c.fillRect(80, y - 2, 50, 4); c.fillText(`${m} km`, 146, y); } c.restore();
      const tilt = -0.3 * (1 - pr(t, 1.3, 2.1)) - 0.03, px = lp(420, 610, eo(pr(t, 0, 1.8)));
      c.save(); c.translate(px, py + Math.sin(t * 1.8) * 10); c.rotate(tilt); c.scale(0.92, 0.92);
      const tr = c.createLinearGradient(-760, 0, -230, 0); tr.addColorStop(0, '#FFFFFF00'); tr.addColorStop(1, '#FFFFFFAA'); c.fillStyle = tr; c.beginPath(); c.moveTo(-230, 36); c.lineTo(-900, 10); c.lineTo(-900, 86); c.lineTo(-230, 56); c.fill();
      const m = c.createLinearGradient(0, -60, 0, 60); m.addColorStop(0, '#FFFFFF'); m.addColorStop(0.55, '#B9C6F6'); m.addColorStop(1, '#4A56A8'); c.fillStyle = '#7B5CFF'; c.beginPath(); c.moveTo(-250, -30); c.lineTo(-320, -170); c.lineTo(-250, -170); c.lineTo(-150, -46); c.fill();
      c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 40; c.shadowOffsetY = 24; c.fillStyle = m; c.beginPath(); c.moveTo(-320, -36); c.quadraticCurveTo(-200, -60, -90, -60); c.lineTo(210, -60); c.quadraticCurveTo(325, -52, 338, 8); c.quadraticCurveTo(318, 52, 210, 56); c.lineTo(-90, 56); c.quadraticCurveTo(-230, 40, -320, -36); c.fill(); c.restore();
      c.fillStyle = '#141A48'; c.beginPath(); c.moveTo(262, -36); c.quadraticCurveTo(302, -30, 314, -8); c.lineTo(266, -8); c.fill(); for (let i = 0; i < 12; i++) { c.fillStyle = '#FFE9A8'; rr(-160 + i * 33, -26, 15, 22, 7); c.fill(); }
      c.fillStyle = '#8D9CF0'; c.beginPath(); c.moveTo(70, 20); c.lineTo(-130, 128); c.lineTo(-70, 128); c.lineTo(150, 26); c.fill(); c.fillStyle = '#DCE5FF'; rr(-54, 60, 104, 48, 24); c.fill(); c.restore();
      c.save(); c.textAlign = 'center'; c.font = '118px Blk'; c.fillStyle = WH; c.shadowColor = '#0A1030'; c.shadowBlur = 30; c.globalAlpha = inn(t, 0.2); c.fillText(alt.toLocaleString('fr-FR').replace(/\s/g, ' ') + ' m', 540, 750); c.restore();
      const box = (x, big, small, t0, col) => { const u = inn(t, t0); if (!u) return; card(x, 1270, 440, 240, u); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '104px Blk'; c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 26; c.fillText(big, x + 220, 1360); c.shadowBlur = 0; c.font = '36px Txt'; c.fillStyle = WH; c.fillText(small, x + 220, 1458); c.restore(); };
      box(85, '−56 °C', 'température dehors', 2, CY); box(555, '÷ 4,5', 'pression de l’air', 2.8, '#C3AEFF');
      text('Là-haut, l’air est|*glacial* et *rare*', 370, 96, t, 0.15);
    } },
  { sfx: [[0.5, 'whoosh'], [0.9, 'tick'], [1.2, 'tick'], [1.5, 'tock'], [2.6, 'impact'], [2.65, 'ping']],
    draw(t) {
      bg('#13246A', 0.5, 0.55); stars(t, 0.6); const u = eio(pr(t, 0.2, 1.3)), h = inn(t, 2.5), z = lp(1.12, 1, eo(pr(t, 0, 1.4))) + t * 0.008, sp = lp(24, 292, u) + Math.sin(t * 1.2) * 6;
      c.save(); c.translate(540, 1050); c.scale(z, z); c.rotate(Math.sin(t * 0.9) * 0.012); const dim = 1 - 0.55 * h;
      const L = c.createLinearGradient(-500, 0, 500, 0); L.addColorStop(0, '#3DF5FF00'); L.addColorStop(0.5, '#3DF5FF55'); L.addColorStop(1, '#3DF5FF00'); c.save(); c.globalAlpha = u * 0.8; c.strokeStyle = L; c.lineWidth = 4; c.setLineDash([16, 14]); c.lineDashOffset = -t * 60; for (const y of [-230, 230]) { c.beginPath(); c.moveTo(-480, y); c.lineTo(480, y); c.stroke(); } c.restore();
      pane(-sp, 0, 1, CY, dim); pane(0, 0, 1 + 0.07 * h, '#A98BFF', 1, h * 0.8, holeOn(t, h)); pane(sp, 0, 1, '#DCE5FF', dim); c.restore();
      pill('extérieure', 225, 1490, inn(t, 0.9), CY, 38); pill('milieu', 540, 1490, inn(t, 1.2), '#C3AEFF', 38); pill('intérieure', 855, 1490, inn(t, 1.5), WH, 38);
      text('Ton hublot a *trois* *vitres*', 380, 92, t, 0.15); text('Le trou est au *milieu*', 495, 84, t, 2.4);
    } },
  { sfx: [[0.3, 'whoosh'], [0.8, 'alert'], [2.5, 'ping'], [2.6, 'shimmer'], ...[...Array(8)].map((_, i) => [2.7 + i * 0.16, 'blip']), [4.3, 'impact']],
    draw(t) {
      const open = 2.4, f = pr(t, open + 0.1, 4.2), done = inn(t, 4.1, 0.6), y0 = 680, y1 = 1390, hy = 1290, load = inn(t, 0.6) * (1 - eio(f)), top = 0.5;
      bg('#101A52', 0.75, 0.55); const z = 1.03 + t * 0.006; c.save(); c.translate(540, 1035); c.scale(z, z); c.translate(-540, -1035);
      let g = c.createLinearGradient(0, 0, 340, 0); g.addColorStop(0, '#04050A'); g.addColorStop(1, '#0B1B4E'); c.fillStyle = g; c.fillRect(-60, y0, 400, y1 - y0); g = c.createLinearGradient(620, 0, 1140, 0); g.addColorStop(0, '#2C3FA8'); g.addColorStop(1, '#1B2470'); c.fillStyle = g; c.fillRect(620, y0, 520, y1 - y0); c.fillStyle = '#2C3FA8'; c.globalAlpha = f * 0.95; c.fillRect(380, y0, 215, y1 - y0); c.globalAlpha = 1;
      const p = (x, y, col, r = 9) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }; c.save(); c.shadowBlur = 14; c.shadowColor = CY;
      for (let i = 0; i < 12; i++) p(lp(-40, 325, tri(rnd(i) * 2 + t * (0.25 + rnd(i, 2) * 0.3))), lp(y0 + 14, y1 - 14, tri(rnd(i, 3) * 2 + t * (0.2 + rnd(i, 4) * 0.25))), '#6C8CFF', 8);
      for (let i = 0; i < 66; i++) p(lp(632, 1090, tri(rnd(i, 5) * 2 + t * (0.35 + rnd(i, 6) * 0.4))), lp(y0 + 14, y1 - 14, tri(rnd(i, 7) * 2 + t * (0.3 + rnd(i, 8) * 0.35))), i % 3 ? CY : WH);
      for (let i = 0; i < 30; i++) { const s = open + 0.1 + i * 0.055, q = pr(t, s, s + 0.7); if (!q) continue; const bx = lp(392, 582, tri(rnd(i, 9) * 2 + t * (0.5 + rnd(i, 10) * 0.6))), by = lp(y0 + 14, y1 - 14, tri(rnd(i, 11) * 2 + t * (0.3 + rnd(i, 12) * 0.35))), e = eio(Math.max(0, (q - 0.3) / 0.7)); p(q < 0.3 ? lp(700, 570, q / 0.3) : lp(570, bx, e), lerpY(hy, by, e), i % 3 ? CY : WH); } c.restore();
      function lerpY(a, b, e) { return lp(a, b, e); }
      // glass panes, bowed towards the outside by the load
      const glass = (x, w, bow, col, gl, hole) => { c.save(); c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo(x - bow * 2, (y0 + y1) / 2, x, y1); c.lineTo(x + w, y1); c.quadraticCurveTo(x + w - bow * 2, (y0 + y1) / 2, x + w, y0); c.closePath(); const q = c.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, '#EAF3FF'); q.addColorStop(0.5, '#8FB0FF'); q.addColorStop(1, '#DDEBFF'); c.fillStyle = q; c.shadowColor = col; c.shadowBlur = 20 + 50 * gl; c.fill(); c.globalAlpha = gl * 0.75; c.fillStyle = col; c.fill(); c.restore(); if (hole) { c.fillStyle = '#2C3FA8'; const s = 26 * hole; c.fillRect(x - 12 - bow * 0.9, hy - s, w + 24 + bow * 0.9, s * 2); } };
      glass(338, 42, 10 * done + 2 * Math.sin(t * 9) * done * 0.3, CY, done); glass(595, 28, 24 * load, RD, load, inn(t, open - 0.1, 0.25));
      for (let i = 0; i < 3; i++) { const y = 800 + i * 160, w = Math.sin(t * 6 + i) * 8; arrow(790 + w, y, -140, RD, load); arrow(555 + w, y, -145, CY, done); }
      if (t > open - 0.1) for (let i = 0; i < 2; i++) { const q = ((t - open) * 0.9 + i / 2) % 1; c.save(); c.globalAlpha = (1 - q) * out(t, 4, 0.5); c.strokeStyle = WH; c.lineWidth = 6; c.beginPath(); c.arc(609, hy, 34 + q * 90, 0, 7); c.stroke(); c.restore(); }
      c.fillStyle = '#7F92E8'; c.fillRect(-60, y0 - 18, 1200, 18); c.fillRect(-60, y1, 1200, 18); c.restore();
      c.save(); c.font = '32px Txt'; c.letterSpacing = '5px'; c.textAlign = 'center'; c.fillStyle = '#C8D4FF'; c.fillText('DEHORS', 185, 628); c.fillText('CABINE', 850, 628); c.restore();
      const o = out(t, open - 0.2); if (t < open + 0.1) pill('sans trou : le milieu force', 540, 1490, inn(t, 0.7) * o, '#FFB3C0', 42); if (t > open) pill(t < 4.1 ? 'le trou laisse passer l’air' : 'la vitre extérieure porte tout', 540, 1490, t < 4.1 ? inn(t, open) * out(t, 3.85, 0.25) : inn(t, 4.1), CY, 42);
      text('L’air de la cabine *pousse*', 380, 90, t, 0.15, { h: RD }); text('Le trou *équilibre* tout', 495, 90, t, open - 0.05);
    } },
  { sfx: [[1, 'impact'], [1.02, 'alert'], [1.5, 'fall'], [2.3, 'boom'], [2.35, 'ping'], [2.5, 'shimmer']],
    draw(t) {
      const k = 1, q = t - k, r = inn(t, 2.2), sh = q > 0 ? Math.exp(-q * 6) * 22 : 0, s = 1.18;
      bg(q > 0 && t < 2.2 ? '#3A1238' : '#14287A', 0.5, 0.55); stars(t, 0.6);
      c.save(); c.translate(540 + Math.sin(t * 90) * sh, 1050 + Math.cos(t * 80) * sh); const z = 1 + t * 0.012; c.scale(z, z); c.rotate(Math.sin(t) * 0.01);
      const fall = pr(q, 0.45, 1.5), crack = () => { if (q <= 0) return; const l = eo(pr(q, 0, 0.35)); c.save(); c.strokeStyle = WH; c.shadowColor = RD; c.shadowBlur = 22; c.lineWidth = 5; for (let i = 0; i < 13; i++) { const a = i * 0.483 + rnd(i) * 0.3, n = 5; c.beginPath(); c.moveTo(20, -60); for (let j = 1; j <= n; j++) { const d = (j / n) * 460 * l, b = a + (rnd(i, j + 2) - 0.5) * 0.35; c.lineTo(20 + Math.cos(b) * d, -60 + Math.sin(b) * d); } c.stroke(); } for (const R of [70, 165, 280]) { c.beginPath(); for (let i = 0; i <= 13; i++) { const a = i * 0.483, d = R * l * (0.85 + rnd(i % 13, R) * 0.3); c.lineTo(20 + Math.cos(a) * d, -60 + Math.sin(a) * d); } c.stroke(); } c.restore(); };
      pane(-275, 0, s, q > 0 ? RD : CY, 1 - 0.75 * fall, q > 0 ? Math.exp(-q * 2.5) : 0, crack);
      if (q > 0.35) for (let i = 0; i < 34; i++) { const e = q - 0.35 - rnd(i, 4) * 0.5; if (e < 0 || e > 1.7) continue; const x = -275 + (rnd(i) - 0.5) * 250 - e * (90 + rnd(i, 2) * 260), y = (rnd(i, 3) - 0.5) * 560 + 620 * e * e - 60 * e; c.save(); c.globalAlpha = 1 - pr(e, 0.9, 1.6); c.translate(x, y); c.rotate(e * (rnd(i, 5) - 0.5) * 14); c.fillStyle = i % 3 ? '#BFD8FF' : '#FFFFFF'; const w = 14 + rnd(i, 6) * 30; c.beginPath(); c.moveTo(-w, w * 0.5); c.lineTo(w * 0.8, w * 0.3); c.lineTo(-w * 0.1, -w); c.fill(); c.restore(); }
      pane(110, 0, s * (1 + 0.04 * r), r ? CY : '#A98BFF', 1, r * (0.75 + 0.2 * Math.sin(t * 5)), holeOn(t, 0));
      if (r) for (let i = 0; i < 3; i++) arrow(425 + Math.sin(t * 6 + i) * 9, -170 + i * 150, -120, '#C3AEFF', r); c.restore();
      if (r && t < 3.3) { const e = pr(t, 2.2, 3.3); c.save(); c.globalAlpha = 1 - e; c.strokeStyle = CY; c.lineWidth = 9; c.beginPath(); c.ellipse(650, 1050, 120 + e * 330, 340 + e * 360, 0, 0, 7); c.stroke(); c.restore(); }
      pill('cassée', 260, 1490, inn(t, 1.2), '#FFB3C0', 42); pill('en réserve', 655, 1490, inn(t, 0.4) * out(t, 2.1, 0.15), '#C3AEFF', 42); if (t > 2.25) pill('elle tient', 655, 1490, inn(t, 2.3), CY, 42);
      text('L’extérieure *casse* ?', 380, 92, t, 0.15, { h: RD }); text('Celle du milieu *prend* *le* *relais*', 495, 84, t, 2);
    } },
  { sfx: [[0.4, 'shimmer'], [1, 'whoosh'], [3.1, 'whoosh'], [3.95, 'tick'], [4, 'impact'], [4.1, 'ping']],
    draw(t) {
      const u = eio(pr(t, 0.7, 2.7)), p = inn(t, 3, 0.6), fl = t > 4 ? Math.exp(-(t - 4) * 5) : 0, z = lp(1.28, 1.16, eo(pr(t, 0, 2))) + t * 0.01;
      c.save(); c.translate(540, 1070); c.scale(z, z); c.rotate(-0.012 + t * 0.004);
      win(t + 3, () => { const R0 = lp(20, 900, u), g = c.createRadialGradient(HX, HY, R0 * 0.6, HX, HY, R0 + 60); g.addColorStop(0, '#EAF3FF00'); g.addColorStop(1, '#AEBFE8F2'); c.fillStyle = g; c.globalAlpha = 1 - pr(t, 2.4, 3); c.fillRect(-PW / 2, -PH / 2, PW, PH);
        for (let i = 0; i < 40; i++) { const x = (rnd(i) - 0.5) * PW, y = (rnd(i, 2) - 0.5) * PH, d = Math.hypot(x - HX, y - HY); if (d < R0) continue; c.fillStyle = 'rgba(225,235,255,.8)'; c.beginPath(); c.arc(x, y + Math.sin(t + i) * 3, 3 + rnd(i, 3) * 6, 0, 7); c.fill(); } c.globalAlpha = 1; });
      for (let i = 0; i < 26; i++) { const s = 0.6 + i * 0.075, q = pr(t, s, s + 0.7); if (!q || q === 1) continue; const a = -PI / 2 + (rnd(i) - 0.5) * 2.4, d = (1 - eio(q)) * (120 + 230 * rnd(i, 2)); c.save(); c.globalAlpha = Math.sin(q * PI); c.fillStyle = CY; c.shadowColor = CY; c.shadowBlur = 18; c.beginPath(); c.arc(HX + Math.cos(a) * d, HY + Math.sin(a) * d, 6, 0, 7); c.fill(); c.restore(); }
      const k = inn(t, 0.4) * out(t, 2.7, 0.4); c.save(); c.globalAlpha = k; c.strokeStyle = CY; c.shadowColor = CY; c.shadowBlur = 30; c.lineWidth = 6; c.beginPath(); c.arc(HX, HY, 24 + 5 * Math.sin(t * 6), 0, 7); c.stroke(); c.restore(); c.restore();
      if (p) { c.save(); c.translate(540, 1070 + (1 - p) * 900); c.rotate(0.03 * Math.sin(t * 1.5)); c.save(); c.globalAlpha = p * 0.6; c.fillStyle = '#04050A'; c.beginPath(); c.rect(-900, -1200, 1800, 2700); c.roundRect(-268, -410, 536, 850, 56); c.fill('evenodd'); c.restore();
        c.save(); c.shadowColor = VI; c.shadowBlur = 60; c.strokeStyle = '#0A0D26'; c.lineWidth = 38; rr(-284, -426, 568, 882, 74); c.stroke(); c.restore(); c.strokeStyle = '#B9C6FF'; c.lineWidth = 5; rr(-304, -446, 608, 922, 92); c.stroke(); c.fillStyle = '#0A0D26'; rr(-60, -398, 120, 30, 15); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * 90, -350); c.lineTo(q * 90, 260); c.moveTo(-262, q * 130 - 40); c.lineTo(262, q * 130 - 40); c.stroke(); }
        const f = inn(t, 3.6); c.globalAlpha = f; c.strokeStyle = '#FFD84D'; c.lineWidth = 6; const b = 125 + (1 - f) * 60; c.strokeRect(-70 - b, 130 - b * 0.7, b * 2, b * 1.4); c.globalAlpha = 1; c.fillStyle = WH; c.strokeStyle = '#141A48'; c.lineWidth = 8; const r = 50 * (1 - 0.18 * fl); c.beginPath(); c.arc(0, 345, r, 0, 7); c.fill(); c.beginPath(); c.arc(0, 345, r - 13, 0, 7); c.stroke(); c.restore(); }
      const g = c.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, '#04050A'); g.addColorStop(0.72, 'rgba(4,5,10,.9)'); g.addColorStop(1, 'rgba(4,5,10,0)'); c.fillStyle = g; c.fillRect(-60, -60, W + 120, 780);
      if (fl > 0.01) { c.fillStyle = `rgba(255,255,255,${fl * 0.8})`; c.fillRect(-60, -60, W + 120, H + 120); }
      text('Il évacue l’*humidité* :|moins de *buée*', 370, 92, t, 0.15, { a: out(t, 2.9, 0.2) }); if (t > 3) text('Ta photo de l’*aile*|lui dit *merci*', 370, 96, t, 3.1);
    } },
  { draw: outro },
];
})();
