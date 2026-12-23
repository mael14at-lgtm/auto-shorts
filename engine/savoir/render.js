#!/usr/bin/env node
// Render a "savoir caché" video (1080x1920, 30 fps) from scripts/NNNN.json + scripts/NNNN.scenes.js.
// Usage: node engine/savoir/render.js <script.json> <out.mp4>
//        node engine/savoir/render.js <script.json> <out.png> --stills   (one row per scene, 7 instants)
const fs = require('fs'), os = require('os'), path = require('path');
const { spawn, execFileSync } = require('child_process');
const { chromium } = require('playwright');
const FPS = 30, LEAD0 = 0.4, LEAD = 0.35, TAIL = 0.35;

// Scene i speaks the next `say.split(' ')` words of script.words (ElevenLabs timings). Cuts snap to half beats (120 BPM).
function timeline(script) {
  const all = (script.words || []).filter((w) => /[\p{L}\p{N}]/u.test(w.text));
  const cuts = [0], scenes = [], vo = [];
  let k = 0;
  script.scenes.forEach((s, i) => {
    const t0 = cuts[i], lead = i ? LEAD : LEAD0, last = i === script.scenes.length - 1;
    const n = s.say.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
    let len = 1.6 + n * 0.36, words = [];
    if (all.length) {
      const ws = all.slice(k, k + n); k += n;
      if (ws.length !== n) throw new Error(`Scene ${i + 1}: not enough voice words, check that "say" matches the generated text`);
      const strip = (x) => x.toLowerCase().replace(/[’]/g, "'").replace(/[^\p{L}\p{N}'-]/gu, '');
      s.say.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).forEach((w, j) => {
        if (strip(w) !== strip(ws[j].text)) throw new Error(`Scene ${i + 1}: "${w}" in say, but the voice says "${ws[j].text}"`);
      });
      const a = ws[0].start, b = ws[n - 1].end;
      vo.push({ from: a, to: b, at: t0 + lead });
      words = ws.map((w) => ({ text: w.text, at: lead + w.start - a }));
      len = lead + (b - a) + TAIL;
    }
    len = Math.max(len + (last ? 0.5 : 0), s.min || 3);
    cuts.push(t0 + Math.ceil(len * 2) / 2);
    scenes.push({ words });
  });
  if (all.length && k !== all.length) throw new Error(`${all.length - k} voice words left over: "say" fields do not cover the whole voice`);
  return { cuts, scenes, vo, total: cuts[cuts.length - 1] };
}

async function open(scenesFile, tl) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', (e) => { console.error('Page error:', e.message); process.exit(1); });
  await page.goto('file://' + path.join(__dirname, 'template.html'));
  await page.addScriptTag({ path: scenesFile });
  await page.evaluate(() => Promise.all(['Blk', 'Bld', 'Txt'].map((f) => document.fonts.load('50px ' + f))));
  const info = await page.evaluate((x) => window.setup(x), tl);
  return { browser, page, info };
}

async function main() {
  const [sp, out, flag] = process.argv.slice(2);
  if (!sp || !out) { console.error('Usage: render.js <script.json> <out.mp4|out.png> [--stills]'); process.exit(1); }
  const script = JSON.parse(fs.readFileSync(sp, 'utf8')), dir = path.dirname(path.resolve(sp));
  const scenesFile = path.resolve(sp).replace(/\.json$/, '.scenes.js');
  if (!fs.existsSync(scenesFile)) throw new Error('Missing drawings: ' + scenesFile);
  const tl = timeline(script);
  if (tl.total < 15 || tl.total > 60) throw new Error(`Duration ${tl.total}s outside 15-60 s`);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sv-'));
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  const first = await open(scenesFile, tl);

  if (flag === '--stills') {
    let i = 0;
    for (let s = 0; s < tl.scenes.length; s++) for (const f of [0.06, 0.2, 0.35, 0.5, 0.65, 0.8, 0.94]) {
      await first.page.evaluate((t) => window.render(t), tl.cuts[s] + (tl.cuts[s + 1] - tl.cuts[s]) * f);
      await first.page.screenshot({ path: path.join(tmp, String(i++).padStart(3, '0') + '.png') });
    }
    await first.browser.close();
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, '%03d.png'), '-vf', `scale=270:-1,tile=7x${tl.scenes.length}`, '-frames:v', '1', '-update', '1', out]);
  } else {
    await first.browser.close();
    const job = { ...tl, info: first.info, voice: script.voice ? path.resolve(dir, script.voice) : null, seed: script.number || 1 };
    if (job.voice && !fs.existsSync(job.voice)) throw new Error('Voice file not found: ' + job.voice);
    if (job.voice && !tl.vo.length) throw new Error('"voice" is set but "words" is missing');
    fs.writeFileSync(path.join(tmp, 'job.json'), JSON.stringify(job));
    const wav = path.join(tmp, 'a.wav');
    const audio = new Promise((res, rej) => spawn('python3', [path.join(__dirname, 'audio.py'), path.join(tmp, 'job.json'), wav], { stdio: 'inherit' })
      .on('close', (c) => (c ? rej(new Error('audio.py exit ' + c)) : res())));
    const frames = Math.round(tl.total * FPS), N = Math.max(1, Math.min(4, os.cpus().length));
    const parts = Promise.all(Array.from({ length: N }, async (_, k) => {
      const part = path.join(tmp, `p${k}.mp4`), w = await open(scenesFile, tl);
      const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
        '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', '-pix_fmt', 'yuv420p', part], { stdio: ['pipe', 'inherit', 'inherit'] });
      const closed = new Promise((res, rej) => ff.on('close', (c) => (c ? rej(new Error('ffmpeg exit ' + c)) : res())));
      closed.catch(() => {}); ff.stdin.on('error', () => {});
      for (let f = Math.floor(frames * k / N); f < Math.floor(frames * (k + 1) / N); f++) {
        await w.page.evaluate((t) => window.render(t), f / FPS);
        const jpg = await w.page.screenshot({ type: 'jpeg', quality: 95 });
        if (!ff.stdin.write(jpg)) await Promise.race([new Promise((r) => ff.stdin.once('drain', r)), closed]);
      }
      ff.stdin.end(); await closed; await w.browser.close();
      return part;
    }));
    const [files] = await Promise.all([parts, audio]);
    fs.writeFileSync(path.join(tmp, 'l.txt'), files.map((f) => `file '${f}'`).join('\n'));
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'l.txt'), '-i', wav, '-map', '0:v', '-map', '1:a',
      '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', out]);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(JSON.stringify({ out, duration: tl.total, cuts: tl.cuts }));
}
main().catch((e) => { console.error(e.message || e); process.exit(1); });
