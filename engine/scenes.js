// Illustrated scenes: each one is its own small world (props, characters, composition), not text on the shared backdrop.
// Same contract as ANIMS in template.html: fn(s, lt, d, cue), local origin at screen centre, pure in lt.
// Frame is vertical, 1080x1920. Rules: text stays within x ±420 and y -640..+560 (the apps cover the rest);
// full-frame artwork extends to x ±760, y ±1100.
/* global ctx, ANIMS, THEMES, AUTO_THEMES, FG, ACC, ON, BG, INK, clamp, lerp, eo, eio, eoBack, eoExpo, rng, layout, setFont, drawWord, W, H, TR */

// ---------- helpers ----------
const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
const neonCols = () => AUTO_THEMES.map((n) => THEMES[n]('#D4FF3A').ACC);
function bigText(txt, x, y, size, color, align = 'center') { ctx.font = `900 ${size}px Blk`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = color; ctx.fillText(txt, x, y); }
function fitSize(txt, maxW, size) { ctx.font = `900 ${size}px Blk`; const w = ctx.measureText(txt).width; return w > maxW ? size * maxW / w : size; }
function glow(col, b) { ctx.shadowColor = col; ctx.shadowBlur = b; }
function burst(x, y, p, seed, col, n = 14, R = 260) { // ring of sparks, p 0..1
  if (p <= 0 || p >= 1) return;
  const r = rng(seed); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9 * (1 - p); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + r() * 0.3, q = R * (0.7 + r() * 0.6), a0 = q * eo(p), a1 = q * eo(p * 0.75); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * a1, y + Math.sin(a) * a1); ctx.lineTo(x + Math.cos(a) * a0, y + Math.sin(a) * a0); ctx.stroke(); }
  ctx.restore();
}
// Words of a layout fade up one after another.
function wordsIn(L, lt, t0, gap, y0) {
  setFont(L);
  L.words.forEach((o, i) => { const p = eo((lt - t0 - i * gap) / 0.7); if (p <= 0) return; ctx.save(); ctx.globalAlpha *= p; drawWord(o, L, o.x, o.y + y0 + (1 - p) * 60); ctx.restore(); });
}

// ---------- backdrops (screen space, replace the dot grid) ----------
const BACKDROPS = {
  none() {},
  waves(t, cam, a) {
    ctx.save(); ctx.strokeStyle = ACC; ctx.lineWidth = 3;
    for (let k = 0; k < 13; k++) {
      ctx.globalAlpha = a * (0.05 + 0.13 * (k / 12)); ctx.beginPath();
      for (let x = -40; x <= W + 40; x += 40) { const y = H * 0.3 + k * 100 + Math.sin(x * 0.0035 + t * 0.7 + k * 0.45) * (30 + k * 5); x < 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
    }
    ctx.restore();
  },
  floor(t, cam, a) {
    const hy = H * 0.56; ctx.save();
    const g = ctx.createLinearGradient(0, hy - 260, 0, hy); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, ACC); ctx.globalAlpha = a * 0.2; ctx.fillStyle = g; ctx.fillRect(0, hy - 260, W, 260);
    ctx.strokeStyle = ACC; ctx.lineWidth = 3;
    for (let k = 0; k < 14; k++) { const z = (k + 1 - (t * 0.5) % 1) / 14, y = hy + (H - hy) * Math.pow(z, 2.4) * 1.15; ctx.globalAlpha = a * 0.45 * z; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.globalAlpha = a * 0.22;
    for (let k = -16; k <= 16; k++) { ctx.beginPath(); ctx.moveTo(W / 2 + k * 60, hy); ctx.lineTo(W / 2 + k * 420, H + 60); ctx.stroke(); }
    ctx.restore();
  },
};

// ---------- cuts (screen space, cover the frame at u = 0.5) ----------
const CUTS = {
  bars(u, cols) { // horizontal bars from alternate sides
    const n = 6, h = H / n;
    for (let i = 0; i < n; i++) {
      const st = i * 0.03, a = eio((u - st) / 0.35), b = eio((u - 0.5 - st) / 0.35), dir = i % 2 ? 1 : -1;
      ctx.fillStyle = cols[i % cols.length];
      const x = dir > 0 ? lerp(-W, 0, a) + W * b : lerp(W, 0, a) - W * b;
      ctx.fillRect(x - 1, i * h - 1, W + 2, h + 2);
    }
  },
  sweep(u, cols) { // slanted bands crossing the frame
    const len = W + 900;
    [...cols].reverse().forEach((c, k) => {
      const a = eio((u - k * 0.07) / 0.36), b = eio((u - 0.5 - (cols.length - 1 - k) * 0.07) / 0.36);
      const x0 = lerp(-450, len, b), x1 = lerp(-450, len, a);
      if (x1 <= x0) return;
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x0 + 220, -5); ctx.lineTo(x1 + 220, -5); ctx.lineTo(x1 - 220, H + 5); ctx.lineTo(x0 - 220, H + 5); ctx.fill();
    });
  },
  iris(u, cols) { // concentric discs fill the frame, then a hole opens
    const R = 1180;
    cols.forEach((c, k) => {
      const a = eio((u - k * 0.06) / 0.36), b = eio((u - 0.5 - (cols.length - 1 - k) * 0.07) / 0.36); if (a <= 0) return;
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(W / 2, H / 2, R * a, 0, 6.2832); if (b > 0) { ctx.closePath(); ctx.moveTo(W / 2 + Math.min(R * a, R * b), H / 2); } if (b > 0) ctx.arc(W / 2, H / 2, Math.min(R * a, R * b), 0, 6.2832, true); ctx.fill('evenodd');
    });
  },
};

