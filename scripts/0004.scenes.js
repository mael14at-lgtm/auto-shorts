// Video 4: a damaged QR code still works, thanks to error correction. The code drawn here is real (version 2, level H).
(() => {
const QR = ["1111111010101100001111111", "1000001011101110101000001", "1011101010110010001011101", "1011101001000010101011101", "1011101001010110001011101", "1000001011001110001000001", "1111111010101010101111111", "0000000010101001100000000", "0011101010011101011100111", "0011110001001010110100011", "0010001111010110110101101", "1111000111101110000010110", "1001001011011101011110000", "1110000111100001000101000", "1011111011000101000100011", "1010010101111111101000010", "1011011111011000111110110", "0000000010000000100011001", "1111111000110100101010111", "1000001001101010100011000", "1011101010001011111111000", "1011101010011010110011001", "1011101010000010011100001", "1000001001110011100010100", "1111111001101011100111001"];
// which of the 44 blocks (codewords) each module belongs to: A-P = message, Q-Z and a-r = rescue data, . = fixed pattern
const CW = [".........feeeTSSS........", ".........ffeeTTSS........", ".........ffeeTTSS........", ".........ffedTTSR........", ".........gfddUTRR........", ".........ggddUURR........", ".........................", ".........ggddUURR........", ".........ggdcUURQ........", "rqqqnm.mmhgccVUQQKKKKEEDD", "rrqqnn.mmhhccVVQQLLKKEEDD", "rrqqnn.mmhhccVVQQLLKKEEDD", "rrqpnn.mlhhcbVVQPLLJJEEDD", "-rppon.llihbbWVPPLLJJFFCC", "--ppoo.lliibbWWPPMMJJFFCC", "--ppoo.lliibbWWPPMMJJFFCC", "--pooo.lkiibaWWP.....FFCC", ".........jiaaXWO.....GGBB", ".........jjaaXXO.....GGBB", ".........jjaaXXO.....GGBB", ".........jjaZXXO.....GGBB", ".........kjZZYXOOMMIIHHAA", ".........kkZZYYOOMMIIHHAA", ".........kkZZYYNNNNIIHHAA", ".........kkZYYYNNNNIIHHAA"];
const N = 25, LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', on = (r, k) => QR[r][k] === '1', kind = (r, k) => { const i = LET.indexOf(CW[r][k]); return i < 0 ? 'f' : i < 16 ? 'd' : 'e'; };
const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const inn = (t, a, l = 0.45) => eo(pr(t, a, a + l)), rnd = (r, k) => { const v = Math.sin(r * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const pill = (s, x, y, u, col = WH, sz = 42) => {
  if (!u) return; c.save(); c.font = `${sz}px Bld`; const w = c.measureText(s).width + 76; c.restore();
  card(x - w / 2, y - 56, w, 112, u); c.fillStyle = col; c.font = `${sz}px Bld`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + 3); c.restore();
};
const each = (fn) => { for (let r = 0; r < N; r++) for (let k = 0; k < N; k++) fn(r, k, on(r, k)); };
const INK = '#0A0E2C', PAPER = '#F4F8FF';
// printed code, centred on (0,0), s = module size
function plate(s, a = 1, dim = 0) {
  c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(61,150,255,.55)'; c.shadowBlur = 80; c.fillStyle = PAPER; rr(-16.5 * s, -16.5 * s, 33 * s, 33 * s, 2 * s); c.fill(); c.shadowBlur = 0;
  c.fillStyle = INK; each((r, k, v) => { if (!v) return; c.globalAlpha = a * (kind(r, k) === 'f' && ((r < 7 && (k < 7 || k > 17)) || (r > 17 && k < 7)) ? 1 : 1 - dim); c.fillRect((k - 12.5) * s, (r - 12.5) * s, s + 0.6, s + 0.6); }); c.restore();
}
// torn-off area at the bottom: checked with two QR readers, the code still decodes
const HOLE = []; for (let r = 0; r < N; r++) for (let k = 0; k < N; k++) if (Math.hypot(r - 23, (k - 14) * 0.95) < 5.5 + 1.2 * Math.sin(r * 2.1 + k * 1.3)) HOLE.push([r, k]);
function cells(list, s, u, t) { // holes with a red burning edge
  c.save(); for (const [r, k] of list) { c.fillStyle = '#0B0D22'; c.fillRect((k - 12.5) * s - 0.5, (r - 12.5) * s - 0.5, s + 1, s + 1); }
  c.globalAlpha = u * (0.75 + 0.25 * Math.sin(t * 6)); c.strokeStyle = RD; c.lineWidth = 5; c.shadowColor = RD; c.shadowBlur = 24; const set = new Set(list.map(String)); c.beginPath();
  for (const [r, k] of list) { const x = (k - 12.5) * s, y = (r - 12.5) * s; if (!set.has(`${r - 1},${k}`)) { c.moveTo(x, y); c.lineTo(x + s, y); } if (!set.has(`${r + 1},${k}`)) { c.moveTo(x, y + s); c.lineTo(x + s, y + s); } if (!set.has(`${r},${k - 1}`)) { c.moveTo(x, y); c.lineTo(x, y + s); } if (k < 28 && !set.has(`${r},${k + 1}`)) { c.moveTo(x + s, y); c.lineTo(x + s, y + s); } }
  c.stroke(); c.restore();
}
function brackets(h, u, t, col = CY) { // scanner corners, half size h
  if (!u) return; const q = h + (1 - u) * 160 + Math.sin(t * 4) * 5; c.save(); c.globalAlpha = u; c.strokeStyle = col; c.lineWidth = 13; c.lineCap = c.lineJoin = 'round'; c.shadowColor = col; c.shadowBlur = 34;
  for (const a of [-1, 1]) for (const b of [-1, 1]) { c.beginPath(); c.moveTo(a * q, b * (q - 95)); c.lineTo(a * q, b * q); c.lineTo(a * (q - 95), b * q); c.stroke(); } c.restore();
}
function beam(h, u) { if (u <= 0 || u >= 1) return; const y = lp(-h, h, u), g = c.createLinearGradient(0, y - 150, 0, y); g.addColorStop(0, '#3DF5FF00'); g.addColorStop(1, '#3DF5FF77'); c.save(); c.fillStyle = g; c.fillRect(-h, Math.max(-h, y - 150), 2 * h, Math.min(150, y + h)); c.fillStyle = CY; c.shadowColor = CY; c.shadowBlur = 30; c.fillRect(-h, y - 4, 2 * h, 8); c.restore(); }
function check(x, y, r, u) { if (u <= 0) return; const k = bk(u); c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = CY; c.shadowColor = CY; c.shadowBlur = 60; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowBlur = 0; c.strokeStyle = INK; c.lineWidth = r * 0.2; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(-r * 0.42, r * 0.02); c.lineTo(-r * 0.1, r * 0.36); c.lineTo(r * 0.46, -r * 0.32); c.stroke(); c.restore(); }
// 13 of the 44 blocks (29.5 %) are destroyed in the damage test
const LOST = [2, 5, 9, 12, 17, 20, 23, 27, 30, 33, 36, 39, 42].map((i, j) => [LET[i], j]), lostAt = Object.fromEntries(LOST), WRECK = []; each((r, k) => { if (CW[r][k] in lostAt) WRECK.push([r, k]); });
const FIX = []; each((r, k) => { if (kind(r, k) === 'd' && Math.hypot(r - 17, k - 19) < 5.2) FIX.push([r, k]); });
const isFix = new Set(FIX.map(String)), RES = []; each((r, k) => { if (kind(r, k) === 'e' && rnd(r, k) > 0.86) RES.push([r, k]); });

window.SCENES = [
  { sfx: (at) => [[at('abîmé', 1.1) - 0.05, 'impact'], [at('abîmé', 1.1), 'fall'], [at('marche', 2.2) - 0.2, 'whoosh'], [at('marche', 2.2) + 0.45, 'ping'], [at('marche', 2.2) + 0.5, 'shimmer']],
    draw(t, at) {
      const h = at('abîmé', 1.1) - 0.05, m = at('marche', 2.2) - 0.2, q = t - h, s = 22, ok = pr(t, m + 0.6, m + 1);
      bg(q > 0 && t < m ? '#35123E' : '#13246A', 0.5, 0.55); stars(t, 0.5);
      const k = eo(pr(t, 0, 0.6)), sh = q > 0 ? Math.exp(-q * 7) * 26 : 0, z = lp(0.86, 1, k) + t * 0.008;
      c.save(); c.translate(540 + Math.sin(t * 90) * sh, 1055 + Math.cos(t * 77) * sh); c.rotate(lp(-0.16, -0.03, k) + Math.sin(t * 1.2) * 0.012 + (q > 0 ? 0.03 * eo(pr(q, 0, 0.6)) : 0)); c.scale(z, z);
      plate(s); if (q > 0) cells(HOLE, s, 1, t);
      brackets(17.4 * s, inn(t, m - 0.1), t); beam(16.5 * s, pr(t, m, m + 0.6)); c.restore();
      if (q > 0) for (const [r, j] of HOLE) { const a = rnd(r, j), b = rnd(j + 9, r), x = 540 + (j - 12.5) * s + q * ((j - 14) * 75 + 260 * (a - 0.5)), y = 1055 + (r - 12.5) * s + q * (-760 * b - 60) + 1100 * q * q; if (y > 2000 || q > 1.8) continue;
        c.save(); c.globalAlpha = 1 - pr(q, 0.9, 1.6); c.translate(x, y); c.rotate(q * (a - 0.5) * 16); c.fillStyle = j < N && on(r, j) ? '#4A5BD0' : PAPER; c.fillRect(-11, -11, 22, 22); c.restore(); }
      check(925, 720, 74, ok); pill('un vrai code : capture et scanne', 540, 1510, inn(t, m + 0.8), '#C8D4FF', 40);
      text('Ce QR code est *abîmé.*', 380, 92, t + 0.35, 0, { h: RD }); text('Il marche *encore.*', 495, 92, t, at('marche', 2.2) - 0.35);
    } },
  { sfx: (at) => [0, 1, 2].map((i) => [at('trois', 0.6) + i * 0.24, 'ping']).concat([[at('guident', 1.6), 'whoosh'], [at('téléphone', 2.2), 'impact']]),
    draw(t, at) {
      const a = at('trois', 0.6) - 0.05, g = at('guident', 1.6) - 0.1, p = at('téléphone', 2.2) - 0.1, u = eio(pr(t, g, g + 0.8)), s = 22;
      bg('#101C58', 0.5, 0.55); stars(t, 0.5);
      const ph = inn(t, p, 0.6); if (ph) { c.save(); c.globalAlpha = ph; c.translate(0, (1 - ph) * 260); c.fillStyle = 'rgba(8,11,34,.55)'; c.strokeStyle = '#8FA6E8'; c.lineWidth = 10; c.shadowColor = VI; c.shadowBlur = 60; rr(80, 610, 920, 1500, 110); c.fill(); c.stroke(); c.restore(); }
      c.save(); c.translate(540, 1060); const w = 1 - u; c.transform(1 - 0.12 * w, 0.16 * w, -0.3 * w, 1 - 0.1 * w, 0, 0); c.rotate(-0.5 * w + Math.sin(t * 1.3) * 0.015); const z = lp(0.94, 1, u) + t * 0.006; c.scale(z, z);
      plate(s, 1, 0.78 * inn(t, a));
      const P = [[-9, -9], [9, -9], [-9, 9]].map(([x, y]) => [x * s, y * s]);
      c.save(); c.strokeStyle = VI; c.lineWidth = 9; c.shadowColor = VI; c.shadowBlur = 30; c.setLineDash([22, 16]); c.lineDashOffset = -t * 70; c.globalAlpha = inn(t, a + 0.6); c.beginPath(); c.moveTo(...P[2]); c.lineTo(...P[0]); c.lineTo(...P[1]); c.stroke(); c.restore();
      P.forEach(([x, y], i) => { const b = pr(t, a + i * 0.24, a + i * 0.24 + 0.4); if (!b) return; const q = 4.3 * s * (1 + (1 - eo(b)) * 0.9) + Math.sin(t * 5 + i) * 3; c.save(); c.globalAlpha = eo(b); c.strokeStyle = CY; c.lineWidth = 13; c.shadowColor = CY; c.shadowBlur = 45; rr(x - q, y - q, 2 * q, 2 * q, 26); c.stroke(); c.restore(); });
      brackets(17.6 * s, inn(t, p), t); c.restore();
      text('Les *trois* *carrés*|guident ton téléphone', 370, 90, t, 0.15);
    } },
  { quiet: true, sfx: (at) => [...[...Array(10)].map((_, i) => [0.35 + i * 0.13, 'blip']), [at('zéros', 1.7), 'tick'], [at('uns', 2.4), 'tock'], [at('uns', 2.4), 'ping']],
    draw(t, at) {
      bg('#0E1748', 0.5, 0.55); const s = lp(30, 92, eio(pr(t, 0, 1.7))) + t * 1.5, fx = lp(12, 14.5, eio(pr(t, 0, 1.7))) + Math.sin(t * 0.5) * 0.7, fy = lp(12, 13, eio(pr(t, 0, 1.7))) + t * 0.28;
      c.save(); c.translate(540, 1060); c.rotate(-0.05 + t * 0.012); c.textAlign = 'center'; c.textBaseline = 'middle';
      each((r, k, v) => { const x = (k - fx) * s, y = (r - fy) * s; if (Math.abs(x) > 760 || Math.abs(y) > 900) return; const f = pr(t, 0.3 + (r + k) * 0.03, 0.6 + (r + k) * 0.03), w = Math.abs(Math.cos(f * PI)), n = f > 0.5, q = s * 0.92;
        const hz = pr(t, at('zéros', 1.7) - 0.1, at('zéros', 1.7) + 0.15) * (1 - pr(t, at('uns', 2.4) - 0.2, at('uns', 2.4))), hu = pr(t, at('uns', 2.4) - 0.1, at('uns', 2.4) + 0.15), hot = v ? hu : hz;
        c.save(); c.translate(x, y); c.scale(Math.max(0.04, w) * (1 + 0.07 * hot), 1 + 0.07 * hot); if (n) { c.fillStyle = v ? (hz > 0.5 ? '#1C8FB0' : CY) : (hot > 0.5 ? '#4A35B8' : '#1A2260'); } else c.fillStyle = v ? INK : PAPER;
        rr(-q / 2, -q / 2, q, q, n ? s * 0.16 : 1); c.fill(); if (n) { c.fillStyle = v ? INK : '#A9BCFF'; c.font = `${s * 0.62}px Blk`; c.fillText(v ? '1' : '0', 0, s * 0.04); } c.restore(); });
      c.restore();
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04050A'); g.addColorStop(0.27, 'rgba(4,5,10,.93)'); g.addColorStop(0.36, 'rgba(4,5,10,0)'); g.addColorStop(0.72, 'rgba(4,5,10,0)'); g.addColorStop(1, '#04050A'); c.fillStyle = g; c.fillRect(-60, -60, W + 120, H + 120);
      c.save(); c.globalAlpha = 0.9 * inn(t, at('uns', 2.4) - 0.05); c.fillStyle = '#070A20'; rr(230, 1428, 620, 124, 44); c.fill(); c.restore(); pill('noir = 1     blanc = 0', 540, 1490, inn(t, at('uns', 2.4) - 0.05), WH, 46);
      text('Le reste : des *zéros*|et des *uns*', 370, 92, t, 0.15);
    } },
  { sfx: (at) => [[at('partie', 0.7), 'shimmer'], [at('sert', 1.1), 'fall'], [at('réparer', 1.9), 'riser'], [at('réparer', 1.9) + 0.35, 'impact'], [at('réparer', 1.9) + 0.4, 'ping']],
    draw(t, at) {
      const a = at('partie', 0.7) - 0.15, b = at('sert', 1.1), f = at('réparer', 1.9) - 0.15, s = 26.5, y0 = 1025;
      bg('#1A1250', 0.5, 0.55); stars(t, 0.5); const fixed = pr(t, f + 0.35, f + 0.75);
      c.save(); c.translate(540, y0); c.rotate(Math.sin(t * 0.9) * 0.02); const z = lp(1.14, 1, eo(pr(t, 0, 1))) + t * 0.008; c.scale(z, z);
      each((r, k, v) => { const x = (k - 12) * s, y = (r - 12) * s, kd = kind(r, k), e = kd === 'e' ? eo(pr(t, a + (r + k) * 0.012, a + (r + k) * 0.012 + 0.35)) : 0, gone = isFix.has(`${r},${k}`) ? eo(pr(t, b + rnd(r, k) * 0.25, b + rnd(r, k) * 0.25 + 0.3)) : 0, back = gone ? bk(cl((fixed - rnd(k, r) * 0.4) / 0.6)) : 0;
        const pulse = 1 + 0.1 * e * Math.sin(t * 5 + r + k), sz = s * 0.9 * pulse; let sc = 1; if (gone) sc = Math.max(1 - gone, back);
        if (gone && back < 0.5) { c.globalAlpha = gone * 0.75; c.strokeStyle = RD; c.lineWidth = 3; c.strokeRect(x - s * 0.36, y - s * 0.36, s * 0.72, s * 0.72); }
        c.globalAlpha = (v ? 1 : 0.3) * (kd === 'f' ? 0.4 : 1); c.fillStyle = kd === 'f' ? '#7A89C8' : e > 0.5 ? '#9A7BFF' : CY; if (back > 0.4 && fixed < 1) c.fillStyle = '#fff'; const q = sz * Math.max(0, sc); if (q > 0.5) { rr(x - q / 2, y - q / 2, q, q, 4); c.fill(); } });
      c.globalAlpha = 1; const l = pr(t, f, f + 0.4), o = 1 - pr(t, f + 0.6, f + 1);
      if (l && o) RES.forEach(([r, k], i) => { const [r2, k2] = FIX[(i * 7) % FIX.length], x1 = (k - 12) * s, y1 = (r - 12) * s, x2 = (k2 - 12) * s, y2 = (r2 - 12) * s; c.save(); c.globalAlpha = o * 0.9; c.strokeStyle = '#B79CFF'; c.shadowColor = VI; c.shadowBlur = 22; c.lineWidth = 4; c.beginPath(); c.moveTo(x1, y1); c.lineTo(lp(x1, x2, eio(l)), lp(y1, y2, eio(l))); c.stroke(); c.restore(); });
      c.restore();
      pill('16 blocs : message', 290, 1490, inn(t, a), CY, 38); pill('28 blocs : secours', 785, 1490, inn(t, a + 0.3), '#C3AEFF', 38);
      text('Une partie sert à|*réparer* l’autre', 370, 92, t, 0.15);
    } },
  { sfx: (at) => [...LOST.map(([, j]) => [at('supporte', 1.5) - 0.4 + j * 0.11, 'blip']), [at('trente', 2.6) + 0.1, 'impact'], [at('dégâts', 3.6), 'boom'], [at('dégâts', 3.6) + 0.45, 'ping']],
    draw(t, at) {
      const a = at('supporte', 1.5) - 0.5, e = at('trente', 2.6) + 0.2, d = at('dégâts', 3.6) + 0.1, s = 20.5, u = pr(t, a, e), ok = pr(t, d + 0.35, d + 0.75);
      bg(ok ? '#13246A' : '#2A1240', 0.5, 0.52); stars(t, 0.5); const z = 1 + t * 0.01;
      c.save(); c.translate(540, 985); c.rotate(0.02 * Math.sin(t * 1.1)); c.scale(z, z); plate(s);
      const list = WRECK.filter(([r, k]) => lostAt[CW[r][k]] < u * 17); if (list.length) cells(list, s, 1, t);
      list.forEach(([r, k]) => { const q = cl((u * 17 - lostAt[CW[r][k]]) / 3); if (q < 1) { c.save(); c.globalAlpha = 1 - q; c.fillStyle = RD; c.shadowColor = RD; c.shadowBlur = 24; c.fillRect((k - 12.5) * s, (r - 12.5) * s, s, s); c.restore(); } });
      brackets(17.4 * s, inn(t, d - 0.2), t); beam(16.5 * s, pr(t, d - 0.15, d + 0.4)); c.restore();
      const k = inn(t, a); if (k) { card(190, 1375, 700, 180, k); const v = Math.round(30 * u); c.fillStyle = 'rgba(244,248,255,.14)'; rr(235, 1500, 610, 22, 11); c.fill(); c.fillStyle = RD; c.shadowColor = RD; c.shadowBlur = 20; rr(235, 1500, Math.max(22, 610 * 0.3 * u), 22, 11); c.fill(); c.shadowBlur = 0;
        c.textBaseline = 'middle'; c.textAlign = 'left'; c.font = '84px Blk'; c.fillStyle = WH; c.fillText('≈ ' + v + ' %', 235, 1438); c.textAlign = 'right'; c.font = '34px Txt'; c.fillStyle = '#FFC2CC'; c.fillText('de blocs détruits', 845, 1442); c.restore(); }
      check(890, 690, 78, ok);
      text('Il supporte environ|*30* *%* de dégâts', 360, 90, t, 0.15, { h: RD });
    } },
  { sfx: (at) => [[at('logo', 0.4) + 0.12, 'impact'], [at('logo', 0.4) + 0.14, 'boom'], [at('dégât', 2.2), 'alert'], [at('placé', 3) - 0.3, 'whoosh'], [at('placé', 3) + 0.35, 'ping'], [at('placé', 3) + 0.4, 'shimmer']],
    draw(t, at) {
      const l = at('logo', 0.4) - 0.1, d = at('dégât', 2.2) - 0.1, p = at('placé', 3) - 0.25, s = 22, u = pr(t, l, l + 0.28), q = t - l - 0.24, sh = q > 0 ? Math.exp(-q * 8) * 18 : 0, ok = pr(t, p + 0.6, p + 1);
      bg('#11206A', 0.5, 0.55); stars(t, 0.6); const z = 1 + t * 0.01;
      c.save(); c.translate(540 + Math.sin(t * 90) * sh, 1055 + Math.cos(t * 80) * sh); c.rotate(-0.04 + t * 0.014); c.scale(z, z); plate(s);
      if (q > 0 && q < 0.8) { c.save(); c.globalAlpha = 1 - q / 0.8; c.strokeStyle = CY; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 80 + q * 560, 0, 7); c.stroke(); c.restore(); }
      if (u > 0) { const k = lp(3.4, 1, u * u); c.save(); c.globalAlpha = cl(u * 2); c.scale(k, k); const g = c.createLinearGradient(-77, -77, 77, 77); g.addColorStop(0, '#6E4DFF'); g.addColorStop(1, '#1E2FB0'); c.fillStyle = PAPER; rr(-3.5 * s, -3.5 * s, 7 * s, 7 * s, 26); c.fill(); c.fillStyle = g; rr(-3 * s, -3 * s, 6 * s, 6 * s, 24); c.fill();
        c.fillStyle = WH; c.font = '104px Blk'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('B', -10, 6); c.fillStyle = CY; c.beginPath(); c.arc(42, 34, 10, 0, 7); c.fill(); c.restore(); }
      const w = inn(t, d) * (1 - pr(t, p + 0.5, p + 0.8)); if (w) { c.save(); c.globalAlpha = w; c.strokeStyle = RD; c.lineWidth = 9; c.shadowColor = RD; c.shadowBlur = 30; c.setLineDash([24, 16]); c.lineDashOffset = -t * 80; rr(-4.2 * s, -4.2 * s, 8.4 * s, 8.4 * s, 34); c.stroke(); c.restore(); }
      brackets(17.4 * s, inn(t, p - 0.1), t); beam(16.5 * s, pr(t, p, p + 0.6)); c.restore();
      check(925, 720, 74, ok); pill('capture et scanne : il marche aussi', 540, 1510, inn(t, p + 0.7), '#C8D4FF', 40);
      text('Un *logo* en plein milieu ?', 375, 84, t, 0.1); text('Un *dégât* bien placé.', 490, 84, t, d - 0.1, { h: RD });
    } },
  { draw: outro },
];
})();
