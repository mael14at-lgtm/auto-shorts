// "Ascenseur" preview: stylised 3D story rendered with three.js, captions and glow composited on a 2D canvas.
import * as T from 'three';
const W = 1080, H = 1920, PI = Math.PI;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), pr = (t, a, b) => cl((t - a) / (b - a)), lp = (a, b, u) => a + (b - a) * u;
const eo = (u) => 1 - (1 - u) ** 4, eio = (u) => (u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2), bk = (u) => 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2;
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const gl = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
gl.setSize(W, H, false); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = .5;
const cam = new T.PerspectiveCamera(42, W / H, .05, 120);
const M = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .55, metalness: .05, ...o });
const G = (color, k = 1) => { const m = new T.MeshBasicMaterial({ color }); m.color.multiplyScalar(k); return m; };
const mesh = (g, m, p, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = !m.isMeshBasicMaterial; p.add(o); return o; };
const box = (w, h, d, m, p, x, y, z) => mesh(new T.BoxGeometry(w, h, d), m, p, x, y, z);
const cyl = (r, h, m, p, x, y, z, s = 24) => mesh(new T.CylinderGeometry(r, r, h, s), m, p, x, y, z);
const ball = (r, m, p, x, y, z) => mesh(new T.SphereGeometry(r, 28, 20), m, p, x, y, z);