// ---------- scenes ----------
// A wall of eyes stares at the viewer, then every eye closes. text
function eye(x, y, w, open, lx, ly, col) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const h = w * 0.95 * open;
  if (open > 0.06) {
    ctx.beginPath(); ctx.moveTo(-w, 0); ctx.quadraticCurveTo(0, -h, w, 0); ctx.quadraticCurveTo(0, h, -w, 0); ctx.closePath();
    ctx.fillStyle = '#F4F4F0'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(lx * w * 0.35, ly * w * 0.18, w * 0.4, 0, 7); ctx.fill();
    ctx.fillStyle = '#0B0B0D'; ctx.beginPath(); ctx.arc(lx * w * 0.4, ly * w * 0.2, w * 0.2, 0, 7); ctx.fill();
    ctx.restore(); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-w, 0); ctx.quadraticCurveTo(0, w * 0.5, w, 0); ctx.stroke();
    for (const q of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.moveTo(q * w, w * (0.25 - q * q * 0.3)); ctx.lineTo(q * w * 1.25, w * (0.5 - q * q * 0.3)); ctx.stroke(); }
  }
  ctx.restore();
}
ANIMS.eyes = (s, lt, d, cue) => {
  const L = s.__L || (s.__L = layout(s.text, 840, [180, 165, 150, 130, 112], 4));
  const tT = 0.8, tC = Math.max(2.4, d * 0.56);
  if (cue) { for (let i = 0; i < 7; i++) cue(0.15 + i * 0.09, 'pop'); cue(tT, 'impact'); for (let i = 0; i < 8; i++) cue(tC + i * 0.1, 'tick'); cue(tC + 0.9, 'impact'); }
  const r = rng(12);
  for (let c = 0; c < 7; c++) for (let q = 0; q < 11; q++) {
    const x = (c - 3) * 235, y = (q - 5) * 215, mid = Math.abs(y) < 400, rnd = r();
    const op = eoBack((lt - 0.05 - rnd * 0.55) / 0.5, 1.4), cl = eio((lt - (mid ? tT - 0.35 : tC + Math.hypot(x, y) / 1500)) / 0.3);
    const blink = Math.exp(-(((lt - 1.5 - rnd * 1.2) / 0.07) ** 2));
    const wob = Math.sin(lt * 1.6 + rnd * 0.5) * 0.8;
    ctx.save(); if (mid) ctx.globalAlpha = 1 - eio((lt - tT + 0.15) / 0.3); else ctx.globalAlpha = lerp(1, 0.5, cl);
    if (ctx.globalAlpha > 0.01) eye(x, y, 82, Math.max(0, op * (1 - cl) * (1 - blink)), clamp(-x / 500 + wob * 0.5, -1, 1), clamp(-y / 300, -1, 1), rnd < 0.8 ? ACC : neonCols()[rnd < 0.9 ? 1 : 2]);
    ctx.restore();
  }
  wordsIn(L, lt, tT, 0.16, 0);
};

