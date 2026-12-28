"""Original soundtrack of the lift preview: synth score, effects on the 3D events, voice on top. Writes audio.wav."""
import json, os, subprocess, sys
D0 = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D0, '../../engine/savoir'))
from synth import *
J = json.load(open(D0 + '/timeline.json')); D, C, L = J['total'], J['cuts'], J['lines']; m = Mix(D)
gov = L[6]['at'] + (L[6]['end'] - L[6]['at']) * .62; cut = L[10]['end'] - .28; stop = L[8]['at'] - .05
prog = [[45, 57, 60, 64], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62]]
for i in range(int(D // 3) + 1):
    c = prog[i % 4]; m.add(pad([mtof(x) for x in c[1:]], 3.5, bright=1400), max(0, i * 3 - .2), .26, 'pad'); b = t_axis(3)
    m.add(np.tanh(osc(mtof(c[0] - 12), 3) * 1.4) * np.minimum(1, (3 - b) * 5) * np.minimum(1, b * 20), i * 3, .2, 'bass')
kicks = []
for k in range(int(D * 2)):
    t = k * .5
    if C[1] <= t < C[2] or C[3] <= t < C[4] or C[5] <= t < cut - 1: m.add(kick(), t, .42, 'drum'); kicks.append(t)
    m.add(pluck(mtof(prog[int(t / 3) % 4][1 + k % 3] + 12), .5, .7), t, .1, 'arp', p=.4 * np.sin(k)); m.add(click(), t + .25, .1, 'drum', p=.3)
def snap(at, g=.5): m.add(ping(620, .5), at, g * .5); m.add(impact(1.2), at, g); m.add(click(.05, False), at, g)
snap(.3, .8)
for i in range(6): m.add(blip(900 + i * 160), L[3]['at'] - .1 + i * .16, .22, p=-.4 + i * .16); snap(C[2] + .25 + i * .09, .3)
m.add(sweep_lp(noise(1.7), 300, 3500) * np.linspace(0, 1, int(1.7 * SR)), C[2] + .3, .16)
m.add(riser(gov - C[3], 120, 2200), C[3], .24); snap(gov, .8)
n = stop - C[4] - .5; m.add(fft_filter(noise(n), 1800, 6500) * np.linspace(1, .15, int(n * SR)), C[4] + .55, .13); snap(C[4] + .5, .5); m.add(impact(2), stop, .6); m.add(shimmer(2), stop + .3, .14)
m.add(whoosh(.5), cut - .4, .4); snap(cut, .7); m.add(impact(1.6), cut + .24, .7); m.add(shimmer(2.2), L[12]['at'], .2)
for c in C[1:-1]: m.add(whoosh(.7), c - .4, .3)
m.duck('pad', kicks, .4); m.duck('bass', kicks, .5)
out = m.render(reverb_send={'arp': .5, 'fx': .2, 'pad': .2}) * .5
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', D0 + '/voice.wav', '-af', 'highpass=f=80,equalizer=f=3200:t=q:w=1:g=3,loudnorm=I=-15:TP=-2', '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'], check=True, stdout=subprocess.PIPE).stdout, np.float32)
V = np.zeros(m.n); V[:min(m.n, len(v))] = v[:m.n]; act = np.zeros(m.n)
for l in L: act[int(max(0, l['at'] - .08) * SR):int((l['end'] + .05) * SR)] = 1
k = int(.15 * SR); act = np.convolve(act, np.ones(k) / k, 'same'); out = np.tanh(out * (1 - .62 * act)[:, None] + V[:, None] * 1.1)
with wave.open(D0 + '/audio.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32000).astype(np.int16).tobytes())