// ---- character: round head, capsule body, bendable arms
function guy(shirt, hat) {
  const g = new T.Group(), skin = M('#F2B58B'), sh = M(shirt), pants = M('#27336B'), blk = G('#15131f');
  mesh(new T.CapsuleGeometry(.2, .34, 8, 20), sh, g, 0, .84, 0);
  const legs = [-1, 1].map((q) => { const l = mesh(new T.CapsuleGeometry(.085, .36, 6, 14), pants, g, q * .1, .3, 0); box(.15, .08, .26, M('#F7F7FF'), g, q * .11, .04, .04); return l; });
  const head = new T.Group(); head.position.set(0, 1.42, 0); g.add(head); ball(.25, skin, head, 0, 0, 0);
  const eyes = [-1, 1].map((q) => { const w = ball(.062, G('#ffffff'), head, q * .095, .03, .205); ball(.031, blk, w, 0, 0, .042); return w; });
  const mouth = ball(.05, blk, head, 0, -.105, .212);
  if (hat) { cyl(.2, .3, M(hat), head, 0, .33, 0); cyl(.32, .03, M(hat), head, 0, .18, 0); }
  else { const hair = mesh(new T.SphereGeometry(.262, 24, 14, 0, PI * 2, 0, PI * .45), M('#3A2118'), head, 0, .02, -.03); hair.rotation.x = -.25; }
  const arms = [-1, 1].map((q) => { const s = new T.Group(); s.position.set(q * .23, 1.08, 0); g.add(s); mesh(new T.CapsuleGeometry(.062, .34, 6, 12), sh, s, 0, -.2, 0); ball(.08, skin, s, 0, -.44, 0); return s; });
  g.pose = (up, scare = 0, t = 0) => { arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * (.16 + up * 2.45 + scare * .12 * Math.sin(t * 26 + i)); }); eyes.forEach((e) => e.scale.setScalar(1 + scare * .45)); mouth.scale.set(1 + scare * .5, .35 + scare * 1.5, .5); head.rotation.z = scare * .07 * Math.sin(t * 21); legs.forEach((l, i) => { l.rotation.x = scare * .15 * Math.sin(t * 19 + i * 3); }); };
  g.head = head; g.arms = arms; g.pose(0); return g;
}
function sparks(p, n, col) { const m = new T.InstancedMesh(new T.BoxGeometry(.018, .018, .1), G(col, 2.2), n), o = new T.Object3D(); m.frustumCulled = false; p.add(m);
  m.go = (t, x, y, z, spd = 4, life = .8) => { m.visible = t > 0 && t < life + .35; for (let i = 0; i < n; i++) { const s = t - rnd(i, 9) * .3, a = rnd(i) * PI * 2, u = rnd(i, 2) * 2 - .5, v = spd * (.35 + rnd(i, 3)), k = s > 0 ? 1 - s / life : 0; o.scale.setScalar(k > 0 ? k * 1.5 : 1e-4); o.position.set(x + Math.cos(a) * v * s, y + u * v * s - 5 * s * s, z + Math.sin(a) * v * s); o.lookAt(o.position.x + Math.cos(a) * v, o.position.y + u * v - 10 * s, o.position.z + Math.sin(a) * v); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
  return m; }
function rope(p, m, r) { const o = mesh(new T.BufferGeometry(), m, p); o.frustumCulled = false; o.set = (pts) => { o.geometry.dispose(); o.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 36, r, 8); }; return o; }
const V = (x, y, z) => new T.Vector3(x, y, z);
function key(sc, col, k, x, y, z, tx = 0, ty = 1, tz = 0) { const l = new T.SpotLight(col, k, 0, .75, .6, 1.6); l.position.set(x, y, z); l.target.position.set(tx, ty, tz); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -.0006; l.shadow.normalBias = .03; sc.add(l, l.target); return l; }

// ---- set A: the lift shaft
const A = new T.Scene(); A.background = new T.Color('#0A1238'); A.fog = new T.Fog('#0A1238', 9, 30);
A.add(new T.HemisphereLight('#8FB4FF', '#3B2A7A', 1.5)); key(A, '#FFE2BD', 150, 3.2, 6.5, 6.5); const rim = new T.PointLight('#FF4FA0', 26, 14, 1.6); rim.position.set(-1.6, 3.6, -.6); A.add(rim);
const shaft = new T.Group(); A.add(shaft); const FL = 3.2, wallM = M('#3C4FB8', { roughness: .85 }), wall2 = M('#2C3A95', { roughness: .85 }), steel = M('#C9D6F5', { metalness: .55, roughness: .32 });
for (let i = -6; i < 9; i++) { const y = i * FL; box(4.6, FL - .1, .2, i % 2 ? wallM : wall2, shaft, 0, y, -1.5); for (const q of [-1, 1]) { box(.2, FL - .1, 4, i % 2 ? wall2 : wallM, shaft, q * 2.2, y, .3); box(.05, 1.6, .08, G('#38E8FF', 1.3), shaft, q * 1.95, y, -1.3); } box(4.4, .1, .3, M('#FFB23E'), shaft, 0, y + FL / 2, -1.4); }
for (const q of [-1, 1]) box(.12, 60, .16, steel, A, q * 1.32, 6, 0);
const car = new T.Group(); A.add(car); const cb = M('#FF7A3D', { roughness: .4 }), cin = M('#FFE9C9');
box(2.3, .16, 1.7, cb, car, 0, 0, 0); box(2.3, .16, 1.7, cb, car, 0, 2.5, 0); box(2.1, 2.4, .08, cin, car, 0, 1.25, -.8); for (const q of [-1, 1]) { for (const z of [-.78, .78]) box(.12, 2.5, .12, cb, car, q * 1.09, 1.25, z); box(.05, .8, 1.5, cb, car, q * 1.1, .45, 0); box(.2, .4, .4, M('#FF3D5E'), car, q * 1.2, 2.5, 0); }
box(1.2, .04, .7, G('#FFF6DA', 1.15), car, 0, 2.4, 0); const lamp = new T.PointLight('#FFD9A0', 9, 4, 1.4); lamp.position.set(0, 2.1, .4); car.add(lamp);
box(.5, .1, .06, steel, car, 0, 1, -.72); const hero = guy('#19C6B4'); hero.position.set(0, .08, .1); car.add(hero); box(1.5, .2, .6, steel, car, 0, 2.68, 0);
const cabM = M('#AEBBDD', { metalness: .4, roughness: .4 }), hotM = M('#D6FBFF', { emissive: '#38E8FF', emissiveIntensity: 1.6 });
const N = 6, up = [], lo = []; for (let i = 0; i < N; i++) { up.push(rope(A, cabM, .034)); lo.push(rope(A, cabM, .034)); } const cx = (i) => (i - (N - 1) / 2) * .22;
const sp = sparks(A, 90, '#FFC45A');
function cables(ts, base, t) { // ts[i] = seconds since cable i snapped (negative = whole)
  for (let i = 0; i < N; i++) { const s = ts[i], x = cx(i), y0 = base + 2.7, cut = y0 + 1.15 + .12 * Math.sin(i * 2.2);
    if (s < 0) { lo[i].set([V(x, y0, 0), V(x + .006 * Math.sin(t * 40 + i), (y0 + cut) / 2, 0), V(x, cut, 0)]); up[i].set([V(x, cut, 0), V(x, cut + 5, 0), V(x, cut + 14, 0)]); }
    else { const k = eo(cl(s / .5)), q = i % 2 ? 1 : -1, w = Math.exp(-s * 1.6) * Math.sin(s * 15), r = cut + 7 * eo(cl(s / 1.6)) + .25;
      lo[i].set([V(x, y0, 0), V(x + q * .1 * k, y0 + .5, .1 * k), V(x + q * (.42 * k + .1 * w), y0 + .85 - .3 * k, .32 * k), V(x + q * (.66 * k + .22 * w), y0 + 1.15 - .95 * k, .5 * k)]);
      up[i].set([V(x + q * .5 * w, r, .4 * w), V(x - q * .35 * w, r + 1.2, -.2 * w), V(x + q * .15 * w, r + 2.6, 0), V(x, r + 12, 0)]); } } }
// ---- set B: the governor wheel
const B = new T.Scene(); B.background = new T.Color('#2A0F52'); B.add(new T.HemisphereLight('#C6A6FF', '#5A1B5E', 1.4)); key(B, '#FFE8C8', 130, 2.5, 3.5, 5.5, 0, 0, 0); const red = new T.PointLight('#FF3355', 0, 12, 1.4); red.position.set(0, 0, 2.4); B.add(red);
box(9, 14, .3, M('#5B34B8', { roughness: .9 }), B, 0, 0, -1.2); for (let i = -4; i < 5; i++) box(9, .07, .06, M('#7F55E6'), B, 0, i * 1.4, -1.02);
const wh = new T.Group(); B.add(wh); const wm = M('#FFC23C', { metalness: .3, roughness: .35 }); mesh(new T.TorusGeometry(1.25, .15, 18, 72), wm, wh); for (let i = 0; i < 5; i++) { const s = box(.16, 1.2, .14, wm, wh, 0, 0, 0); s.position.set(Math.sin(i * PI * .4) * .62, Math.cos(i * PI * .4) * .62, 0); s.rotation.z = -i * PI * .4; }
const hub = cyl(.26, .5, steel, wh, 0, 0, 0); hub.rotation.x = PI / 2; const fly = [0, 1].map((i) => { const g = new T.Group(); g.position.set(i ? -.5 : .5, 0, .28); g.rotation.z = i ? PI : 0; wh.add(g); const a = new T.Group(); g.add(a); box(.14, .85, .12, M('#FF3D5E'), a, 0, .36, 0); ball(.21, M('#FF3D5E'), a, 0, .8, 0); return a; });
for (const q of [-1, 1]) box(.07, 12, .07, cabM, B, q * 1.38, q > 0 ? 6 : 6, 0); const latch = new T.Group(); latch.position.set(0, -2.35, .25); B.add(latch); box(.5, .9, .4, steel, latch, 0, 0, 0); const tip = mesh(new T.ConeGeometry(.3, .5, 4), M('#38E8FF', { emissive: '#1899C8', emissiveIntensity: .8 }), latch, 0, .68, 0); tip.rotation.y = PI / 4; const spB = sparks(B, 80, '#FFD36B');
// ---- set C: the jaws on the rail
const C = new T.Scene(); C.background = new T.Color('#06323F'); C.add(new T.HemisphereLight('#A8F5FF', '#0A3A52', 1.5)); key(C, '#FFE6C4', 120, 2.4, 3, 5, 0, 0, 0); const hot = new T.PointLight('#FF8A2A', 0, 8, 1.5); hot.position.set(0, .1, 1.3); C.add(hot);
box(10, 16, .3, M('#0F7F93', { roughness: .9 }), C, 0, 0, -1.6); const rail = new T.Group(); C.add(rail); for (let i = -14; i < 15; i++) { box(.42, .96, .3, i % 2 ? steel : M('#AEBDE6', { metalness: .5, roughness: .35 }), rail, 0, i, 0); box(5, .1, .1, M('#1BA5BA'), rail, 0, i, -1.4); }
const jaws = [-1, 1].map((q) => { const g = new T.Group(); C.add(g); const s = new T.Shape(); s.moveTo(0, -.85); s.lineTo(0, .85); s.lineTo(.42, .85); s.lineTo(.85, -.85); const e = mesh(new T.ExtrudeGeometry(s, { depth: .6, bevelEnabled: true, bevelSize: .03, bevelThickness: .03 }), M('#FF3D5E', { roughness: .35 }), g, 0, 0, -.3); e.scale.x = q; for (let i = 0; i < 7; i++) box(.07, .1, .62, M('#FFE9C9'), g, 0, -.72 + i * .24, 0); return g; });
for (const q of [-1, 1]) { const b = box(.5, 2.3, .8, M('#FF9B3D', { roughness: .4 }), C, q * 1.62, 0, 0); b.rotation.z = q * -.13; } const spC = sparks(C, 130, '#FFB347'), spC2 = sparks(C, 130, '#FFE08A');
// ---- set D: New York, 1854
const D = new T.Scene(); D.background = new T.Color('#F0B565'); D.fog = new T.Fog('#F0B565', 12, 34); D.add(new T.HemisphereLight('#FFF1D0', '#A8623A', 1.7)); key(D, '#FFF0CC', 330, 5, 10, 9, 0, 3, 0);
box(40, .2, 30, M('#B06B3E', { roughness: .9 }), D, 0, -.1, 0); const wood = M('#8A4B2A', { roughness: .8 }), wood2 = M('#C47C46', { roughness: .8 }), iron = M('#2F8F86', { roughness: .5 });
for (let i = -4; i <= 4; i++) { cyl(.12, 11, iron, D, i * 2.6, 5.5, -7); const a = mesh(new T.TorusGeometry(1.3, .08, 8, 28, PI), iron, D, i * 2.6 + 1.3, 9, -7); a.castShadow = false; box(2.3, 7, .05, M('#FFE3AE', { emissive: '#FFCE7A', emissiveIntensity: .35 }), D, i * 2.6 + 1.3, 4.6, -7.4); }
for (const q of [-1, 1]) { box(.26, 7.6, .3, wood, D, q * 1.55, 3.8, 0); for (let i = 0; i < 24; i++) { const k = box(.16, .16, .2, wood2, D, q * 1.38, .5 + i * .28, 0); k.rotation.z = PI / 4; } } box(3.9, .34, .5, wood, D, 0, 7.55, 0);
const plat = new T.Group(); D.add(plat); box(2.5, .18, 1.6, wood2, plat, 0, 0, 0); box(.12, 2.4, .12, wood, plat, -1.15, 1.2, 0); box(.12, 2.4, .12, wood, plat, 1.15, 1.2, 0); box(2.6, .16, .2, wood, plat, 0, 2.45, 0); const pawl = [-1, 1].map((q) => { const p = box(.4, .12, .18, M('#FF3D5E', { emissive: '#FF1E46', emissiveIntensity: .5 }), plat, q * 1.15, 2.2, .1); return p; });
const otis = guy('#7A2E3A', '#1D1A26'); otis.position.set(0, .09, .15); plat.add(otis); const rM = M('#FFF0C8', { roughness: .9 }), rU = rope(D, rM, .055), rL = rope(D, rM, .055), spD = sparks(D, 60, '#FFF0C8');
const axeman = guy('#2F6FB0', '#3A2A20'); axeman.position.set(-.85, 7.72, 0); axeman.rotation.y = PI / 2; D.add(axeman); const axe = new T.Group(); axeman.arms[0].add(axe); axe.position.y = -.44; const hd = cyl(.03, .9, wood2, axe, 0, 0, .35); hd.rotation.x = PI / 2; box(.05, .34, .22, M('#DDE6F5', { metalness: .5, roughness: .3 }), axe, 0, -.1, .75);
const crowd = [...Array(26)].map((_, i) => { const r = Math.floor(i / 9), g = guy(['#3F5FA8', '#8C3B4A', '#2F7F6B', '#B0702C', '#5B3F8C'][i % 5], ['#211B2A', '#5A3A22', '#2B2F45'][i % 3]); g.position.set((i % 9 - 4) * .92 + (r % 2) * .45, 0, 3 + r * .95); g.rotation.y = PI + (rnd(i) - .5) * .5; D.add(g); return g; });

// ---- shots. t = seconds in the shot, L = start/end of each line inside it, d = shot length
const look = (px, py, pz, tx, ty, tz, fov = 42) => { cam.fov = fov; cam.position.set(px, py, pz); cam.up.set(0, 1, 0); cam.lookAt(tx, ty, tz); cam.updateProjectionMatrix(); };
const shake = (t, k) => { cam.position.x += Math.sin(t * 71) * k; cam.position.y += Math.sin(t * 93 + 1) * k; };
function shotLift(t, snap) { // one cable breaks; the last shot runs into this one, for a seamless loop
  const s = t - snap, dip = s > 0 ? -.2 * Math.exp(-s * 3.2) * Math.sin(s * 17) : 0; shaft.position.y = 0; car.position.y = dip; car.rotation.z = s > 0 ? .02 * Math.exp(-s * 2) * Math.sin(s * 11) : 0;
  cables([-1, -1, s, -1, -1, -1], dip, t); sp.go(s, cx(2), dip + 3.85, .05, 3.6, .9); return s; }
const SHOTS = [
  (t, L, d) => { const s = shotLift(t, .3), u = eio(pr(t, 0, d)), f = pr(t, L[1][0], L[1][0] + .5); hero.pose(.85 * eo(pr(t, .32, .6)) * (1 - f), eo(pr(t, .3, .5)) * (1 - f), t); look(lp(.5, 1.7, u), lp(4.3, 1.9, u), lp(6.6, 5.6, u), 0, lp(1.75, 1.35, u), 0); if (s > 0) shake(t, .05 * Math.exp(-s * 5)); return A; },
  (t, L, d) => { shaft.position.y = 0; car.position.y = car.rotation.z = 0; cables(Array(N).fill(-1), 0, t); sp.visible = false; for (let i = 0; i < N; i++) { const on = t > L[1][0] - .1 + i * .16; up[i].material = lo[i].material = on ? hotM : cabM; } const u = eio(pr(t, 0, d)); hero.pose(0); look(lp(-2.6, 1.5, u), lp(5.4, 4.9, u), lp(3.1, 3.3, u), 0, lp(3.2, 3.9, u), 0); return A; },
  (t, L, d) => { const a = .25, ts = [...Array(N)].map((_, i) => t - a - i * .09), f = Math.max(0, t - a - .55); for (let i = 0; i < N; i++) up[i].material = lo[i].material = cabM; shaft.position.y = (4.5 * f * f) % (FL * 2); car.position.y = -.12 * eo(pr(t, a, a + .4)); car.rotation.z = .035 * Math.sin(t * 13) * pr(t, a, a + .5); cables(ts, car.position.y, t); sp.go(t - a, 0, 3.8, 0, 4.4, 1); hero.pose(eo(pr(t, a, a + .3)), eo(pr(t, a, a + .3)), t); hero.position.y = .08 + .28 * eo(pr(t, a + .5, a + 1)); look(1.1, lp(5.2, -.4, eio(pr(t, a, d))), 5.9, 0, 1.7, 0, lp(42, 58, pr(t, a, d))); shake(t, .025 * pr(t, a, d)); return A; },
  (t, L, d) => { const k = L[1][0] + (L[1][1] - L[1][0]) * .62, s = t - k, x = Math.min(t, k); wh.rotation.z = -(1.5 * x + 2.6 * x * x) + (s > 0 ? .12 * Math.exp(-s * 6) * Math.sin(s * 40) : 0); const o = eio(pr(t, .4, k)); fly.forEach((a) => { a.rotation.z = lp(.55, -1.15, o); }); latch.position.y = lp(-2.75, -2.1, bk(pr(t, k - .1, k + .06))); red.intensity = 55 * o * (.7 + .3 * Math.sin(t * 24)); spB.go(s, 0, -1.4, .3, 4.5, .9); look(lp(-1.7, .5, eio(pr(t, 0, d))), lp(.9, -.5, eio(pr(t, 0, d))), lp(8, 7.2, eio(pr(t, 0, d))), 0, -.45, 0); if (s > 0) shake(t, .09 * Math.exp(-s * 6)); return B; },
  (t, L, d) => { const g = .55, e = L[1][0], c = L[1][0] - .05; if (t < c) { const x = Math.min(t, g), y = Math.max(0, t - g), D2 = c - g; rail.position.y = (9 * x + 9 * (y - y * y / (2 * D2))) % 2; const u = bk(pr(t, g - .22, g)); jaws.forEach((j, i) => { j.position.x = (i ? 1 : -1) * lp(.72, .23, u); j.position.y = lp(-.35, 0, u); }); const v = t > g ? 1 - y / D2 : 0; hot.intensity = 60 * v; spC.go(t > g ? .02 + ((t - g) % .55) : -1, -.23, .7, .3, 4.8, .5); spC2.go(t > g + .25 ? .02 + ((t - g - .25) % .55) : -1, .23, .7, .3, 4.8, .5); look(lp(1.9, -.9, pr(t, 0, c)), lp(1.1, .3, pr(t, 0, c)), lp(5.6, 4.7, pr(t, 0, c)), 0, .1, 0); shake(t, .04 * v); return C; }
    const s = t - c; for (let i = 0; i < N; i++) up[i].visible = false; shaft.position.y = 0; car.position.y = -.1 * Math.exp(-s * 5) * Math.cos(s * 22); car.rotation.z = 0; cables(Array(N).fill(4), car.position.y, t); sp.visible = false; hero.position.y = .08; hero.pose(.75 * (1 - eo(pr(s, .1, .5))), 1 - eo(pr(s, .3, .7)), t); look(lp(.4, -.5, eo(pr(s, 0, 1.6))), 1.7, lp(5.6, 4.6, eo(pr(s, 0, 1.6))), 0, 1.2, 0); shake(t, .05 * Math.exp(-s * 6)); return A; },
  (t, L, d) => { const k = L[1][1] - .28, s = t - k, y = 3.4 - .3 * (s > 0 ? Math.min(1, (s / .22) ** 2) : 0) + (s > .22 ? .03 * Math.exp(-(s - .22) * 9) * Math.sin(s * 45) : 0); plat.position.y = y; const top = y + 2.5, cut = 7.2; if (s < 0) { rL.set([V(0, top, 0), V(0, (top + cut) / 2, 0), V(0, cut, 0)]); rU.set([V(0, cut, 0), V(0, 7.6, 0), V(0, 8, 0)]); } else { const q = eo(pr(s, 0, .6)); rL.set([V(0, top, 0), V(.12 * q, top + .6 - .2 * q, .1), V(.5 * q, cut - .9 * q, .2 * q), V(.85 * q, cut - 1.5 * q, .35 * q)]); rU.set([V(0, 7.25 + .1 * q, 0), V(.05, 7.5, 0), V(0, 8, 0)]); }
    pawl.forEach((p, i) => { p.position.x = (i ? 1 : -1) * lp(1.12, 1.28, bk(pr(s, .05, .22))); }); spD.go(s, 0, 7.2, .1, 3, .8); const sw = pr(t, k - .7, k - .15), hit = pr(t, k - .15, k); axeman.arms.forEach((a, i) => { a.rotation.z = 0; a.rotation.x = -lp(lp(.9, 2.7, eio(sw)), .75, hit); });
    const joy = pr(t, L[3][0] + .1, L[3][0] + .5); otis.pose(lp(.25 * eo(pr(t, .6, 1.2)), .95, eo(joy)), 0, t); crowd.forEach((g, i) => { const j = joy * Math.abs(Math.sin(t * 8 + i * 1.7)); g.position.y = j * .3; g.pose(joy * .9, 0, t); });
    const a = eio(pr(t, 0, L[1][0])), b = eio(pr(t, L[1][0] + .4, k - .2)), c = eio(pr(s, .02, .55)); look(lp(lp(lp(-3.2, .6, a), 2.6, b), .9, c), lp(lp(lp(1.5, 3, a), 7.6, b), 4.6, c), lp(lp(lp(12.5, 11, a), 7.4, b), 8.2, c), 0, lp(lp(lp(3, 3.8, a), 7.3, b), 4.3, c), 0, 44); if (s > 0) shake(t, .05 * Math.exp(-s * 6)); return D; },
  (t, L, d) => { for (let i = 0; i < N; i++) up[i].visible = true; hero.position.y = .08; shotLift(t, 99); const u = eio(pr(t, 0, d)); hero.pose(.0, 0, t); look(lp(0, .5, u), lp(1.8, 4.3, u), lp(4.4, 6.6, u), 0, lp(1.35, 1.75, u), 0); return A; },
];

// ---- compositor: glow, vignette, captions
const cv = document.getElementById('c'), c = cv.getContext('2d'), mk = (w, h) => { const k = document.createElement('canvas'); k.width = w; k.height = h; return k; }, BL = mk(270, 480), bl = BL.getContext('2d');
const TL = window.TL, HOT = new Set(window.HOT);
const caps = TL.lines.flatMap((l) => { const w = l.text.split(' '), n = w.map((x) => x.replace(/[^\p{L}\p{N}]/gu, '').length + 1.2 + (/[,.?]$/.test(x) ? 1 : 0)), S = n.reduce((a, b) => a + b, 0); let k = 0; const ws = w.map((x, i) => { const at = l.at + (l.end - l.at) * k / S; k += n[i]; return { x, at }; });
  const out = []; let cur = []; ws.forEach((q, i) => { cur.push(q); const ch = cur.map((z) => z.x).join(' ').length, nx = ws[i + 1]; if (!nx || /[,.?]$/.test(q.x) || (ch >= 13 && ws.length - i > 2) || cur.length === 4) { out.push({ ws: cur, from: cur[0].at, to: nx ? nx.at : l.end + .3 }); cur = []; } }); return out; });
caps.forEach((q, i) => { const n = caps[i + 1]; if (n) q.to = Math.min(q.to, n.from); else q.to = TL.total; q.to = Math.min(q.to, TL.cuts.find((x) => x > q.from + .01)); });
function caption(t) { const q = caps.find((z) => t >= z.from - .02 && t < z.to - .02); if (!q) return; let sz = 104; const y = 1470; c.save(); c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; const f = () => { c.font = `${sz}px Blk`; c.letterSpacing = -sz * .025 + 'px'; }; f();
  const sp = () => sz * .25, wd = () => q.ws.reduce((a, z) => a + c.measureText(z.x).width + sp(), -sp()); const k = wd(); if (k > 900) { sz *= 900 / k; f(); } const pop = bk(pr(t, q.from - .02, q.from + .14)); c.translate(W / 2, y); c.scale(.8 + .2 * pop, .8 + .2 * pop); let x = -wd() / 2;
  for (const z of q.ws) { const w = c.measureText(z.x).width, on = t >= z.at - .03; c.shadowColor = 'rgba(0,0,20,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 8; c.strokeStyle = '#0A0A1E'; c.lineWidth = sz * .2; c.strokeText(z.x, x, 0); c.shadowColor = 'transparent'; c.fillStyle = HOT.has(z.x.replace(/[.,?…]/g, '')) ? '#FFD92E' : '#FFFFFF'; c.globalAlpha = on ? 1 : .55; c.fillText(z.x, x, 0); c.globalAlpha = 1; x += w + sp(); } c.restore(); }
window.render = (t) => { let i = 0; while (i < SHOTS.length - 1 && t >= TL.cuts[i + 1]) i++; const a = TL.cuts[i], L = TL.lines.filter((l) => l.scene === i).map((l) => [l.at - a, l.end - a]), d = TL.cuts[i + 1] - a, s = t - a;
  up.forEach((r) => { r.visible = true; }); gl.render(SHOTS[i](s, L, d), cam); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.drawImage(gl.domElement, 0, 0, W, H);
  bl.filter = 'blur(6px) brightness(.85) contrast(1.5)'; bl.drawImage(cv, 0, 0, 270, 480); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .26; c.drawImage(BL, 0, 0, W, H); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  const v = c.createRadialGradient(W / 2, H * .47, 700, W / 2, H * .47, 1250); v.addColorStop(0, 'rgba(5,3,25,0)'); v.addColorStop(1, 'rgba(5,3,25,.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (i && s < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - s / .12)})`; c.fillRect(0, 0, W, H); } caption(t); };
window.ready = true;
