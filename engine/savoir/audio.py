"""Soundtrack of a "savoir caché" video: original synth score, effects placed by the scenes, voice on top.
Usage: python3 audio.py job.json out.wav   (called by render.js)"""
import json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from synth import *

job = json.load(open(sys.argv[1]))
D, cuts, info, vo = job['total'], job['cuts'], job['info'], job['vo']
m = Mix(D); inner = cuts[1:-1]; last = cuts[-2]
key = [0, 2, -2, 3, -4][job['seed'] % 5]
prog = [[n + key for n in c] for c in [[45, 57, 60, 64, 71], [41, 53, 57, 60, 67], [48, 55, 60, 64, 71], [43, 55, 59, 62, 69]]]

for i in range(int(D // 4) + 1):
    c = prog[i % 4]; b = t_axis(4)
    m.add(pad([mtof(x) for x in c[1:]], 4.6, bright=1500), max(0, i * 4 - .3), .30, 'pad')
    m.add(np.tanh(osc(mtof(c[0] - 12), 4) * 1.4) * np.minimum(1, (4 - b) * 4) * np.minimum(1, b * 20), i * 4, .22, 'bass')
kicks = []
for k in range(int(D * 2)):
    t = k * .5; s = max(i for i, x in enumerate(cuts[:-1]) if x <= t)
    if cuts[1] <= t < last and not info[s]['quiet']:
        if k % 2 == 0: m.add(kick(), t, .55, 'drum'); kicks.append(t)
        m.add(click(), t + .25, .13, 'drum', p=.3)
    if t < last:
        c = prog[int(t / 4) % 4]
        for q in (0, .25):
            m.add(pluck(mtof(c[1 + (k * 2 + int(q * 4)) % 4] + 12), .5, .7), t + q, .10 + .05 * (t >= cuts[1]), 'arp', p=.45 * np.sin(k * 1.3 + q * 9))
m.add(impact(2.5), .02, .5)
for c in inner:
    m.add(whoosh(.8), max(0, c - .5), .40); m.add(impact(2), c, .38)
m.add(shimmer(2.6, 990), last + .1, .2)

fall = lambda: osc(np.linspace(620, 240, int(1.5 * SR)), 1.5, 'tri') * env_adsr(int(1.5 * SR), .05, .2, .6, .6)
FX = {'blip': (lambda: blip(1900), .22), 'alert': (lambda: blip(1200), .5), 'ping': (lambda: ping(1760), .3), 'tick': (lambda: click(.05), .6),
      'tock': (lambda: click(.05, False), .7), 'impact': (lambda: impact(2), .5), 'boom': (lambda: sub_boom(1.6), .4), 'whoosh': (lambda: whoosh(.6), .35),
      'riser': (lambda: riser(2.0, 120, 1800), .28), 'shimmer': (lambda: shimmer(2.2), .16), 'fall': (fall, .13)}
for i, s in enumerate(info):
    for j, (t, kind) in enumerate(s['sfx']):
        if kind not in FX: raise SystemExit(f'Unknown sfx "{kind}" in scene {i + 1}. Allowed: {", ".join(FX)}')
        make, gain = FX[kind]
        at = cuts[i] + t - (2.0 if kind == 'riser' else 0)  # a riser ends at the given time
        if at >= 0: m.add(make(), at, gain, p=.35 * (-1) ** j if kind in ('blip', 'tick', 'tock', 'ping') else 0)
m.duck('pad', kicks, .45); m.duck('bass', kicks, .6)
for b in m.buses: m.automate(b, [(0, 1), (D - 1.4, 1), (D, 0)])
out = m.render(reverb_send={'arp': .5, 'fx': .25, 'pad': .2}) * .5

if job['voice']:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', job['voice'], '-af', 'loudnorm=I=-16:TP=-2', '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'],
                         check=True, stdout=subprocess.PIPE).stdout
    v = np.frombuffer(raw, np.float32); V = np.zeros(m.n); act = np.zeros(m.n); f = int(.012 * SR)
    for p in vo:
        pre = min(.05, p['from'])
        x = v[int((p['from'] - pre) * SR):int((p['to'] + .09) * SR)].astype(float).copy()
        x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
        i = int((p['at'] - pre) * SR); j = min(m.n, i + len(x)); V[i:j] += x[:j - i]
        act[max(0, int((p['at'] - .12) * SR)):int((p['at'] + p['to'] - p['from'] + .1) * SR)] = 1
    n = int(.18 * SR); act = np.convolve(act, np.ones(n) / n, 'same')
    out = np.tanh(out * (1 - .66 * act)[:, None] + V[:, None])
with wave.open(sys.argv[2], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32000).astype(np.int16).tobytes())