// A neon tube sign switches on, on a brick wall. lead (small line), lines (1-2 lines in tubes)
ANIMS.sign = (s, lt, d, cue) => {
  const lines = s.lines, t1 = 1.0, tOn = 1.75;
  const size = s.__z || (s.__z = Math.min(...lines.map((l) => fitSize(l, 740, 230))));
  if (cue) { cue(0.5, 'swish'); cue(t1, 'tick'); cue(t1 + 0.12, 'scratch'); cue(tOn, 'impact'); cue(tOn + 0.05, 'pop'); }
  const pw = lt > t1 && lt < t1 + 0.14 ? 0.55 : eo((lt - tOn) / 0.35) * (1 - 0.05 * Math.sin(lt * 9));
  // wall
  ctx.save(); ctx.strokeStyle = `rgba(${INK},0.07)`; ctx.lineWidth = 3;
  for (let j = -14; j < 14; j++) for (let i = -8; i < 8; i++) ctx.strokeRect(i * 160 + (j % 2 ? 80 : 0), j * 80, 160, 80);
  const g = ctx.createRadialGradient(0, 60, 60, 0, 60, 950); g.addColorStop(0, ACC); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.3 * pw; ctx.fillStyle = g; ctx.fillRect(-760, -1100, 1520, 2200); ctx.restore();
  // sign: swings on two cables
  const bh = size * 1.02 * lines.length + 130, bw = 890, drop = eoBack((lt - 0.1) / 1.1, 0.9);
  ctx.save(); ctx.translate(0, -900); ctx.rotate(Math.sin(lt * 1.5) * 0.02 * Math.exp(-lt * 0.25)); ctx.translate(0, 960 - (1 - drop) * 1500);
  ctx.strokeStyle = '#4a4a52'; ctx.lineWidth = 7; for (const x of [-300, 300]) { ctx.beginPath(); ctx.moveTo(x, -bh / 2); ctx.lineTo(x, -1500); ctx.stroke(); }
  const tube = (path, w) => {
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.save(); ctx.globalAlpha = 1; ctx.strokeStyle = '#3a3a42'; ctx.lineWidth = w; path(); ctx.restore();
    if (pw > 0.02) { ctx.save(); ctx.globalAlpha = pw; glow(ACC, 45); ctx.strokeStyle = ACC; ctx.lineWidth = w; path(); path(); ctx.shadowBlur = 0; ctx.strokeStyle = '#FFF4EC'; ctx.lineWidth = w * 0.36; path(); ctx.restore(); }
  };
  ctx.fillStyle = 'rgba(11,11,13,0.82)'; rr(-bw / 2, -bh / 2, bw, bh, 60); ctx.fill();
  tube(() => { rr(-bw / 2, -bh / 2, bw, bh, 60); ctx.stroke(); }, 13);
  ctx.font = `900 ${size}px Blk`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((l, i) => tube(() => { ctx.font = `900 ${size}px Blk`; ctx.strokeText(l, 0, (i - (lines.length - 1) / 2) * size * 1.02 + 8); }, 11));
  ctx.restore();
  if (s.lead) { const p = eo((lt - 0.6) / 0.7); ctx.save(); ctx.globalAlpha = p; bigText(s.lead, 0, -bh / 2 - 45 - (1 - p) * 40, 120, FG); ctx.restore(); }
};

