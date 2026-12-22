#!/usr/bin/env node
// Render a 9:16 (1080x1920) kinetic-typography motion-design video from a script JSON.
// Usage: node engine/render.js <script.json> <out.mp4>
//        node engine/render.js <script.json> <out.mp4> --audio    (rebuild only the sound of an existing render)
//        node engine/render.js <script.json> <out.png> --stills   (contact sheet: 7 frames per scene, for QA)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn, spawnSync, execFileSync } = require('child_process');
const { chromium } = require('playwright');

const FPS = 60, W = 1080, H = 1920, SR = 44100;
const BPM = 100, BEAT = 60 / BPM;
// Voice-over: each scene's line starts VO_LEAD s after the cut (first scene: VO_LEAD0), and the scene
// lasts at least until VO_TAIL s after the line ends.
const VO_LEAD = 0.6, VO_LEAD0 = 0.5, VO_TAIL = 0.9, VO_LUFS = -16.3;

// Scene length = travel + reveal + reading time, snapped to whole beats so cuts land on the music.
function timeline(script) {
  let t = 0;
  const scenes = script.scenes.map((s, i) => {
    const txt = [s.text, s.prefix, s.label, s.lead, s.from, s.to, ...(s.lines || [])].filter(Boolean).join(' ');
    const words = txt.split(/ +/).filter(Boolean).length;
    const extra = { swap: (s.options || []).length * 0.42 + 0.6, count: 1.4, strike: 1.3, stack: 0.4, split: 0.3,
      eyes: 1.4, sign: 1.4, bubbles: 2.2, crowd: 1.0, dust: 2.8, panels: 1.8, button: 0.6 }[s.anim] || 0;
    const last = i === script.scenes.length - 1;
    let raw = 2.0 + words * 0.32 + extra + (last ? 1.2 : 0);
    if (s.vo) raw = Math.max(raw, (i ? VO_LEAD : VO_LEAD0) + (s.vo[1] - s.vo[0]) + VO_TAIL + (last ? 1.2 : 0));
    const dur = Math.max(4, Math.round(raw / BEAT)) * BEAT;
    const out = { ...s, start: t, end: t + dur };
    t += dur;
    return out;
  });
  return { scenes, total: t };
}

// ---------- music + sound design, all synthesized (royalty free) ----------
// Decode the voice file and lay each scene's line (script.scenes[i].vo = [start, end] in the file) on the timeline.
function voiceTrack(file, tl, n) {
  // ElevenLabs takes vary by several dB: bring every voice to the same loudness, with a limiter on the peaks.
  const log = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const lufs = parseFloat((log.match(/I:\s+(-?[\d.]+) LUFS/g) || ['']).pop().replace(/[^\d.-]/g, ''));
  if (!(lufs > -60)) throw new Error('Voice file is silent or unreadable: ' + file);
  const raw = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', file, '-af', `volume=${(VO_LUFS - lufs).toFixed(2)}dB,alimiter=limit=0.95:level=false`, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 30 });
  const src = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
  const V = new Float32Array(n);
  tl.scenes.forEach((s, i) => {
    if (!s.vo) return;
    const a = Math.max(0, Math.floor((s.vo[0] - 0.04) * SR)), b = Math.min(src.length, Math.ceil((s.vo[1] + 0.12) * SR));
    const at = Math.floor((s.start + (i ? VO_LEAD : VO_LEAD0)) * SR), fade = Math.floor(0.01 * SR);
    for (let j = a; j < b; j++) {
      const e = Math.min(1, (j - a) / fade, (b - j) / fade);
      if (at + j - a < n) V[at + j - a] += src[j] * e;
    }
  });
  return V;
}

