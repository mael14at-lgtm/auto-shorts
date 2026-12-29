#!/usr/bin/env python3
"""Voix off gratuite (Kokoro, licence Apache 2.0, voix française ff_siwis), quand ElevenLabs n'a plus de crédits.
Usage : python3 tools/voix_gratuite.py scripts/NNNN.json
Lit les champs "say", écrit voice/NNNN.mp3 et ajoute "voice" et "words" au script.
Le début et la fin de chaque scène sont exacts ; les mots à l'intérieur sont placés selon leur longueur."""
import json, os, re, subprocess, sys, urllib.request
MODELS = os.path.expanduser('~/.cache/kokoro')
URL = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
try:
    import kokoro_onnx, soundfile
except ImportError:
    subprocess.run([sys.executable, '-m', 'pip', 'install', '--break-system-packages', '-q', 'kokoro-onnx', 'soundfile'], check=True)
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

os.makedirs(MODELS, exist_ok=True)
for f in ('kokoro-v1.0.onnx', 'voices-v1.0.bin'):
    p = os.path.join(MODELS, f)
    if not os.path.exists(p):
        urllib.request.urlretrieve(URL + f, p + '.part'); os.rename(p + '.part', p)
k = Kokoro(os.path.join(MODELS, 'kokoro-v1.0.onnx'), os.path.join(MODELS, 'voices-v1.0.bin'))

sp = sys.argv[1]; script = json.load(open(sp, encoding='utf-8'))
base = os.path.splitext(os.path.basename(sp))[0]
root = os.path.dirname(os.path.dirname(os.path.abspath(sp)))
out, words, t = [], [], 0.0
for s in script['scenes']:
    a, sr = k.create(s['say'], voice='ff_siwis', speed=1.08, lang='fr-fr')
    nz = np.where(abs(a) > .012)[0]
    a = a[max(0, nz[0] - 200):nz[-1] + 900]
    d = len(a) / sr
    toks = [w for w in s['say'].split() if re.search(r'\w', w)]
    cost = [len(re.sub(r'\W', '', w)) + 1.2 + (3 if re.search(r'[.!?…:]$', w) else 1.5 if w.endswith(',') else 0) for w in toks]
    cost[-1] = len(re.sub(r'\W', '', toks[-1])) + 1.2
    u = t
    for w, c in zip(toks, cost):
        n = c / sum(cost) * d
        words.append({'text': w, 'start': round(u, 3), 'end': round(u + n * .92, 3)}); u += n
    words[-1]['end'] = round(t + d, 3)
    gap = np.zeros(int(.3 * sr)); out += [a, gap]; t += d + len(gap) / sr
wav = os.path.join(root, 'voice', base + '.wav')
sf.write(wav, np.concatenate(out), sr)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-b:a', '160k', wav[:-4] + '.mp3'], check=True); os.remove(wav)
script['voice'], script['words'] = f'../voice/{base}.mp3', words
json.dump(script, open(sp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'{base}: {t:.1f} s, {len(words)} mots')