// Speech bubbles pile up, burst, and only the last option is left. prefix, options (last = punchline)
ANIMS.bubbles = (s, lt, d, cue) => {
  const o = s.options, n = o.length - 1, t0 = 1.1, step = Math.min(0.75, d * 0.13), tB = Math.max(t0 + n * step + 0.35, d * 0.55), tF = tB + n * 0.13 + 0.2;
  const pos = [[-120, -190, -0.07], [120, 60, 0.06], [-100, 310, 0.04], [110, 550, -0.05]];
  if (cue) { cue(0.55, 'swish'); for (let i = 0; i < n; i++) { cue(t0 + i * step, 'pop'); cue(tB + i * 0.13, 'tick'); } cue(tF, 'impact'); }
  const L = s.__P || (s.__P = layout(s.prefix, 840, [140, 126, 112, 100], 3));
  wordsIn(L, lt, 0.5, 0.1, -330 - L.lines * L.lh / 2);
  for (let i = 0; i < n; i++) {
    const [x, y, a] = pos[i % 4], p = eoBack((lt - t0 - i * step) / 0.55, 1.8), q = (lt - tB - i * 0.13) / 0.55, fill = i % 2 === 1;
    if (p > 0 && q <= 0) {
      const shake = lt > tB - 0.4 ? Math.sin(lt * 55) * 5 * clamp((lt - tB + 0.4) / 0.4) : 0;
      const fz = fitSize(o[i], 560, 118); ctx.font = `900 ${fz}px Blk`; const w = ctx.measureText(o[i]).width + 130, h = 200;
      ctx.save(); ctx.translate(x + shake, y + Math.sin(lt * 1.5 + i * 2) * 14); ctx.rotate(a + Math.sin(lt * 1.2 + i) * 0.015); ctx.scale(p, p);
      ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 70);
      ctx.fillStyle = fill ? ACC : '#F4F4F0'; ctx.fill();
      const sd = i % 2 ? 1 : -1; ctx.beginPath(); ctx.moveTo(sd * w * 0.22, h / 2 - 12); ctx.lineTo(sd * w * 0.36, h / 2 + 70); ctx.lineTo(sd * w * 0.38, h / 2 - 20); ctx.fill();
      bigText(o[i], 0, 6, fz, '#0B0B0D'); ctx.restore();
    }
    burst(x, y, q, 40 + i, fill ? ACC : FG, 16, 330);
  }
  const f = (lt - tF) / 0.7;
  if (f > 0) {
    const z = fitSize(o[n], 820, 430), sc = lerp(1.6, 1, eoBack(f, 0.7));
    ctx.save(); ctx.strokeStyle = ACC; ctx.lineWidth = 14 * (1 - clamp(f / 1.6)); ctx.globalAlpha = 1 - clamp(f / 1.6); ctx.beginPath(); ctx.arc(0, 100, 150 + 1000 * eo(f / 1.6), 0, 7); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(0, 100); ctx.scale(sc, sc); ctx.globalAlpha = eo(f * 2); glow(ACC, 40); bigText(o[n], 0, 0, z, ACC); ctx.restore();
  }
};