function synthAudio(tl, events, seed, voiceFile) {
  const n = Math.ceil((tl.total + 0.3) * SR);
  const M = new Float32Array(n), FX = new Float32Array(n);
  const V = voiceFile ? voiceTrack(voiceFile, tl, n) : null;
  let s = seed >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const add = (B, i, v) => { if (i >= 0 && i < n) B[i] += v; };

  // Progression: vi - IV - I - V in A minor / C major (uplifting pop feel)
  const prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
  const roots = [33, 29, 36, 31];
  const beats = Math.ceil(tl.total / BEAT) + 2;
  const duck = new Float32Array(n).fill(1);
  for (let b = 0; b < beats; b++) {
    const t0 = b * BEAT, i0 = Math.floor(t0 * SR), bar = Math.floor(b / 4), ch = prog[bar % 4], intro = b < 4;
    // kick on every beat (half-time in the intro)
    if (!intro || b % 2 === 0) for (let j = 0; j < SR * 0.35; j++) {
      const t = j / SR; add(M, i0 + j, 0.55 * Math.sin(2 * Math.PI * (45 + 110 * Math.exp(-t * 28)) * t) * Math.exp(-t * 9));
      if (i0 + j < n) duck[i0 + j] = Math.min(duck[i0 + j], 0.45 + 0.55 * Math.min(1, t / 0.22));
    }
    // clap on 2 and 4
    if (!intro && b % 2 === 1) { let lp = 0; for (let j = 0; j < SR * 0.18; j++) { const t = j / SR; const x = rnd(); const hp = x - lp; lp = x; add(M, i0 + j, 0.22 * hp * (Math.exp(-t * 30) + 0.5 * Math.exp(-Math.abs(t - 0.012) * 60))); } }
    // hats on 8ths
    for (const h of [0, 0.5]) { const j0 = i0 + Math.floor(h * BEAT * SR); let lp = 0; for (let j = 0; j < SR * 0.04; j++) { const x = rnd(); const hp = x - lp; lp = x; add(M, j0 + j, (h ? 0.07 : 0.045) * hp * Math.exp(-j / SR * 90)); } }
    // bass: root on 8ths, plucky saw
    const f = mtof(roots[bar % 4] + 12);
    for (const h of [0, 0.5]) {
      const j0 = i0 + Math.floor(h * BEAT * SR);
      for (let j = 0; j < SR * BEAT * 0.45; j++) { const t = j / SR, ph = (f * t) % 1; add(M, j0 + j, 0.12 * (2 * ph - 1) * Math.exp(-t * 6) * (1 - Math.exp(-t * 400))); }
    }
    // chord stabs on the off-beat
    if (!intro || b % 4 === 3) {
      const j0 = i0 + Math.floor(0.5 * BEAT * SR);
      ch.forEach((m) => { const fr = mtof(m + 12); for (let j = 0; j < SR * 0.28; j++) { const t = j / SR; add(M, j0 + j, 0.035 * (Math.sin(2 * Math.PI * fr * t) + 0.5 * Math.sin(4 * Math.PI * fr * t)) * Math.exp(-t * 11)); } });
    }
  }
  // airy pad
  for (let i = 0; i < n; i++) {
    const t = i / SR, ch = prog[Math.floor(t / (BEAT * 4)) % 4];
    let v = 0; ch.forEach((m) => { const f = mtof(m); v += Math.sin(2 * Math.PI * f * t) + 0.5 * Math.sin(2 * Math.PI * f * 1.004 * t); });
    M[i] += 0.01 * v * Math.min(1, t / 1.5);
  }
  // ---- sound effects from animation cues ----
  const last = {};
  events.forEach(({ t, type }) => {
    if (last[type] !== undefined && t - last[type] < 0.045) return; last[type] = t;
    const i0 = Math.floor(t * SR);
    if (type === 'impact') {
      for (let j = 0; j < SR * 0.45; j++) { const tt = j / SR; add(FX, i0 + j, 0.38 * Math.sin(2 * Math.PI * (40 + 90 * Math.exp(-tt * 25)) * tt) * Math.exp(-tt * 10) + 0.1 * rnd() * Math.exp(-tt * 45)); }
    } else if (type === 'whoosh' || type === 'swish') {
      const len = type === 'whoosh' ? 0.6 : 0.35, amp = type === 'whoosh' ? 0.5 : 0.22, j0 = i0 - Math.floor(len * 0.6 * SR); let lp = 0;
      for (let j = 0; j < SR * len; j++) { const ph = j / (SR * len), env = Math.sin(Math.PI * ph) ** 2; lp += (0.02 + 0.3 * ph) * (rnd() - lp); add(FX, j0 + j, amp * lp * env); }
    } else if (type === 'tick') {
      for (let j = 0; j < SR * 0.03; j++) { const tt = j / SR; add(FX, i0 + j, 0.12 * Math.sin(2 * Math.PI * 2400 * tt) * Math.exp(-tt * 160)); }
    } else if (type === 'pop') {
      let ph = 0; for (let j = 0; j < SR * 0.12; j++) { const tt = j / SR; ph += 2 * Math.PI * (500 + 1400 * Math.exp(-tt * 40)) / SR; add(FX, i0 + j, 0.2 * Math.sin(ph) * Math.exp(-tt * 28)); }
    } else if (type === 'scratch') {
      let lp = 0; for (let j = 0; j < SR * 0.25; j++) { const tt = j / SR; lp += 0.5 * (rnd() - lp); add(FX, i0 + j, 0.2 * lp * Math.sin(Math.PI * tt / 0.25)); }
    }
  });
  const pcm = Buffer.alloc(44 + n * 4);
  pcm.write('RIFF', 0); pcm.writeUInt32LE(36 + n * 4, 4); pcm.write('WAVE', 8);
  pcm.write('fmt ', 12); pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(2, 22);
  pcm.writeUInt32LE(SR, 24); pcm.writeUInt32LE(SR * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34);
  pcm.write('data', 36); pcm.writeUInt32LE(n * 4, 40);
  // Ducking under the voice: smoothed envelope, music down to 30 %, FX to 60 %.
  const vd = new Float32Array(n).fill(1);
  if (V) {
    let env = 0; const att = 1 - Math.exp(-1 / (0.03 * SR)), rel = 1 - Math.exp(-1 / (0.35 * SR));
    const look = Math.floor(0.08 * SR);
    for (let i = 0; i < n; i++) { const x = Math.abs(V[Math.min(n - 1, i + look)]) > 0.01 ? 1 : 0; env += (x - env) * (x > env ? att : rel); vd[i] = 1 - 0.7 * env; }
  }
  const dl = Math.floor(0.011 * SR); // tiny Haas delay on FX for width
  for (let i = 0; i < n; i++) {
    const t = i / SR, fade = Math.max(0, Math.min(1, (tl.total - t) / 1.5, t / 0.02));
    const m = M[i] * duck[i] * 0.9 * vd[i], fxg = V ? 0.6 + 0.4 * vd[i] : 1, v = V ? V[i] * 1.15 : 0;
    const lim = (x) => (V ? Math.tanh(x) : x);
    const l = lim(Math.tanh((m + FX[i] * fxg) * 1.3) * (V ? 0.55 : 1) + v) * fade, r = lim(Math.tanh((m + (i >= dl ? FX[i - dl] : 0) * fxg) * 1.3) * (V ? 0.55 : 1) + v) * fade;
    pcm.writeInt16LE(Math.round(l * 0.88 * 32767), 44 + i * 4);
    pcm.writeInt16LE(Math.round(r * 0.88 * 32767), 46 + i * 4);
  }
  return pcm;
}

