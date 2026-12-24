// Video 3: noise-cancelling headphones add sound to create silence.
(() => {
const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const inn = (t, a, l = 0.45) => eo(pr(t, a, a + l));
const pill = (s, x, y, u, col = WH, sz = 44) => {
  if (!u) return; c.save(); c.font = `${sz}px Bld`; const w = c.measureText(s).width + 80; c.restore();
  card(x - w / 2, y - 58, w, 116, u); c.fillStyle = col; c.font = `${sz}px Bld`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + 3); c.restore();
};
// sound wave from x0 to x1. f(x) = height in px (up is positive); fade = [left, right] soft ends
function wave(x0, x1, y, f, col, w = 9, fade = [0.15, 0.15], a = 1) {
  c.save(); const g = c.createLinearGradient(x0, 0, x1, 0), z = col + '00';
  g.addColorStop(0, fade[0] ? z : col); if (fade[0]) g.addColorStop(fade[0], col); if (fade[1]) g.addColorStop(1 - fade[1], col); g.addColorStop(1, fade[1] ? z : col);
  c.globalAlpha = a; c.strokeStyle = g; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.shadowColor = col; c.shadowBlur = 28; c.beginPath();
  for (let x = x0; x <= x1; x += 6) c.lineTo(x, y - f(x)); c.stroke(); c.restore();
}
// listener facing us with headphones, centred on the ears. on = cyan glow 0..1
function head(t, x, y, s, on) {
  c.save(); c.translate(x, y); c.scale(s, s);
  let g = c.createLinearGradient(0, 200, 0, 420); g.addColorStop(0, '#26306A'); g.addColorStop(1, '#0A0D2200');
  c.fillStyle = g; rr(-55, 130, 110, 130, 30); c.fill(); c.beginPath(); c.ellipse(0, 420, 270, 210, 0, PI, 0); c.fill();
  g = c.createRadialGradient(-50, -80, 20, 0, 0, 230); g.addColorStop(0, '#3A4796'); g.addColorStop(1, '#141A42');
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 150, 192, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(160,185,255,.45)'; c.lineWidth = 3; c.stroke();
  c.lineCap = 'round'; c.strokeStyle = '#0B0E26'; c.lineWidth = 46; c.beginPath(); c.arc(0, -10, 208, PI * 1.04, PI * 1.96); c.stroke();
  g = c.createLinearGradient(-200, -220, 200, 0); g.addColorStop(0, '#C9D6FF'); g.addColorStop(0.5, '#6E7FD0'); g.addColorStop(1, '#3B3FA0');
  c.strokeStyle = g; c.lineWidth = 34; c.beginPath(); c.arc(0, -10, 208, PI * 1.04, PI * 1.96); c.stroke();
  for (const q of [-1, 1]) { c.save(); c.scale(q, 1);
    c.fillStyle = '#0C1030'; rr(132, -82, 48, 180, 24); c.fill();
    c.shadowColor = CY; c.shadowBlur = 70 * on; g = c.createLinearGradient(170, -100, 262, 120); g.addColorStop(0, '#DCE5FF'); g.addColorStop(0.45, '#7384DA'); g.addColorStop(1, '#2B2F86');
    c.fillStyle = g; rr(168, -104, 88, 224, 42); c.fill(); c.shadowBlur = 0;
    c.fillStyle = on > 0.05 ? CY : '#39427E'; c.globalAlpha = 0.35 + 0.65 * on; rr(206, -52, 12, 120, 6); c.fill(); c.restore(); }
  c.restore();
}
const rum = (t, A) => (x) => A * (0.72 * Math.sin(x * 0.030 - t * 8) + 0.28 * Math.sin(x * 0.071 - t * 13 + 1)); // rough rumble
const K = (2 * PI) / 430; // clean wave used to explain the idea

window.SCENES = [
  { sfx: (at) => [[at('silence', 1.1) - 0.05, 'whoosh'], [at('silence', 1.1) + 0.1, 'ping'], [at('son', 2.4) - 0.05, 'shimmer'], [at('son', 2.4), 'impact']],
    draw(t, at) {
      const s0 = at('silence', 1.1) - 0.1, q = eio(pr(t, s0, s0 + 0.6)), k = at('son', 2.4) - 0.1, on = 0.25 + 0.75 * inn(t, k), z = 1 + t * 0.022;
      bg(q > 0.5 ? '#12276A' : '#2A1240', 0.5, 0.58); stars(t, 0.4);
      c.save(); c.translate(540, 1120); c.scale(z, z); c.translate(-540, -1120);
      for (const j of [-1, 1]) for (const [dy, a] of [[-150, 0.35], [0, 1], [150, 0.35]]) { c.save(); c.translate(540, 0); c.scale(j, 1);
        wave(385, 760, 1125 + dy, rum(-t + dy, 95 * (a === 1 ? 1 : 0.6)), RD, 10, [0, 0.3], a); c.restore(); }
      head(t, 540, 1120, 1.45, on);
      wave(330, 750, 1125, rum(t, 80 * (1 - q)), q > 0.5 ? CY : RD, 9, [0.05, 0.05]);
      if (t > k) for (const j of [-1, 1]) for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(u * PI) * inn(t, k); c.strokeStyle = CY; c.shadowColor = CY; c.shadowBlur = 24; c.lineWidth = 7;
        c.beginPath(); c.arc(540 + j * 270, 1125, 40 + u * 170, j > 0 ? PI - 0.6 : -0.6, j > 0 ? PI + 0.6 : 0.6); c.stroke(); c.restore(); }
      c.restore();
      pill('réduction de bruit active', 540, 1495, inn(t, 0.7), '#C8D4FF', 40);
      text('Ton casque crée du *silence*|en ajoutant du *son.*', 390, 88, t + 0.35, 0);
    } },
  { sfx: (at) => [[at('micro', 0.7), 'ping'], [at('bosses', 2.9) - 0.1, 'whoosh'], [at('bosses', 2.9), 'blip'], [at('creux', 3.6), 'blip']],
    draw(t, at) {
      bg('#26123F', 0.35, 0.58); stars(t, 0.35);
      const b = at('bosses', 2.9) - 0.35, h = at('creux', 3.6) - 0.1, m = at('micro', 0.7) - 0.1;
      const tt = t < b ? t : b + (1 - Math.exp(-(t - b) * 3)) / 3 + (t - b) * 0.035; // slow motion when the shape is named
      const end = b + 1 / 3, sh = 290 + (tt - end) * 520, X1 = 800, A = 130 + 10 * Math.sin(t * 2), y = 1090; // crest near x = 290 once slowed
      const f = (x) => A * Math.cos((x - sh) * K) * Math.min(1, (X1 - x) / 120 + 0.12);
      c.save(); const z = lp(1.1, 1, eo(pr(t, 0, 1.6))) + t * 0.008; c.translate(540, y); c.scale(z, z); c.translate(-540, -y);
      // ear cup seen from the side
      c.save(); c.translate(1010, y); c.shadowColor = VI; c.shadowBlur = 70; let g = c.createLinearGradient(-200, -340, 160, 340); g.addColorStop(0, '#DCE5FF'); g.addColorStop(0.35, '#7384DA'); g.addColorStop(1, '#1E2263'); c.fillStyle = g; rr(-190, -350, 420, 700, 190); c.fill(); c.shadowBlur = 0;
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 4; c.stroke(); c.fillStyle = '#141A48'; rr(-128, -270, 360, 540, 150); c.fill();
      c.restore();
      const p = inn(t, m); for (let i = 0; i < 3; i++) { const u = (t * 0.9 + i / 3) % 1; c.globalAlpha = (1 - u) * 0.7 * p; c.strokeStyle = CY; c.lineWidth = 5; c.beginPath(); c.arc(822, y, 26 + u * 110, 0, 7); c.stroke(); } c.globalAlpha = 1;
      wave(-60, X1, y, f, RD, 13, [0.12, 0]);
      dot(822, y, 24, t, CY, 0.6 + 0.4 * p);
      c.restore();
      pill('micro', 820, 760, p, CY, 42);
      c.save(); c.globalAlpha = p * 0.7; c.strokeStyle = CY; c.lineWidth = 4; c.setLineDash([10, 10]); c.beginPath(); c.moveTo(822, 826); c.lineTo(822, y - 60); c.stroke(); c.restore();
      const cx = sh, u1 = inn(t, b + 0.3), u2 = inn(t, h);
      const tag = (s, x, yy, dir, u) => { if (!u) return; pill(s, x, yy + dir * 150, u, WH, 46); c.save(); c.globalAlpha = u; c.fillStyle = WH; c.beginPath(); c.moveTo(x - 20, yy + dir * 72); c.lineTo(x + 20, yy + dir * 72); c.lineTo(x, yy + dir * 40); c.fill(); c.restore(); };
      tag('bosse', cx, y - A, -1, u1); tag('creux', cx + 215, y + A, 1, u2);
      text('Son *micro* écoute|le grondement', 370, 90, t, 0.15);
    } },
  { sfx: (at) => [[0.35, 'whoosh'], [at("l'envers", 2) - 0.35, 'riser'], [at("l'envers", 2), 'impact'], [at("l'envers", 2) + 0.05, 'ping']],
    draw(t, at) {
      bg('#121C58', 0.5, 0.58); stars(t, 0.45); const e = at("l'envers", 2) - 0.35, u = eio(pr(t, e, e + 0.7)), o = inn(t, 0.35, 0.7), sh = 150 + t * 60, A = 120;
      const y1 = 880, y2 = lp(880, 1245, o), f = (x) => A * Math.cos((x - sh) * K), v = lp(1, -1, u);
      c.save(); c.translate(540, 1085); c.rotate(-0.02 + t * 0.006); c.scale(1.04 + t * 0.012, 1.04 + t * 0.012); c.translate(-540, -1085);
      c.save(); c.setLineDash([12, 16]); c.lineWidth = 3; c.strokeStyle = 'rgba(200,214,255,.55)'; c.globalAlpha = u; for (let i = -2; i < 7; i++) { const x = sh + i * 215; if (x < 60 || x > 1020) continue; const q = i % 2 ? -1 : 1; c.beginPath(); c.moveTo(x, y1 - q * A + q * 14); c.lineTo(x, y2 + q * A - q * 14); c.stroke(); } c.restore();
      wave(-40, 1120, y1, f, RD, 13, [0.1, 0.1]);
      wave(-40, 1120, y2, (x) => f(x) * v, CY, 13, [0.1, 0.1], o);
      if (u > 0 && u < 1) { c.save(); c.globalAlpha = Math.sin(u * PI) * 0.8; const g = c.createLinearGradient(0, y2 - 200, 0, y2 + 200); g.addColorStop(0, '#3DF5FF00'); g.addColorStop(0.5, '#3DF5FF66'); g.addColorStop(1, '#3DF5FF00'); c.fillStyle = g; c.fillRect(-100, y2 - 200, 1280, 400); c.restore(); }
      c.restore();
      pill('le bruit', 210, 650, inn(t, 0.2), '#FFB3C0', 40); pill('ton casque', 230, 1490, inn(t, 0.7), CY, 40);
      text('Il rejoue la *même* *onde,*|à *l’envers*', 370, 88, t, 0.15);
    } },
  { quiet: true, sfx: (at) => [[at("s'annulent", 2) - 0.05, 'riser'], [at("s'annulent", 2), 'boom'], [at("s'annulent", 2) + 0.05, 'shimmer']],
    draw(t, at) {
      const n = at("s'annulent", 2) - 0.05, m = eio(pr(t, 0.2, n)), u = eo(pr(t, n, n + 0.55)), sh = 150 + t * 60, A = 135 * (1 - u), y = 980;
      bg(u > 0.4 ? '#14307E' : '#1A1650', 0.5, 0.5); stars(t, 0.3 + 0.5 * u);
      const f = (x) => A * Math.cos((x - sh) * K), d = lp(205, 0, m);
      c.save(); c.globalAlpha = 0.16 * m * (1 - u); c.fillStyle = WH; c.beginPath(); for (let x = -40; x <= 1120; x += 8) c.lineTo(x, y - f(x)); for (let x = 1120; x >= -40; x -= 8) c.lineTo(x, y + f(x)); c.fill(); c.restore();
      wave(-40, 1120, y - d, f, RD, 13, [0.1, 0.1], 1 - u); wave(-40, 1120, y + d, (x) => -f(x), CY, 13, [0.1, 0.1], 1 - u);
      if (u) { wave(-40, 1120, y, () => 0, '#F4F8FF', 11, [0.18, 0.18], u);
        const q = pr(t, n, n + 1.1); c.save(); c.globalAlpha = (1 - q) * 0.9; c.strokeStyle = CY; c.lineWidth = 8; c.beginPath(); c.ellipse(540, y, 80 + q * 760, 20 + q * 300, 0, 0, 7); c.stroke();
        for (let i = 0; i < 46; i++) { const a = i * 2.4, r = q * (120 + (i * 53) % 330); c.fillStyle = i % 2 ? CY : RD; c.beginPath(); c.arc((i * 173) % 1080, y + Math.sin(a) * r, 5 * (1 - q) + 1, 0, 7); c.fill(); } c.restore(); }
      if (u) for (let i = 0; i < 4; i++) { const q = ((t - n) * 0.28 + i / 4) % 1; c.save(); c.globalAlpha = Math.sin(q * PI) * 0.4 * pr(t, n + 0.4, n + 1); c.strokeStyle = i % 2 ? VI : CY; c.shadowColor = c.strokeStyle; c.shadowBlur = 20; c.lineWidth = 5; c.beginPath(); c.ellipse(540, y, 120 + q * 620, 14 + q * 230, 0, 0, 7); c.stroke(); c.restore(); } // calm ripples
      if (u) { const x = 540 + Math.sin((t - n) * 1.5) * 380; const g = c.createRadialGradient(x, y, 0, x, y, 190); g.addColorStop(0, '#BFFBFFAA'); g.addColorStop(1, '#3DF5FF00'); c.save(); c.globalAlpha = u; c.fillStyle = g; c.beginPath(); c.ellipse(x, y, 190, 60, 0, 0, 7); c.fill(); c.restore(); }
      // level meter
      const w = inn(t, 0.3); c.save(); c.globalAlpha = w; for (let i = 0; i < 25; i++) { const h = 8 + 170 * (1 - u) * (0.35 + 0.65 * Math.abs(Math.sin(t * 7 + i * 1.7) * Math.cos(t * 3.1 + i * 0.6))); c.fillStyle = u > 0.5 ? CY : RD; c.shadowColor = c.fillStyle; c.shadowBlur = 16; rr(150 + i * 32, 1450 - h, 20, h, 8); c.fill(); } c.restore();
      c.save(); c.globalAlpha = w; c.font = '36px Txt'; c.textAlign = 'center'; c.fillStyle = '#C8D4FF'; c.fillText(u > 0.5 ? 'ce qui arrive à ton oreille : presque rien' : 'ce qui arrive à ton oreille', 540, 1520); c.restore();
      text('Bosse contre creux :|ils *s’annulent*', 370, 92, t, 0.15);
    } },
  { sfx: (at) => [[0.15, 'whoosh'], [at('avion', 1.9), 'ping'], [at('mille', 2.3) + 0.1, 'riser'], [at('soixante-dix-huit', 3.3), 'impact']],
    draw(t, at) {
      bg('#1B1F66', 0.6, 0.45); stars(t * 3, 0.8);
      const cloud = (x, y, s, a) => { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); const g = c.createLinearGradient(0, -80, 0, 60); g.addColorStop(0, '#6C7BE0'); g.addColorStop(1, '#6C7BE000'); c.fillStyle = g; c.beginPath(); c.arc(-110, 0, 60, 0, 7); c.arc(-30, -40, 85, 0, 7); c.arc(70, -15, 70, 0, 7); c.arc(140, 10, 48, 0, 7); c.fill(); c.restore(); };
      for (let i = 0; i < 4; i++) cloud(1300 - ((t * 190 + i * 410) % 1640), 720 + i * 190, 0.9, 0.28);
      const e = eo(pr(t, 0, 1.3)), px = lp(-420, 540, e), py = 1010 + Math.sin(t * 1.7) * 12;
      c.save(); c.translate(px, py); c.rotate(-0.07 + Math.sin(t * 1.1) * 0.012); const z = 1 + t * 0.015; c.scale(z, z);
      for (let i = 0; i < 4; i++) { const q = (t * 1.1 + i / 4) % 1; c.save(); c.globalAlpha = Math.sin(q * PI) * 0.8; c.strokeStyle = RD; c.shadowColor = RD; c.shadowBlur = 20; c.lineWidth = 7; c.beginPath(); c.arc(-40, 128, 50 + q * 190, 0.35, PI - 0.35); c.stroke(); c.restore(); } // engine rumble
      const m = c.createLinearGradient(0, -90, 0, 90); m.addColorStop(0, '#F4F8FF'); m.addColorStop(0.55, '#A9B8F2'); m.addColorStop(1, '#4A56A8');
      c.fillStyle = '#5B6BD0'; c.beginPath(); c.moveTo(-400, -40); c.lineTo(-455, -230); c.lineTo(-375, -230); c.lineTo(-250, -60); c.fill(); // fin
      c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 50; c.shadowOffsetY = 30; c.fillStyle = m; c.beginPath(); c.moveTo(-450, -48); c.quadraticCurveTo(-300, -86, -150, -86); c.lineTo(270, -86); c.quadraticCurveTo(430, -78, 450, 8); c.quadraticCurveTo(420, 74, 270, 80); c.lineTo(-150, 80); c.quadraticCurveTo(-330, 60, -450, -48); c.fill(); c.restore();
      c.fillStyle = '#141A48'; c.beginPath(); c.moveTo(345, -52); c.quadraticCurveTo(405, -45, 420, -12); c.lineTo(350, -12); c.fill();
      const g0 = inn(t, at('avion', 1.9)); for (let i = 0; i < 13; i++) { const hot = i === 8; c.save(); c.fillStyle = hot && g0 ? CY : '#1B2263'; if (hot) { c.shadowColor = CY; c.shadowBlur = 50 * g0; } const k = hot ? 1 + 0.35 * g0 : 1; rr(-232 + i * 42 - 12 * k, -30 - 17 * k, 24 * k, 34 * k, 11 * k); c.fill(); c.restore(); }
      c.fillStyle = '#7888E0'; c.beginPath(); c.moveTo(70, 30); c.lineTo(-190, 190); c.lineTo(-110, 190); c.lineTo(190, 40); c.fill(); // wing
      c.fillStyle = '#DCE5FF'; rr(-95, 92, 150, 72, 34); c.fill(); c.fillStyle = '#141A48'; c.beginPath(); c.ellipse(46, 128, 13, 31, 0, 0, 7); c.fill();
      c.restore();
      for (let i = 0; i < 3; i++) cloud(1400 - ((t * 430 + i * 640) % 1900), 1250 + i * 70, 1.3, 0.3);
      const k0 = at('mille', 2.3) - 0.1, k = inn(t, k0), v = Math.round(lp(1900, 1978, eo(pr(t, k0, at('soixante-dix-huit', 3.3) + 0.15))));
      if (k) { card(240, 1290, 600, 250, k); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '130px Blk'; c.fillStyle = CY; c.shadowColor = CY; c.shadowBlur = 34; c.fillText(v, 540, 1390); c.shadowBlur = 0; c.font = '38px Txt'; c.fillStyle = WH; c.fillText('vol Zurich – Boston', 540, 1493); c.restore(); }
      text('Amar Bose imagine le sien|*en* *plein* *vol*', 370, 82, t, 0.15);
    } },
  { sfx: (at) => [[at('voix', 0.4), 'blip'], [at('voix', 0.4) + 0.5, 'blip'], [at('encore', 1.6), 'blip'], [at('courage', 2.4), 'ping'], [at('famille', 3.9), 'fall']],
    draw(t, at) {
      bg('#241552', 0.5, 0.58); stars(t, 0.4); const v = at('voix', 0.4) - 0.1, k = at('courage', 2.4) - 0.1;
      const y = 1190; c.save(); const z = lp(1.08, 1, eo(pr(t, 0, 1.2))) + t * 0.008; c.translate(540, y); c.scale(z, z); c.translate(-540, -y);
      for (const j of [-1, 1]) { c.save(); c.translate(540, 0); c.scale(j, 1); wave(300, 640, y + 60, (x) => 55 * Math.sin(x * 0.03 + t * 7) * pr(x, 290, 420), RD, 9, [0.05, 0.3], 0.6); c.restore(); }
      head(t, 540, y, 1.15, 0.8);
      wave(170, 910, y - 40, (x) => 34 * Math.sin(x * 0.13 - t * 22) * (0.55 + 0.45 * Math.sin(x * 0.017 - t * 5)), '#B79CFF', 7, [0.12, 0.12], inn(t, v));
      c.restore();
      const bub = (s, x, yy, t0, dir, rot) => { const u = bk(pr(t, t0, t0 + 0.4)); if (t < t0) return; c.save(); c.translate(x, yy + Math.sin(t * 2.2 + x) * 9); c.rotate(rot + Math.sin(t * 1.6 + yy) * 0.015); c.scale(u, u); c.font = '42px Bld'; const w = c.measureText(s).width + 70;
        c.fillStyle = '#F4F8FF'; c.shadowColor = VI; c.shadowBlur = 45; rr(-w / 2, -52, w, 104, 40); c.fill(); c.shadowBlur = 0; c.beginPath(); c.moveTo(dir * 40, 44); c.lineTo(dir * 95, 100); c.lineTo(dir * 92, 40); c.fill(); c.fillStyle = '#1A1650'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, 3); c.restore(); };
      bub('Alors, le travail ?', 290, 740, v + 0.1, 1, -0.05); bub('Tu reprends du gratin ?', 760, 860, v + 0.75, -1, 0.04);
      bub('Et à quand les enfants ?', 330, 1480, at('encore', 1.6), 1, 0.03); bub('Tu m’écoutes ?', 850, 1400, at('repas', 3.3) - 0.1, -1, -0.05);
      text('Les *voix* passent encore|en partie', 370, 86, t, 0.15, { a: 1 - pr(t, k - 0.15, k + 0.1) }); if (t > k) text('Courage pour le|*repas* *de* *famille*', 370, 92, t, k + 0.05);
    } },
  { draw: outro },
];
})();
