// Video 8: a capacitive touchscreen ignores an ordinary glove but accepts a sausage.
(() => {
const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const inn = (t, a, l = 0.45) => eo(pr(t, a, a + l)), out = (t, a, l = 0.3) => 1 - pr(t, a, a + l);
const rnd = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const INK = '#0A0E2C', LV = '#C3AEFF';
const say = (s, x, y, sz, col, a = 1, f = 'Bld') => { c.save(); c.globalAlpha *= a; c.font = `${sz}px ${f}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
const pill = (s, x, y, u, col = WH, sz = 42) => { if (!u) return; c.save(); c.font = `${sz}px Bld`; const w = c.measureText(s).width + 76; c.restore(); card(x - w / 2, y - 56, w, 112, u); say(s, x, y + 3, sz, col); c.restore(); };
const ring = (x, y, q, col, n = 3) => { if (q < 0) return; for (let i = 0; i < n; i++) { const u = pr(q, i * 0.13, i * 0.13 + 0.8); if (!u || u >= 1) continue; c.save(); c.globalAlpha = 1 - u; c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 30; c.lineWidth = 9 * (1 - u) + 2; c.beginPath(); c.arc(x, y, 30 + eo(u) * 190, 0, 7); c.stroke(); c.restore(); } };
// tap(t, t0): 0 = lifted, 1 = in contact
const tap = (t, t0) => (t < t0 - 0.3 || t > t0 + 0.4 ? 0 : t < t0 ? eio(pr(t, t0 - 0.3, t0)) : 1 - eio(pr(t, t0 + 0.08, t0 + 0.4)));

// ---- pointers, tip at (0,0), body going up
function finger(w = 170, L = 900) { const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#B9684E'); g.addColorStop(0.35, '#FFC6A3'); g.addColorStop(0.65, '#F2A27F'); g.addColorStop(1, '#8E4636'); c.fillStyle = g; c.beginPath(); c.roundRect(-w / 2, -L, w, L, [0, 0, w / 2, w / 2]); c.fill(); c.strokeStyle = 'rgba(120,50,40,.45)'; c.lineWidth = 5; for (const y of [-330, -350, -368]) { c.beginPath(); c.moveTo(-w * 0.36, y); c.quadraticCurveTo(0, y + 16, w * 0.36, y); c.stroke(); }
  c.fillStyle = 'rgba(236,150,128,.9)'; rr(-w * 0.29, -w * 0.98, w * 0.58, w * 0.74, w * 0.27); c.fill(); }
function glove(w = 220, L = 900, a = 1) { c.save(); c.beginPath(); c.roundRect(-w / 2, -L, w, L, [0, 0, w / 2, w / 2]); const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#3B2A9A'); g.addColorStop(0.4, '#8F78FF'); g.addColorStop(1, '#2B1D78'); c.globalAlpha *= a; c.fillStyle = g; c.fill(); c.clip(); c.strokeStyle = 'rgba(230,222,255,.42)'; c.lineWidth = 6; c.lineCap = 'round'; const s = w / 8;
  for (let x = -w / 2; x <= w / 2; x += s) for (let y = -L; y < 10; y += 26) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + s / 2, y + 15); c.lineTo(x + s, y); c.stroke(); } c.fillStyle = 'rgba(255,77,106,.85)'; c.fillRect(-w / 2, -430, w, 46); c.fillStyle = 'rgba(244,248,255,.85)'; c.fillRect(-w / 2, -384, w, 18); c.restore(); }
function sausage(w = 170, L = 640) { c.save(); const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#8E2A20'); g.addColorStop(0.35, '#FF8A63'); g.addColorStop(0.6, '#E35B3F'); g.addColorStop(1, '#6E1B16'); c.fillStyle = '#A8382A'; c.beginPath(); c.moveTo(-14, -L + 6); c.lineTo(-34, -L - 50); c.lineTo(34, -L - 50); c.lineTo(14, -L + 6); c.fill(); c.shadowColor = 'rgba(255,110,70,.6)'; c.shadowBlur = 40; c.fillStyle = g; rr(-w / 2, -L, w, L, w / 2); c.fill(); c.shadowBlur = 0;
  c.save(); rr(-w / 2, -L, w, L, w / 2); c.clip(); c.strokeStyle = 'rgba(70,14,10,.55)'; c.lineWidth = 15; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const y = -L + 130 + i * 115; c.beginPath(); c.moveTo(-w * 0.3, y + 26); c.lineTo(w * 0.34, y - 26); c.stroke(); } c.restore();
  c.strokeStyle = 'rgba(255,240,225,.75)'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(-w * 0.27, -L + 90); c.lineTo(-w * 0.27, -110); c.stroke(); c.restore(); }
const at2 = (x, y, r, s, fn) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); fn(); c.restore(); };
// phone centred on (0,0), screen content drawn by fn clipped to the screen
function phone(w, h, fn, glow = 0.4, col = CY) { c.save(); c.shadowColor = col; c.shadowBlur = 40 + 80 * glow; const g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, '#93A6E8'); g.addColorStop(0.5, '#2A3472'); g.addColorStop(1, '#6F82CC'); c.fillStyle = g; rr(-w / 2, -h / 2, w, h, 76); c.fill(); c.shadowBlur = 0; c.fillStyle = '#05081C'; rr(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 66); c.fill(); c.save(); rr(-w / 2 + 20, -h / 2 + 20, w - 40, h - 40, 58); c.clip(); fn(); c.restore(); c.fillStyle = '#05081C'; rr(-62, -h / 2 + 38, 124, 32, 16); c.fill(); c.restore(); }

// ---- side view: field lines between an emitter and a receiver, under the glass
const TX = [300, 1235], RX = [780, 1235], GY = 1090; // GY = top of the glass
const qd = (p, u) => { const v = 1 - u; return [v * v * p[0][0] + 2 * v * u * p[1][0] + u * u * p[2][0], v * v * p[0][1] + 2 * v * u * p[1][1] + u * u * p[2][1]]; };
function field(t, steal, tipY, nSteal = 5) { const N = 9; c.save(); c.lineCap = 'round';
  for (let k = 0; k < N; k++) { const hh = 90 + k * 82, can = k >= N - nSteal, s = can ? steal : 0, side = (k - (N - nSteal / 2)) * 26, w = Math.sin(t * 2 + k) * 8; const p = [TX, [lp(540, 420, s), lp(TX[1] - hh * 1.55 + w, tipY + 20, s)], [lp(RX[0], 540 + side, s), lp(RX[1], tipY - 6 - Math.abs(side) * 0.25, s)]];
    c.strokeStyle = s > 0.5 ? '#FFB48F' : CY; c.globalAlpha = 0.5; c.shadowColor = c.strokeStyle; c.shadowBlur = 16; c.lineWidth = 5; c.beginPath(); c.moveTo(...p[0]); c.quadraticCurveTo(...p[1], ...p[2]); c.stroke();
    c.globalAlpha = 1; c.fillStyle = '#EFFFFF'; for (let j = 0; j < 3; j++) { const [x, y] = qd(p, (t * 0.55 + j / 3 + k * 0.13) % 1); c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); } } c.restore(); }
function slab(t) { c.save(); const g = c.createLinearGradient(0, GY, 0, GY + 100); g.addColorStop(0, 'rgba(190,230,255,.6)'); g.addColorStop(1, 'rgba(90,130,255,.2)'); c.fillStyle = g; c.fillRect(-60, GY, W + 120, 100); c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(-60, GY - 3, W + 120, 5); const sx = ((t * 260) % 1500) - 200; const h = c.createLinearGradient(sx, 0, sx + 220, 0); h.addColorStop(0, 'rgba(255,255,255,0)'); h.addColorStop(0.5, 'rgba(255,255,255,.35)'); h.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = h; c.fillRect(-60, GY, W + 120, 100); say('verre', 150, GY + 52, 36, 'rgba(244,248,255,.85)');
  for (const [p, col, n] of [[TX, CY, 'émet'], [RX, LV, 'reçoit']]) { c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 34; rr(p[0] - 95, p[1] - 14, 190, 32, 14); c.fill(); c.shadowBlur = 0; say(n, p[0], p[1] + 58, 38, col); } c.restore(); }
function gauge(v, a, col, th) { card(130, 1380, 820, 170, a); say('signal reçu (schéma)', 370, 1428, 36, 'rgba(244,248,255,.85)'); if (th) say('seuil', 180 + 720 * th, 1428, 34, WH);  c.fillStyle = 'rgba(244,248,255,.14)'; rr(180, 1474, 720, 38, 19); c.fill(); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 24; rr(180, 1474, 720 * v, 38, 19); c.fill(); c.shadowBlur = 0; if (th) { c.fillStyle = WH; c.fillRect(180 + 720 * th - 3, 1460, 6, 66); } c.restore(); }

window.SCENES = [
  { sfx: [[0.55, 'tock'], [0.6, 'alert'], [1.15, 'tock'], [1.2, 'alert'], [1.7, 'whoosh'], [2.4, 'impact'], [2.45, 'ping'], [2.55, 'shimmer']],
    draw(t) {
      const ok = t > 2.4, q = t - 2.4, p = Math.max(tap(t, 0.55), tap(t, 1.15)), ps = tap(t, 2.4), bad = Math.max(t > 0.55 ? Math.exp(-(t - 0.55) * 4) : 0, t > 1.15 ? Math.exp(-(t - 1.15) * 4) : 0); bg(ok ? '#0F4A6E' : '#3A1550', 0.5, 0.58); stars(t, 0.5);
      c.save(); c.translate(540, 1110); const z = lp(1.12, 1, eo(pr(t, 0, 1))) + t * 0.01 + (ok ? 0.05 * Math.exp(-q * 4) : 0); c.scale(z, z); c.rotate(-0.04 + Math.sin(t * 1.2) * 0.012);
      phone(520, 900, () => { const g = c.createLinearGradient(0, -450, 0, 450); g.addColorStop(0, ok ? '#1FA8D8' : '#241A66'); g.addColorStop(1, ok ? '#4B2FD0' : '#0C1030'); c.fillStyle = g; c.fillRect(-260, -450, 520, 900); if (bad > 0.02) { c.fillStyle = `rgba(255,77,106,${bad * 0.45})`; c.fillRect(-260, -450, 520, 900); }
        if (!ok) { say('09:41', 0, -250, 130, WH, 1, 'Blk'); c.strokeStyle = 'rgba(244,248,255,.8)'; c.lineWidth = 6; c.beginPath(); c.arc(0, 90, 92 + Math.sin(t * 5) * 5, 0, 7); c.stroke(); say('ouvrir', 0, 93, 44, WH); }
        else { ring(0, 90, q, '#FFFFFF', 4); for (let i = 0; i < 16; i++) { const x = (i % 4 - 1.5) * 112, y = -240 + Math.floor(i / 4) * 130, u = bk(pr(q, 0.08 + Math.hypot(x, y - 90) / 1100, 0.45 + Math.hypot(x, y - 90) / 1100)); if (u <= 0) continue; at2(x, y + Math.sin(t * 2 + i) * 4, 0, u, () => { c.fillStyle = ['#FF7A9A', '#FFD166', '#4DFFA0', '#F4F8FF', '#7FE9FF', '#C3AEFF'][i * 5 % 6]; rr(-42, -42, 84, 84, 24); c.fill(); }); } } }, ok ? 1 : 0.2, ok ? CY : RD);
      ring(0, 90, t - 0.55, RD, 1); ring(0, 90, t - 1.15, RD, 1);
      const go = 1 - eio(pr(t, 1.45, 1.9)), si = eo(pr(t, 1.7, 2.15)); if (go > 0) at2(30 + (1 - go) * 700, 100 + (1 - p) * 120 + (1 - go) * 500, 2.5, 1, () => glove(200, 900)); if (si > 0) at2(30 + (1 - si) * 800, 100 + (1 - ps) * (ok ? 175 : 130) + (1 - si) * 500, 2.45 + Math.sin(t * 3) * 0.02, 1, () => sausage(160, 640)); c.restore();
      const g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#04050A'); g.addColorStop(0.75, 'rgba(4,5,10,.9)'); g.addColorStop(1, 'rgba(4,5,10,0)'); c.fillStyle = g; c.fillRect(-60, -60, W + 120, 700);
      text('Ton écran ignore ton gant|mais pas une *saucisse*', 380, 94, t + 0.4, 0);
    } },
  { sfx: [[0.3, 'whoosh'], [1, 'riser'], [1.1, 'impact'], [1.6, 'tick'], [1.9, 'tick'], [2.2, 'tick'], [2.5, 'shimmer']],
    draw(t) {
      bg('#132A7A', 0.5, 0.58); stars(t, 0.5); const lift = eio(pr(t, 0.6, 1.7)), on = inn(t, 1.1, 0.8), z = lp(0.9, 1, eo(pr(t, 0, 1.2))) + t * 0.008, a = -0.62 + t * 0.045, ca = Math.cos(a), sa = Math.sin(a);
      const P = (u, v, h) => { const x = u * 300, y = v * 470; return [540 + (x * ca - y * sa) * z * 0.98, 1190 + ((x * sa + y * ca) * 0.5 - h) * z]; };
      const quad = (h, fill, st, lw = 4) => { c.beginPath(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v], i) => c[i ? 'lineTo' : 'moveTo'](...P(u, v, h))); c.closePath(); c.fillStyle = fill; c.fill(); c.strokeStyle = st; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); };
      c.save(); c.shadowColor = 'rgba(40,90,255,.7)'; c.shadowBlur = 70; quad(-60 - lift * 110, '#1B2566', '#8FA4F0', 8); c.shadowBlur = 0; quad(-20 - lift * 70, '#0A1034', '#5165C0', 5);
      const h0 = lift * 10; for (let i = 0; i < 9; i++) { const u = -0.9 + i * 0.225, w = (t * 0.7 + i * 0.11) % 1; c.globalAlpha = 0.25 + 0.6 * on; c.strokeStyle = CY; c.shadowColor = CY; c.shadowBlur = 18 * on; c.lineWidth = 5; c.beginPath(); c.moveTo(...P(u, -0.96, h0)); c.lineTo(...P(u, 0.96, h0)); c.stroke(); if (on > 0.1) { c.fillStyle = '#fff'; c.globalAlpha = on; c.beginPath(); c.arc(...P(u, -0.96 + 1.92 * w, h0), 9, 0, 7); c.fill(); } }
      for (let i = 0; i < 13; i++) { const v = -0.92 + i * 0.153; c.globalAlpha = 0.25 + 0.55 * on; c.strokeStyle = LV; c.shadowColor = VI; c.shadowBlur = 18 * on; c.lineWidth = 5; c.beginPath(); c.moveTo(...P(-0.96, v, h0 - 14)); c.lineTo(...P(0.96, v, h0 - 14)); c.stroke(); }
      if (on) for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { const u = -0.9 + i * 0.225, v = -0.84 + j * 0.306, b = 0.5 + 0.5 * Math.sin(t * 4 - i * 0.6 - j * 0.8), A = P(u, v, h0), B = P(u + 0.15, v + 0.1, h0), M0 = P(u + 0.07, v + 0.05, h0 + 60 + 80 * b); c.globalAlpha = on * (0.25 + 0.6 * b); c.strokeStyle = '#9FFBFF'; c.lineWidth = 3; c.beginPath(); c.moveTo(...A); c.quadraticCurveTo(...M0, ...B); c.stroke(); } c.shadowBlur = 0; c.globalAlpha = 1;
      const gh = 20 + lift * 270; quad(gh, 'rgba(160,205,255,.17)', 'rgba(225,242,255,.95)', 7); const s = ((t * 0.5) % 1.6) - 0.3; c.save(); c.beginPath(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v], i) => c[i ? 'lineTo' : 'moveTo'](...P(u, v, gh))); c.closePath(); c.clip(); c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); [[-1, s * 2 - 1.3], [1, s * 2 - 1.6], [1, s * 2 - 1.3], [-1, s * 2 - 1]].forEach(([u, v], i) => c[i ? 'lineTo' : 'moveTo'](...P(u, v, gh))); c.fill(); c.restore(); c.restore();
      pill('verre', 200, 800, inn(t, 1.5), WH, 38); pill('grille transparente', 760, 1500, inn(t, 1.9), CY, 38); text('Sous le verre, une grille|crée un *champ* *électrique*', 370, 88, t, 0.15);
    } },
  { sfx: [[0.3, 'whoosh'], [1.6, 'riser'], [1.7, 'impact'], [1.8, 'shimmer'], [2.6, 'blip']],
    draw(t) {
      const d = eio(pr(t, 0.7, 1.7)), s = eo(pr(t, 1.55, 2.4)), tip = lp(700, GY - 2, d) + Math.sin(t * 3) * 3 * (1 - d); bg('#3A1F6A', 0.5, 0.5); stars(t, 0.4); c.save(); c.translate(540, 1080); const z = 1 + t * 0.012; c.scale(z, z); c.translate(-540, -1080);
      slab(t); at2(540, tip, 0, 1.15, () => finger(175, 700)); field(t, s, tip); if (s > 0.05) { c.save(); c.globalAlpha = s * (0.5 + 0.3 * Math.sin(t * 6)); const g = c.createRadialGradient(540, tip - 20, 0, 540, tip - 20, 170); g.addColorStop(0, 'rgba(255,190,140,.95)'); g.addColorStop(1, 'rgba(255,140,90,0)'); c.fillStyle = g; c.fillRect(340, tip - 200, 400, 400); c.restore(); } ring(540, GY, t - 1.7, '#FFB48F', 2); c.restore();
      c.save(); const g = c.createLinearGradient(0, 0, 0, 680); g.addColorStop(0, '#04050A'); g.addColorStop(0.8, 'rgba(4,5,10,.92)'); g.addColorStop(1, 'rgba(4,5,10,0)'); c.fillStyle = g; c.fillRect(-60, -60, W + 120, 740); c.restore();
      gauge(1 - 0.35 * s, inn(t, 0.4), s > 0.3 ? '#FFB48F' : CY, 0.8); text('Ton doigt *conduit* :|il en détourne une partie', 370, 88, t, 0.15, { h: '#FFB48F' });
    } },
  { sfx: [[0.3, 'whoosh'], [0.9, 'impact'], [1, 'ping'], [2, 'blip'], [2.6, 'blip'], [3.2, 'blip'], [3.6, 'shimmer']],
    draw(t) {
      bg('#0F3A6E', 0.5, 0.58); stars(t, 0.5); const dn = eio(pr(t, 0.35, 0.95)), m = eio(pr(t, 1.6, 3.5)), fu = lp(-0.45, 0.42, m), fv = lp(0.3, -0.25, m) + Math.sin(m * PI) * 0.35, z = lp(1.12, 1, eo(pr(t, 0, 1.2))) + t * 0.006, a = -0.55 + t * 0.04, ca = Math.cos(a), sa = Math.sin(a);
      const P = (u, v, h) => { const x = u * 330, y = v * 440; return [540 + (x * ca - y * sa) * z * 1.05, 1080 + ((x * sa + y * ca) * 0.55 - h) * z]; };
      const dip = (u, v) => { const r = ((u - fu) ** 2 + ((v - fv) * 1.33) ** 2) / 0.045; return dn * Math.exp(-r); }, H1 = (u, v) => -190 * dip(u, v) + 9 * Math.sin(t * 3 + u * 6 + v * 5) * (1 - dip(u, v)); c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
      const seg = (u0, v0, u1, v1) => { const k = dip((u0 + u1) / 2, (v0 + v1) / 2); c.strokeStyle = k > 0.12 ? `rgba(255,${Math.round(210 - 90 * k)},${Math.round(200 - 90 * k)},1)` : 'rgba(61,245,255,.62)'; c.lineWidth = 3.5 + 4 * k; c.beginPath(); c.moveTo(...P(u0, v0, H1(u0, v0))); c.lineTo(...P(u1, v1, H1(u1, v1))); c.stroke(); };
      c.shadowColor = CY; c.shadowBlur = 8; const S = 20; for (let i = 0; i <= S; i++) for (let j = 0; j < S; j++) { const u = -1 + 2 * i / S, v = -1 + 2 * j / S, e = 2 / S; seg(u, v, u, v + e); seg(v, u, v + e, u); } c.shadowBlur = 0;
      const F = P(fu, fv, 0), D = P(fu, fv, -190 * dn); if (dn > 0.3) { c.setLineDash([16, 14]); c.lineDashOffset = -t * 60; c.strokeStyle = '#fff'; c.globalAlpha = 0.85; c.lineWidth = 5; for (const [A, B] of [[P(fu, 1, 0), F], [P(-1, fv, 0), F]]) { c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1; } c.restore();
      dot(D[0], D[1], 22, t, '#FF8F6B', dn); at2(F[0], F[1] + 45 - (1 - dn) * 260, 0.3, 0.72, () => { c.globalAlpha = 0.93; finger(170, 560); });
      const cx = Math.round(1 + (fu + 1) / 2 * 19), cy = Math.round(1 + (1 - (fv + 1) / 2) * 29); pill(`colonne ${cx}  ·  ligne ${cy}`, 540, 1500, inn(t, 1), WH, 46); text('L’écran repère le *creux* :|il sait où tu touches', 370, 88, t, 0.15, { h: '#FFB48F' });
    } },
  { sfx: [[0.3, 'whoosh'], [1.5, 'tock'], [2.3, 'alert'], [2.6, 'boom']],
    draw(t) {
      const d = eio(pr(t, 0.6, 1.5)), s = eo(pr(t, 1.45, 2.1)), no = inn(t, 2.55, 0.3), gy = lp(730, GY - 2, d), tip = gy - 78; bg(no > 0.5 ? '#4A1238' : '#241A66', 0.5, 0.5); stars(t, 0.4); c.save(); const sh = t > 2.55 ? Math.exp(-(t - 2.55) * 6) * 18 : 0; c.translate(Math.sin(t * 90) * sh, 0); c.translate(540, 1080); const z = 1 + t * 0.012; c.scale(z, z); c.translate(-540, -1080);
      slab(t); at2(540, tip, 0, 1.05, () => finger(165, 700)); at2(540, gy, 0, 1.15, () => { glove(270, 700, 0.5); c.strokeStyle = LV; c.shadowColor = VI; c.shadowBlur = 26; c.lineWidth = 9; c.beginPath(); c.roundRect(-135, -700, 270, 700, [0, 0, 135, 135]); c.stroke(); }); field(t, s * 0.96, gy, 1); c.save(); c.globalAlpha = s; c.strokeStyle = WH; c.lineWidth = 5; c.beginPath(); c.moveTo(735, tip); c.lineTo(765, tip); c.moveTo(750, tip); c.lineTo(750, gy); c.moveTo(735, gy); c.lineTo(765, gy); c.stroke(); c.restore(); c.restore();
      const g = c.createLinearGradient(0, 0, 0, 680); g.addColorStop(0, '#04050A'); g.addColorStop(0.8, 'rgba(4,5,10,.92)'); g.addColorStop(1, 'rgba(4,5,10,0)'); c.fillStyle = g; c.fillRect(-60, -60, W + 120, 740);
      gauge(1 - 0.04 * s - 0.006 * Math.sin(t * 9) * s, inn(t, 0.4), CY, 0.8); pill('isolant', 860, 960, inn(t, 1.9), LV, 38);
      if (no) { const k = lp(2, 1, no); c.save(); c.translate(540, 790); c.rotate(-0.07); c.scale(k, k); c.globalAlpha = no; c.fillStyle = 'rgba(40,6,22,.9)'; c.strokeStyle = RD; c.shadowColor = RD; c.shadowBlur = 40; c.lineWidth = 11; rr(-270, -76, 540, 152, 28); c.fill(); c.stroke(); c.shadowBlur = 14; say('IGNORÉ', 0, 5, 104, RD, 1, 'Blk'); c.restore(); }
      text('Le gant *isole* :|le signal bouge à peine', 370, 90, t, 0.15, { h: LV });
    } },
  { sfx: [[0.3, 'whoosh'], ...[...Array(8)].map((_, i) => [1 + i * 0.32, i % 2 ? 'tock' : 'tick']), [3.75, 'ping'], [3.8, 'impact'], [3.9, 'shimmer']],
    draw(t) {
      const MSG = 'on mange ?', K = [[-90, 250], [95, 330], [-160, 330], [60, 250], [150, 410], [-60, 410], [170, 250], [20, 330]], n = Math.max(0, Math.min(10, Math.floor((t - 1) / 0.256) + 1)), sent = t > 3.75, q = t - 3.75; bg('#1A4A9A', 0.5, 0.5); stars(t, 0.3);
      c.save(); c.translate(540, 1130); const z = lp(1.1, 1, eo(pr(t, 0, 1.2))) + t * 0.008; c.scale(z, z); c.rotate(0.03 + Math.sin(t) * 0.012);
      phone(560, 960, () => { const g = c.createLinearGradient(0, -480, 0, 480); g.addColorStop(0, '#16307E'); g.addColorStop(1, '#0B1238'); c.fillStyle = g; c.fillRect(-280, -480, 560, 960); say('Minji', 0, -375, 44, WH);
        c.fillStyle = 'rgba(244,248,255,.16)'; rr(-245, -315, 360, 92, 40); c.fill(); say('T’as froid ?', -66, -266, 42, WH); if (sent) { const u = bk(pr(q, 0, 0.35)); at2(90, -120 , 0, u, () => { c.fillStyle = CY; c.shadowColor = CY; c.shadowBlur = 40; rr(-155, -48, 310, 96, 42); c.fill(); c.shadowBlur = 0; say(MSG, 0, 3, 48, INK); }); }
        c.fillStyle = 'rgba(244,248,255,.12)'; rr(-245, 80, 490, 88, 44); c.fill(); if (!sent) { const s = MSG.slice(0, n); c.font = '46px Bld'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = WH; c.fillText(s, -212, 127); const cw = c.measureText(s).width; if (Math.sin(t * 10) > 0) { c.fillStyle = CY; c.fillRect(-206 + cw, 104, 5, 46); } } else say('envoyé', 0, 127, 42, CY);
        for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = (i - 4) * 57, y = 250 + r * 80; let p = 0; K.forEach(([a, b], j) => { const e = t - 1 - j * 0.32; if (e > 0 && b === y && Math.abs(a - x) < 29) p = Math.max(p, Math.exp(-e * 6)); }); c.fillStyle = p > 0.1 ? CY : 'rgba(210,222,255,.28)'; rr(x - 24, y - 32, 48, 64, 12); c.fill(); } }, sent ? 1 : 0.5);
      let i = Math.max(0, Math.min(7, Math.floor((t - 0.84) / 0.32))), u = eio(pr(t, 0.84 + i * 0.32, 1 + i * 0.32)), A = K[Math.max(0, i - 1)], B = K[i], en = eo(pr(t, 0.3, 0.85)), ex = pr(t, 3.7, 4.2), hop = Math.sin(u * PI) * 46; if (t < 0.84) u = 0; K.forEach(([x, y], j) => ring(x, y, t - 1 - j * 0.32, CY, 1));
      at2(lp(A[0], B[0], u) + (1 - en) * 600 + ex * 60, lp(A[1], B[1], u) + (1 - en) * 500 + hop + ex * 110, 2.55 + Math.sin(t * 4) * 0.02, 0.95, () => sausage(140, 600)); c.restore();
      c.fillStyle = '#fff'; for (let k = 0; k < 90; k++) { const s = 0.4 + rnd(k) * 0.9, y = (rnd(k, 2) * 1900 + t * 170 * s) % 1960 - 20, x = rnd(k, 3) * W + Math.sin(t * 1.2 + k) * 34; c.globalAlpha = (0.35 + 0.5 * rnd(k, 4)) * (y < 620 ? 0.35 : 1); c.beginPath(); c.arc(x, y, 3 + 6 * s, 0, 7); c.fill(); } c.globalAlpha = 1;
      text('Corée du Sud, hiver *2010* :|la saucisse remplace le doigt', 370, 84, t, 0.15);
    } },
  { draw: outro },
];
})();