async function openPage(script, tl) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'template.html'));
  await page.evaluate(() => Promise.all(['900 50px Blk', '700 50px Bld', '600 50px Txt'].map((f) => document.fonts.load(f))));
  const names = await page.evaluate(() => window.ANIM_NAMES);
  const bad = tl.scenes.filter((s) => !names.includes(s.anim)).map((s) => s.anim);
  if (bad.length) throw new Error(`Unknown anim(s): ${bad.join(', ')}. Allowed: ${names.join(', ')}`);
  const info = await page.evaluate((d) => window.setup(d), {
    scenes: tl.scenes, total: tl.total, accent: script.accent, palette: script.palette, handle: script.handle, seed: script.number || 1,
  });
  return { browser, page, events: info.events };
}

async function main() {
  const [scriptPath, outPath, flag] = process.argv.slice(2);
  if (!scriptPath || !outPath) { console.error('Usage: render.js <script.json> <out.mp4|out.png> [--stills]'); process.exit(1); }
  const script = JSON.parse(fs.readFileSync(scriptPath, 'utf8'));
  const tl = timeline(script);
  if (tl.total < 10 || tl.total > 90) throw new Error(`Duration ${tl.total.toFixed(1)}s outside 10-90s`);
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kt-'));
  const { browser, page, events } = await openPage(script, tl);

  if (flag === '--stills') {
    const rows = [];
    for (const [i, s] of tl.scenes.entries()) {
      const files = [];
      for (const f of [0.15, 0.25, 0.35, 0.5, 0.65, 0.8, 0.97]) {
        await page.evaluate((t) => window.render(t), s.start + (s.end - s.start) * f);
        const p = path.join(tmp, `s${i}_${f}.png`); await page.screenshot({ path: p }); files.push(p);
      }
      const row = path.join(tmp, `row${i}.png`);
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...files.flatMap((f) => ['-i', f]), '-filter_complex',
        files.map((_, j) => `[${j}]scale=270:-1[v${j}]`).join(';') + ';' + files.map((_, j) => `[v${j}]`).join('') + `hstack=${files.length}`, '-frames:v', '1', '-update', '1', row]);
      rows.push(row);
    }
    await browser.close();
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...rows.flatMap((f) => ['-i', f]), '-filter_complex',
      rows.length > 1 ? rows.map((_, j) => `[${j}]`).join('') + `vstack=${rows.length}` : 'null', '-frames:v', '1', '-update', '1', outPath]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(JSON.stringify({ out: outPath, scenes: tl.scenes.length, duration: +tl.total.toFixed(2) }));
    return;
  }

  const wav = path.join(tmp, 'audio.wav');
  const voiceFile = script.voice ? path.resolve(path.dirname(path.resolve(scriptPath)), script.voice) : null;
  if (voiceFile && !fs.existsSync(voiceFile)) throw new Error('Voice file not found: ' + voiceFile);
  fs.writeFileSync(wav, synthAudio(tl, events, (script.number || 1) * 31 + 7, voiceFile));
  await browser.close();
  if (flag === '--audio') {
    const mixed = path.join(tmp, 'out.mp4');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', outPath, '-i', wav, '-map', '0:v', '-map', '1:a',
      '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', mixed]);
    fs.copyFileSync(mixed, outPath);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(JSON.stringify({ out: outPath, audio: 'rebuilt' }));
    return;
  }
  // render(t) is pure, so the frames are split into contiguous parts rendered in parallel, then joined without re-encoding.
  const frames = Math.ceil(tl.total * FPS), N = Math.max(1, Math.min(4, os.cpus().length));
  let done = 0;
  const parts = await Promise.all(Array.from({ length: N }, async (_, k) => {
    const from = Math.floor(frames * k / N), to = Math.floor(frames * (k + 1) / N), part = path.join(tmp, `part${k}.mp4`);
    const w = await openPage(script, tl);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error',
      '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), part], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));
    closed.catch(() => {});
    ff.stdin.on('error', () => {});
    for (let f = from; f < to; f++) {
      await w.page.evaluate((t) => window.render(t), f / FPS);
      const jpg = await w.page.screenshot({ type: 'jpeg', quality: 96 });
      if (!ff.stdin.write(jpg)) await Promise.race([new Promise((r) => ff.stdin.once('drain', r)), closed]);
      if (++done % 300 === 0) console.log(`frame ${done}/${frames}`);
    }
    ff.stdin.end();
    await closed;
    await w.browser.close();
    return part;
  }));
  const list = path.join(tmp, 'parts.txt');
  fs.writeFileSync(list, parts.map((f) => `file '${f}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-i', wav, '-map', '0:v', '-map', '1:a',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', outPath]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(JSON.stringify({ out: outPath, duration: +tl.total.toFixed(2), frames }));
}

module.exports = { timeline };
if (require.main === module) main().catch((e) => { console.error(e.message || e); process.exit(1); });