// A crowd; one bright person slips, everybody else has already forgotten. text (top)
function person(x, y, k, col, line, rot) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot);
  ctx.fillStyle = col; ctx.strokeStyle = line; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-78, 250); ctx.lineTo(-78, 20); ctx.quadraticCurveTo(-78, -48, 0, -48); ctx.quadraticCurveTo(78, -48, 78, 20); ctx.lineTo(78, 250); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -108, 50, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
}
ANIMS.crowd = (s, lt, d, cue) => {
  const L = s.__L || (s.__L = layout(s.text, 840, [135, 122, 110, 98], 5)), tG = 1.5, tU = tG + 1.5, tQ = Math.max(2.8, d * 0.5);
  if (cue) { cue(0.5, 'swish'); cue(tG, 'swish'); cue(tG + 0.45, 'impact'); for (let i = 0; i < 6; i++) cue(tQ + i * 0.16, 'pop'); }
  wordsIn(L, lt, 0.5, 0.12, -330);
  const r = rng(31), marks = [];
  [[350, 0.72, 135, '#17171b'], [530, 0.92, 170, '#202026'], [760, 1.2, 225, '#2b2b32']].forEach(([y, k, gap, col], row) => {
    for (let i = -8; i <= 8; i++) {
      const j = r(), x = i * gap + (row % 2 ? gap / 2 : 0) + (j - 0.5) * 24, up = eo((lt - 0.1 - Math.abs(i) * 0.05 - row * 0.1) / 0.8);
      const by = y + (1 - up) * 900 + Math.sin(lt * 1.7 + j * 9) * 7, hero = row === 1 && i === 0;
      if (Math.abs(x) > 1250) continue;
      if (hero) {
        const fall = eio((lt - tG) / 0.45) * (1 - eio((lt - tU) / 0.8)), out = eio((lt - tQ - 0.7) / 1.2);
        const G = [32, 32, 38];
        const cc = hex(ACC).map((v, z) => Math.round(lerp(v, G[z], out)));
        ctx.save(); ctx.translate(x, by); if (out < 0.9) glow(ACC, 50 * (1 - out));
        person(-fall * 60, -fall * 175, k * lerp(1.12, 1, out), `rgb(${cc})`, `rgba(${INK},${0.22 * out})`, -fall * 1.25); ctx.restore();
        burst(x - 150, by - 150, (lt - tG - 0.4) / 0.7, 5, ACC, 12, 230);
      } else {
        person(x, by, k, col, `rgba(${INK},0.22)`, Math.sin(lt * 1.2 + j * 6) * 0.02);
        if (j > 0.4 && Math.abs(x) < 480) marks.push([x, by - 175 * k - 70, k, j]);
      }
    }
  });
  marks.sort((a, b) => a[3] - b[3]).slice(0, 9).forEach(([x, y, k], i) => { const p = eoBack((lt - tQ - i * 0.12) / 0.45, 2); if (p > 0) { ctx.save(); ctx.translate(x, y + 25); ctx.scale(p * k, p * k); ctx.rotate(Math.sin(lt * 2 + i) * 0.12); bigText('?', 0, 0, 120, ACC); ctx.restore(); } });
};

// A word crumbles into particles that fly off and rebuild another word. from, to, label (optional small line)
function sampleText(txt, size) {
  const c = document.createElement('canvas'); c.width = 1700; c.height = 500; const x = c.getContext('2d', { willReadFrequently: true });
  x.font = `900 ${size}px Blk`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 850, 250);
  const im = x.getImageData(0, 0, 1700, 500).data, pts = [];
  for (let b = 4; b < 1700; b += 6) for (let a = 4; a < 500; a += 6) if (im[(a * 1700 + b) * 4 + 3] > 128) pts.push([b - 850, a - 250]);
  return pts;
}
ANIMS.dust = (s, lt, d, cue) => {
  if (!s.__d) {
    const za = fitSize(s.from, 830, 330), zb = fitSize(s.to, 830, 330), A = sampleText(s.from, za), B = sampleText(s.to, zb), r = rng(8), n = Math.max(A.length, B.length);
    const pick = B.map((p) => [p, p[0] + (r() - 0.5) * 500]).sort((a, b) => a[1] - b[1]).map((p) => p[0]);
    s.__d = { za, zb, P: Array.from({ length: n }, (_, i) => ({ a: A[Math.floor(i * A.length / n)], b: pick[Math.floor(i * pick.length / n)], r: r(), q: r(), w: r() })) };
  }
  const D0 = s.__d, tD = Math.max(1.7, d * 0.3), sweep = 0.9, fly = 1.5, tE = tD + sweep + fly;
  if (cue) { cue(0.55, 'impact'); cue(tD + 0.2, 'whoosh'); cue(tD + 0.9, 'scratch'); cue(tE - 0.25, 'impact'); if (s.label) cue(tE + 0.35, 'swish'); }
  const front = lerp(-460, 460, (lt - tD) / sweep), pin = eoBack((lt - 0.5) / 0.7, 0.8);
  if (lt < tD + sweep && pin > 0) { ctx.save(); ctx.beginPath(); ctx.rect(front, -400, 2400, 800); if (lt > tD) ctx.clip(); ctx.scale(lerp(1.4, 1, pin), lerp(1.4, 1, pin)); ctx.globalAlpha = eo((lt - 0.5) / 0.35); bigText(s.from, 0, 0, D0.za, FG); ctx.restore(); }
  const done = eio((lt - tE + 0.15) / 0.35), ca = hex(FG), cb = hex(ACC);
  if (lt > tD && done < 1) {
    ctx.save(); ctx.globalAlpha = 1;
    for (const p of D0.P) {
      const u = (lt - tD - ((p.a[0] + 460) / 920) * sweep) / (fly * (0.8 + 0.2 * p.r)); if (u <= 0) continue;
      const e = eio(u), w = Math.sin(Math.PI * clamp(u)), an = p.q * 6.283 + lt * 1.3;
      const x = lerp(p.a[0], p.b[0], e) + w * (60 + Math.cos(an) * 380 * p.r), y = lerp(p.a[1], p.b[1], e) + w * (Math.sin(an) * 700 * p.w - 60), z = lerp(6, 5 + 5 * p.r, w);
      ctx.fillStyle = `rgb(${ca.map((v, k) => Math.round(lerp(v, cb[k], e)))})`; ctx.fillRect(x - z / 2, y - z / 2, z, z);
    }
    ctx.restore();
  }
  if (done > 0) { ctx.save(); ctx.globalAlpha = done; glow(ACC, 35 * done); bigText(s.to, 0, 0, D0.zb, ACC); ctx.restore(); }
  if (s.label) wordsIn(s.__L || (s.__L = layout(s.label, 840, [84, 74, 64], 3, 'Bld', 700)), lt, tE + 0.35, 0.05, 260);
};

