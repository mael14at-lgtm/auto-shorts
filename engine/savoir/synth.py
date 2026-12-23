"""BRIWALD STUDIO — procedural sound design toolkit (numpy only, 100 % original, royalty-free).

Every sound is synthesised from scratch: no samples, no licensing issue.
Usage: from synth import *  ; build a Mix(duration), add() events, then mix.export(path).
"""
import numpy as np, wave

SR = 48000
RNG = np.random.default_rng(1234)


def t_axis(d):
    return np.arange(int(d * SR)) / SR


def env_adsr(n, a=0.005, d=0.1, s=0.6, r=0.2, total=None):
    a, d, r = int(a * SR), int(d * SR), int(r * SR)
    n = int(n)
    sus = max(0, n - a - d - r)
    e = np.concatenate([np.linspace(0, 1, max(a, 1)), np.linspace(1, s, max(d, 1)), np.full(sus, s), np.linspace(s, 0, max(r, 1))])
    return np.pad(e, (0, max(0, n - len(e))))[:n]


def env_exp(n, tau):
    return np.exp(-np.arange(int(n)) / (tau * SR))


def osc(freq, d, kind="sine", phase=0.0):
    """freq can be scalar or array (for glides)."""
    n = int(d * SR)
    f = np.broadcast_to(np.asarray(freq, dtype=float), (n,)) if np.ndim(freq) else np.full(n, float(freq))
    ph = 2 * np.pi * np.cumsum(f) / SR + phase
    if kind == "sine":
        return np.sin(ph)
    if kind == "tri":
        return 2 / np.pi * np.arcsin(np.sin(ph))
    if kind == "saw":  # band-limited-ish additive saw (12 partials)
        out = np.zeros(n)
        for k in range(1, 13):
            mask = (f * k) < SR / 2.2
            out += mask * np.sin(k * ph) / k
        return out * 0.6
    if kind == "square":
        out = np.zeros(n)
        for k in range(1, 16, 2):
            mask = (f * k) < SR / 2.2
            out += mask * np.sin(k * ph) / k
        return out * 0.8
    raise ValueError(kind)


def noise(d, color="white"):
    n = int(d * SR)
    x = RNG.standard_normal(n)
    if color == "pink":
        X = np.fft.rfft(x); fr = np.fft.rfftfreq(n, 1 / SR); fr[0] = 1
        x = np.fft.irfft(X / np.sqrt(fr), n)
    return x / (np.abs(x).max() + 1e-9)


def fft_filter(x, lo=None, hi=None, slope=4):
    """Static band filter in the frequency domain (smooth Butterworth-like magnitude)."""
    n = len(x); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR) + 1e-6
    g = np.ones_like(f)
    if hi: g *= 1 / np.sqrt(1 + (f / hi) ** (2 * slope))
    if lo: g *= 1 / np.sqrt(1 + (lo / f) ** (2 * slope))
    return np.fft.irfft(X * g, n)


def sweep_lp(x, f0, f1, q=0.0):
    """Time-varying one-pole-pair lowpass (cutoff glides f0->f1, exponential)."""
    n = len(x); cut = f0 * (f1 / f0) ** (np.arange(n) / max(n - 1, 1))
    a = np.exp(-2 * np.pi * cut / SR)
    y1 = 0.0; y2 = 0.0; out = np.empty(n)
    for i in range(n):  # 2-pole cascade
        y1 = (1 - a[i]) * x[i] + a[i] * y1
        y2 = (1 - a[i]) * y1 + a[i] * y2
        out[i] = y2 + q * (y1 - y2)
    return out


def reverb(x, seconds=2.5, mix=0.3, predelay=0.02, bright=6000, seed=7):
    """Convolution with a synthetic stereo exponential-decay IR. x mono -> stereo (n,2)."""
    rng = np.random.default_rng(seed)
    n_ir = int(seconds * SR)
    outs = []
    for ch in range(2):
        ir = rng.standard_normal(n_ir) * np.exp(-6.9 * np.arange(n_ir) / n_ir)
        ir = fft_filter(ir, lo=150, hi=bright, slope=2)
        ir = np.concatenate([np.zeros(int(predelay * SR)), ir]); ir /= np.sqrt((ir ** 2).sum())
        L = len(x) + len(ir) - 1; N = 1 << (L - 1).bit_length()
        wet = np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(ir, N), N)[: len(x)]
        outs.append(x * (1 - mix) + wet * mix * 1.2)
    return np.stack(outs, 1)


def pan(x, p=0.0):
    """mono -> stereo with constant-power pan p in [-1,1]."""
    a = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], 1)


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


# ---------------------------------------------------------------- instruments
def kick(d=0.5, f0=150, f1=42, punch=1.0):
    t = t_axis(d); f = f1 + (f0 - f1) * np.exp(-t / 0.035)
    body = osc(f, d) * env_exp(len(t), 0.18)
    click = fft_filter(noise(d), lo=2000) * env_exp(len(t), 0.004) * 0.25 * punch
    return np.tanh((body + click) * 1.6)


def sub_boom(d=2.0, f=38):
    t = t_axis(d); fr = f + 30 * np.exp(-t / 0.08)
    return np.tanh(osc(fr, d) * env_exp(len(t), 0.7) * 1.8) * 0.9


