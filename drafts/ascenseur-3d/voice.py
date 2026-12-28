"""Free French voice (Piper "siwis", CC-BY 4.0) and timeline. Usage: python3 voice.py <model.onnx> <out dir>"""
import json, sys, wave
import numpy as np
from piper import PiperVoice, SynthesisConfig
model, out = sys.argv[1:3]
SCENES = [
    ["Le câble de ton ascenseur casse.", "Et pourtant, tu ne vas pas t'écraser."],
    ["D'abord, il n'y a pas un seul câble.", "Il y en a souvent quatre à huit."],
    ["Et si tous les câbles lâchent ?"],
    ["La cabine prend de la vitesse.", "Une roue tourne trop vite, et déclenche le frein."],
    ["Des mâchoires attrapent les rails.", "La cabine s'arrête."],
    ["En mille huit cent cinquante-quatre, un inventeur le prouve devant la foule.", "Debout sur la plateforme, il fait couper la corde.",
     "Elle tombe de quelques centimètres.", "Et s'arrête."],
    ["Alors détends-toi.", "Même si"],
]
SHOW = {"En mille huit cent cinquante-quatre, un inventeur le prouve devant la foule.": "En 1854, un inventeur le prouve devant la foule.",
        "Il y en a souvent quatre à huit.": "Il y en a souvent 4 à 8.", "Même si": "Même si…"}
v = PiperVoice.load(model); sr = v.config.sample_rate
t, lines, cuts, clips = .1, [], [0], []
for s, sc in enumerate(SCENES):
    for i, x in enumerate(sc):
        a = np.concatenate([c.audio_int16_array for c in v.synthesize(x, SynthesisConfig(length_scale=1.0, noise_scale=.5, noise_w_scale=.6))]).astype(float) / 32768
        nz = np.where(abs(a) > .012)[0]; a = a[max(0, nz[0] - 300):nz[-1] + 1200]
        d = len(a) / sr; lines.append(dict(scene=s, text=SHOW.get(x, x), at=round(t, 3), end=round(t + d, 3))); clips.append((t, a))
        t += d + (.16 if i < len(sc) - 1 else 0)
    if s < len(SCENES) - 1: t += .22; cuts.append(round(t, 3)); t += .12
total = round((t + .02) * 30) / 30; cuts.append(total)
y = np.zeros(int(total * sr) + sr)
for at, a in clips: i = int(at * sr); y[i:i + len(a)] += a
w = wave.open(out + '/voice.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
w.writeframes((np.clip(y[:int(total * sr)], -1, 1) * 32000).astype(np.int16).tobytes()); w.close()
json.dump(dict(total=total, cuts=cuts, lines=lines), open(out + '/timeline.json', 'w'), ensure_ascii=False, indent=1)
print(total, cuts)