// Three full-colour panels slam in, one word and one pictogram each. lines (3), icons (3): talk | up | check | bolt
const ICONS = {
  talk(p) { rr(-105, -85, 210, 145, 42); ctx.fill(); ctx.beginPath(); ctx.moveTo(-50, 50); ctx.lineTo(-70, 110); ctx.lineTo(10, 55); ctx.fill(); ctx.strokeStyle = p.bg; ctx.lineWidth = 15; ctx.lineCap = 'round'; for (let i = -1; i <= 1; i++) { const h = 18 + 22 * Math.abs(Math.sin(p.t * 5 + i * 1.1)); ctx.beginPath(); ctx.moveTo(i * 48, -12 - h); ctx.lineTo(i * 48, -12 + h); ctx.stroke(); } },
  up(p) { const y = Math.sin(p.t * 3) * 12; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(0, 95 + y); ctx.lineTo(0, -85 + y); ctx.moveTo(-78, -8 + y); ctx.lineTo(0, -88 + y); ctx.lineTo(78, -8 + y); ctx.stroke(); },
  check(p) { const q = clamp(p.lt / 0.6); ctx.lineWidth = 36; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([330]); ctx.lineDashOffset = 330 * (1 - eio(q)); ctx.beginPath(); ctx.moveTo(-95, 5); ctx.lineTo(-28, 75); ctx.lineTo(105, -75); ctx.stroke(); ctx.setLineDash([]); },
  bolt() { ctx.beginPath(); ctx.moveTo(25, -110); ctx.lineTo(-75, 20); ctx.lineTo(-8, 20); ctx.lineTo(-25, 110); ctx.lineTo(75, -25); ctx.lineTo(8, -25); ctx.closePath(); ctx.fill(); },
};
ANIMS.panels = (s, lt, d, cue) => {
  const cols = neonCols(), t0 = 0.55, gap = Math.min(0.9, d * 0.17), ed = [-1150, -370, 150, 1150], sl = 45;
  s.lines.forEach((w, i) => {
    const t = t0 + i * gap; if (cue) { cue(t + 0.1, 'swish'); cue(t + 0.4, 'impact'); }
    const p = eo((lt - t) / 0.85); if (p <= 0) return;
    const off = (i % 2 ? 1 : -1) * (1 - p) * 1500, c = cols[i % cols.length], cy = [-610, -110, 420][i];
    ctx.save(); ctx.translate(off, 0);
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-760, ed[i] + sl); ctx.lineTo(760, ed[i] - sl); ctx.lineTo(760, ed[i + 1] - sl + 1); ctx.lineTo(-760, ed[i + 1] + sl + 1); ctx.fill();
    const q = eoBack((lt - t - 0.35) / 0.6, 1.8);
    if (q > 0) {
      ctx.save(); ctx.translate(0, cy - 95); ctx.scale(q * 1.1, q * 1.1); ctx.fillStyle = ctx.strokeStyle = '#0B0B0D'; ICONS[(s.icons || ['talk', 'up', 'check'])[i]]({ t: lt, lt: lt - t - 0.5, bg: c }); ctx.restore();
      ctx.save(); ctx.translate(0, cy + 125); ctx.scale(q, q); bigText(w, 0, 0, fitSize(w, 760, 150), '#0B0B0D'); ctx.restore();
    }
    ctx.restore();
  });
};
ANIMS.panels.flood = true;