def impact(d=2.5):
    """cinematic hit: sub boom + filtered noise crack + metallic ring"""
    n = int(d * SR)
    crack = fft_filter(noise(d), lo=300, hi=9000) * env_exp(n, 0.06)
    ring = sum(osc(fq, d) * env_exp(n, 0.5 + 0.3 * i) / (i + 1) for i, fq in enumerate([220, 331, 517, 802]))
    return sub_boom(d) * 0.9 + crack * 0.45 + ring * 0.12


def whoosh(d=0.8, f0=300, f1=7000, rev=False):
    n = int(d * SR); x = noise(d, "pink")
    y = sweep_lp(x, f0, f1, q=0.6) if not rev else sweep_lp(x, f1, f0, q=0.6)
    e = np.sin(np.linspace(0, np.pi, n)) ** 2
    return y * e / (np.abs(y).max() + 1e-9)


def riser(d=2.0, f0=200, f1=4000):
    """noise swell + rising tone, ends abruptly (lands on the cut)"""
    n = int(d * SR); t = t_axis(d)
    nz = sweep_lp(noise(d, "pink"), f0, f1 * 2, q=0.8)
    tone = osc(f0 * (f1 / f0) ** (t / d), d, "saw") * 0.15
    e = (np.arange(n) / n) ** 2.2
    return (nz / (np.abs(nz).max() + 1e-9) * 0.8 + tone) * e


def pluck(freq, d=0.6, bright=1.0):
    n = int(d * SR)
    x = osc(freq, d, "saw") * 0.6 + osc(freq * 2.003, d, "sine") * 0.25
    x = sweep_lp(x, 6000 * bright, 400, q=0.3)
    return x * env_exp(n, 0.18) * env_adsr(n, 0.002, 0.05, 1, 0.05)


def pad(freqs, d, bright=1800, detune=0.006):
    n = int(d * SR); out = np.zeros(n)
    for f in freqs:
        for k in (-1, 0, 1):
            out += osc(f * (1 + k * detune), d, "saw", phase=RNG.uniform(0, 6.28))
    out = fft_filter(out, lo=80, hi=bright, slope=2)
    return out / (np.abs(out).max() + 1e-9) * env_adsr(n, min(1.2, d / 3), 0.5, 0.85, min(1.5, d / 3))


def ping(freq=1760, d=1.2):
    n = int(d * SR)
    x = osc(freq, d) + 0.3 * osc(freq * 2.76, d) * env_exp(n, 0.08)
    return x * env_exp(n, 0.35) * env_adsr(n, 0.002, 0.01, 1, 0.1)


def click(d=0.04, hi=True):
    n = int(d * SR)
    x = fft_filter(noise(d), lo=1500 if hi else 400, hi=12000)
    return x * env_exp(n, 0.006)


def blip(freq=2400, d=0.07):
    n = int(d * SR)
    return osc(freq, d, "square") * env_exp(n, 0.015) * 0.4


def shimmer(d=2.0, base=1320):
    n = int(d * SR); out = np.zeros(n)
    for i, m in enumerate([0, 7, 12, 16, 19, 24]):
        f = base * 2 ** (m / 12)
        out += osc(f, d) * (0.5 + 0.5 * np.sin(2 * np.pi * (3 + i) * t_axis(d))) / (i + 2)
    return out * env_adsr(n, 0.05, 0.3, 0.6, d * 0.6)


# ---------------------------------------------------------------- mixer
class Mix:
    def __init__(self, duration):
        self.n = int(duration * SR)
        self.buses = {}

    def add(self, sig, at, gain=1.0, bus="fx", p=0.0):
        if sig.ndim == 1:
            sig = pan(sig, p)
        b = self.buses.setdefault(bus, np.zeros((self.n, 2)))
        i = int(at * SR)
        if i >= self.n: return
        j = min(self.n, i + len(sig))
        b[i:j] += sig[: j - i] * gain

    def duck(self, bus, times, depth=0.6, attack=0.005, release=0.25):
        """sidechain-style volume ducking of `bus` at `times`"""
        if bus not in self.buses: return
        g = np.ones(self.n)
        for t in times:
            i = int(t * SR); a = int(attack * SR); r = int(release * SR)
            seg = np.concatenate([np.linspace(1, 1 - depth, max(a, 1)), 1 - depth * (1 - np.linspace(0, 1, r)) ** 2])
            j = min(self.n, i + len(seg))
            if i < self.n: g[i:j] = np.minimum(g[i:j], seg[: j - i])
        self.buses[bus] *= g[:, None]

    def automate(self, bus, points):
        """points: [(t, gain), ...] linear automation"""
        if bus not in self.buses: return
        ts, gs = zip(*points)
        g = np.interp(np.arange(self.n) / SR, ts, gs)
        self.buses[bus] *= g[:, None]

    def render(self, gains=None, reverb_send=None):
        gains = gains or {}
        out = np.zeros((self.n, 2))
        for k, b in self.buses.items():
            out += b * gains.get(k, 1.0)
        if reverb_send:
            send = sum(self.buses[k].mean(1) * v for k, v in reverb_send.items() if k in self.buses)
            out += reverb(send, 3.0, mix=1.0) * 0.35
        out = np.tanh(out * 1.1) / np.tanh(1.1)  # soft clip
        return out / (np.abs(out).max() + 1e-9) * 0.89

    def export(self, path, **kw):
        x = self.render(**kw)
        pcm = (x * 32767).astype(np.int16)
        with wave.open(path, "wb") as w:
            w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
        return path