// Call to action: a cursor clicks the subscribe button, the bell rings. text (top), button [before, after]
ANIMS.button = (s, lt, d, cue) => {
  const L = s.__L || (s.__L = layout(s.text, 840, [140, 126, 112, 98], 5)), tB = 1.1, tC = Math.max(2.6, d * 0.48), B = s.button || ["S'abonner", 'Abonné'];
  if (cue) { cue(0.5, 'swish'); cue(tB, 'pop'); cue(tC, 'tick'); cue(tC + 0.03, 'impact'); for (let i = 0; i < 4; i++) cue(tC + 0.45 + i * 0.16, 'tick'); }
  wordsIn(L, lt, 0.5, 0.12, 40 - L.lines * L.lh / 2);
  const p = eoBack((lt - tB) / 0.7, 1.3), on = lt > tC, pr = Math.exp(-(((lt - tC) / 0.1) ** 2)), k = on ? eo((lt - tC) / 0.4) : 0;
  if (p > 0) {
    ctx.save(); ctx.translate(0, 260); ctx.scale(p * (1 - 0.1 * pr), p * (1 - 0.1 * pr));
    glow(ACC, on ? 60 : 25); ctx.fillStyle = on ? '#0B0B0D' : ACC; ctx.strokeStyle = ACC; ctx.lineWidth = 10; rr(-430, -110, 860, 220, 110); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
    bigText(on ? B[1] : B[0], on ? -70 : 0, 6, 125, on ? ACC : '#0B0B0D');
    if (on) { // bell
      ctx.translate(285, -6); ctx.rotate(Math.sin((lt - tC) * 22) * 0.35 * Math.exp(-(lt - tC) * 1.6)); ctx.scale(k, k); ctx.fillStyle = ACC;
      ctx.beginPath(); ctx.moveTo(-58, 38); ctx.quadraticCurveTo(-40, 20, -40, -15); ctx.quadraticCurveTo(-38, -58, 0, -60); ctx.quadraticCurveTo(38, -58, 40, -15); ctx.quadraticCurveTo(40, 20, 58, 38); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 52, 15, 0, 7); ctx.arc(0, -64, 9, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  neonCols().forEach((c, i) => burst(0, 260, (lt - tC - i * 0.07) / 0.9, 60 + i, c, 18, 560 + i * 90));
  const m = eio((lt - tC + 1.1) / 0.95), away = eio((lt - tC - 0.5) / 1.1);
  if (m > 0) {
    ctx.save(); ctx.translate(lerp(750, 190, m) + away * 170, lerp(1100, 300, m) + away * 130); ctx.scale(1.5 * (1 - 0.12 * pr), 1.5 * (1 - 0.12 * pr));
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0B0B0D'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 92); ctx.lineTo(22, 72); ctx.lineTo(38, 108); ctx.lineTo(56, 100); ctx.lineTo(40, 65); ctx.lineTo(70, 63); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
};

['eyes', 'sign', 'bubbles', 'crowd', 'dust', 'panels', 'button'].forEach((n) => { ANIMS[n].world = true; });
window.ANIM_NAMES = Object.keys(ANIMS);
window.CUT_NAMES = ['travel', ...Object.keys(CUTS)];
window.BACKDROP_NAMES = ['dots', ...Object.keys(BACKDROPS)];
