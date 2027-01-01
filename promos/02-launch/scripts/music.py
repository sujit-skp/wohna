"""Procedural soundtrack for the Wohna promo, locked to the VO (src/words.json).
Intro (tense, D minor) -> riser -> drop on "Meet" (uplifting D major, I-V-vi-IV, 120 BPM) ->
lighter middle -> build -> stabs on "Search. Book. Sign." -> resolve on "Wohna".
    python -X utf8 scripts/music.py      -> media/audio/music.wav (48 kHz stereo, not ducked)
"""
import json, os, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
W = json.load(open(os.path.join(ROOT, "src", "words.json"), encoding="utf8"))
DUR = W["duration"]
T = {w["i"]: w["start"] for w in W["words"]}
MEET, SKETCHY, SEARCH_SBS, BOOK, SIGN, WOHNA = T[29], T[18], T[102], T[103], T[104], T[105]
BEAT = 0.5
BAR = 4 * BEAT
DROP_BARS = 16
DRUMS_END = MEET + DROP_BARS * BAR  # drums stop here, just before "Search. Book. Sign."
rng = np.random.default_rng(7)
N = int(DUR * SR) + SR
dry = np.zeros((2, N))   # main bus
send = np.zeros((2, N))  # reverb send
duck = np.ones(N)        # sidechain pump for pads/bass (driven by the kick)


def hz(midi): return 440.0 * 2 ** ((midi - 69) / 12)
def tt(sec): return np.arange(int(sec * SR)) / SR
def filt(x, kind, f, order=2):
    return sosfilt(butter(order, f, kind, fs=SR, output="sos"), x)


def put(sig, at, gain=1.0, pan=0.0, rev=0.0, bus=None):
    i = int(at * SR)
    if i >= N or i + len(sig) <= 0: return
    if i < 0: sig, i = sig[-i:], 0
    sig = sig[: N - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    for ch, g in ((0, l), (1, r)):
        (bus if bus is not None else dry)[ch, i:i + len(sig)] += sig * gain * g * 1.414
        if rev: send[ch, i:i + len(sig)] += sig * gain * g * rev


# ---------- instruments
def kick(punch=1.0):
    t = tt(0.5)
    f = 46 + 120 * np.exp(-t * 32)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6.5)
    click = filt(rng.standard_normal(len(t)), "highpass", 1500) * np.exp(-t * 400) * 0.35
    return np.tanh((body + click) * 1.6 * punch) * 0.9

def clap():
    t = tt(0.35)
    n = rng.standard_normal(len(t))
    env = sum(np.where(t >= d, np.exp(-(t - d) * (160 if d < 0.02 else 18)), 0) for d in (0, 0.011, 0.022))
    return filt(n, "bandpass", [900, 4200]) * env * 0.6

def hat(open_=False):
    t = tt(0.25 if open_ else 0.06)
    return filt(rng.standard_normal(len(t)), "highpass", 7500) * np.exp(-t * (14 if open_ else 70)) * 0.35

def shaker():
    t = tt(0.09)
    return filt(rng.standard_normal(len(t)), "bandpass", [5000, 11000]) * np.sin(np.pi * t / 0.09) ** 2 * 0.18

def saw(f, t):
    # band-limited saw from harmonics (no aliasing, warm)
    k = np.arange(1, max(2, int(9000 / f)))
    k = k[k < 60]
    return (2 / np.pi) * np.sum(np.sin(2 * np.pi * np.outer(k, f * t)) / k[:, None], axis=0)

def bass(midi, length):
    t = tt(length)
    f = hz(midi)
    s = filt(saw(f, t), "lowpass", 520) * 0.5 + np.sin(2 * np.pi * f * t) * 0.7
    env = np.minimum(1, t / 0.008) * np.exp(-t * 3.2)
    return np.tanh(s * env * 1.4) * 0.55

def pad(midis, length, bright=2600):
    t = tt(length)
    out = np.zeros((2, len(t)))
    for m in midis:
        for v, det in enumerate((-0.14, -0.07, 0, 0.07, 0.14)):
            s = saw(hz(m) * 2 ** (det / 12), t + rng.random())
            out[v % 2] += s
    out = np.stack([filt(c, "lowpass", bright) for c in out]) / (len(midis) * 3)
    env = np.minimum(1, t / 0.12) * np.minimum(1, (length - t) / 0.25).clip(0)
    return out * env

def pluck(midi, length=0.42, index=2.6):
    # FM pluck: bright attack, mellow tail
    t = tt(length)
    f = hz(midi)
    mod = np.sin(2 * np.pi * f * 2 * t) * index * np.exp(-t * 14)
    s = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 7.5) * np.minimum(1, t / 0.003)
    return s * 0.32

def bell(midi, length=1.6):
    t = tt(length)
    f = hz(midi)
    mod = np.sin(2 * np.pi * f * 3.5 * t) * 1.8 * np.exp(-t * 4)
    return np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 2.6) * np.minimum(1, t / 0.002) * 0.25

def boom(length=2.2):
    t = tt(length)
    f = 32 + 45 * np.exp(-t * 4)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.6)
    noise = filt(rng.standard_normal(len(t)), "lowpass", 2500) * np.exp(-t * 9) * 0.5
    return np.tanh((sub + noise) * 1.5) * 0.9

def riser(length):
    t = tt(length)
    x = t / length
    out = np.zeros(len(t))
    noise = rng.standard_normal(len(t))
    block, zi = 512, np.zeros((1, 2))
    for b in range(0, len(t), block):  # sweeping band-pass; filter state carried across blocks (no clicks)
        c = 300 + 9000 * x[b] ** 2.2
        sos = butter(1, [c * 0.7, min(c * 1.6, 20000)], "bandpass", fs=SR, output="sos")
        out[b:b + block], zi = sosfilt(sos, noise[b:b + block], zi=zi)
    f = 180 * 2 ** (x * 2.5)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return (out * 0.5 + tone * 0.18) * x ** 2.4

def reverse_swell(length=1.4):
    t = tt(length)
    return (filt(rng.standard_normal(len(t)), "highpass", 3000) * np.exp(-t * 3.5))[::-1] * 0.45


# ---------- arrangement
beats_after = lambda start, end: [MEET + k * BEAT for k in range(-60, 200) if start - 1e-6 <= MEET + k * BEAT < end - 1e-6]

# INTRO (0 -> MEET): low D-minor drone, clock ticks, then a heartbeat pulse from "Sketchy"
put(boom(1.6), 0.02, 0.55, rev=0.25)                              # cold open hit on "Never"
drone_len = MEET - 0.35
t = tt(drone_len)
drone = (np.sin(2 * np.pi * hz(38) * t) + 0.5 * filt(saw(hz(50), t), "lowpass", 380)) \
        * np.minimum(1, t / 1.5) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * t))
put(drone * 0.22, 0.0, rev=0.2)
put(pad([62, 65, 69], drone_len, bright=900)[0] * 0.5, 0.0, 0.5, -0.4, rev=0.4)
put(pad([62, 65, 69], drone_len, bright=900)[1] * 0.5, 0.0, 0.5, 0.4, rev=0.4)
for b in beats_after(0.4, MEET - 0.6):
    for s in (0, BEAT / 2):
        put(hat() * (0.5 if s else 0.8), b + s, 0.55, pan=0.3 if s else -0.3)
for k, b in enumerate(beats_after(SKETCHY - 0.1, MEET - 0.6)):
    put(kick(0.7), b, 0.55 if k % 2 == 0 else 0.35)
    put(bass(38, 0.22), b + BEAT / 2, 0.55)
put(riser(1.9), MEET - 2.15, 0.55, rev=0.3)
put(reverse_swell(1.2), MEET - 1.4, 0.55, 0.0, rev=0.2)

# DROP (MEET -> DRUMS_END): D - A - Bm - G
put(boom(2.4), MEET, 0.8, rev=0.35)
CHORDS = [(50, [62, 66, 69, 74]), (45, [61, 64, 69, 73]), (47, [62, 66, 71, 74]), (43, [62, 67, 71, 74])]
ARP = [0, 1, 2, 3, 2, 1, 2, 3]
for bar in range(DROP_BARS):
    b0 = MEET + bar * BAR
    root, notes = CHORDS[bar % 4]
    light = 8 <= bar < 12          # chat + payment: lighter groove
    build = bar >= 14              # last two bars before Search. Book. Sign.
    p = pad(notes, BAR + 0.05, bright=1800 if light else 3200)
    put(p[0], b0, 0.42, -0.6, rev=0.35); put(p[1], b0, 0.42, 0.6, rev=0.35)
    for q in range(4):
        b = b0 + q * BEAT
        duck_i = int(b * SR)
        dlen = int(0.32 * SR)
        duck[duck_i:duck_i + dlen] = np.minimum(duck[duck_i:duck_i + dlen], 1 - 0.65 * np.exp(-np.arange(dlen) / SR / 0.09))
        put(kick(1.0), b, 0.9 if not light else 0.75)
        if q in (1, 3) and not light: put(clap(), b, 0.5, 0.05, rev=0.35)
        if light and q in (1, 3): put(shaker(), b, 0.9, 0.2)
        put(hat(open_=not light), b + BEAT / 2, 0.45 if not light else 0.35, 0.25)
        put(bass(root, 0.24), b + BEAT / 2, 0.75)
        put(bass(root + 12, 0.12), b + 0.75 * BEAT, 0.28)
    for s in range(16 if not light else 8):
        step = BEAT / 4 if not light else BEAT / 2
        m = notes[ARP[s % 8]] + (12 if not light else 0)
        pan = -0.45 if s % 2 else 0.45
        put(pluck(m), b0 + s * step, 0.42, pan, rev=0.25)
        put(pluck(m) * 0.35, b0 + s * step + 0.375, 0.42, -pan, rev=0.2)   # dotted-8th echo
    if bar in (0, 4, 12):
        put(bell(notes[-1] + 12), b0, 0.35, 0.2, rev=0.6)
    if build:
        for k in range(8 if bar == 14 else 16):
            step = BAR / (8 if bar == 14 else 16)
            put(clap() * (0.4 + 0.6 * k / 16), b0 + k * step, 0.38, 0.0, rev=0.3)
put(riser(1.6), DRUMS_END - 1.6, 0.4, rev=0.3)

# SEARCH. BOOK. SIGN. -> three stabs on the words, then resolve on "Wohna"
for at, (root, notes) in zip((SEARCH_SBS, BOOK, SIGN), (CHORDS[0], CHORDS[3], CHORDS[1])):
    put(kick(1.15), at, 0.95)
    put(boom(1.0) * 0.6, at, 0.6, rev=0.3)
    p = pad(notes, 0.7, bright=4200)
    put(p[0], at, 0.6, -0.5, rev=0.5); put(p[1], at, 0.6, 0.5, rev=0.5)
    put(bass(root, 0.6), at, 0.8)
end_len = DUR - WOHNA + 0.5
p = pad([62, 66, 69, 74, 78], end_len, bright=2400)
fade = np.minimum(1, np.maximum(0, (DUR - 0.1 - (WOHNA + tt(end_len))) / 2.6))
put(p[0] * fade, WOHNA, 0.5, -0.6, rev=0.5); put(p[1] * fade, WOHNA, 0.5, 0.6, rev=0.5)
put(bass(38, 2.5), WOHNA, 0.7)
put(boom(2.6), WOHNA, 0.55, rev=0.4)
for k, m in enumerate([74, 78, 81, 86, 90]):
    put(bell(m, 2.2), WOHNA + 0.12 + k * 0.125, 0.3, -0.5 + k * 0.25, rev=0.7)

# ---------- reverb, sidechain, master
ir_t = tt(2.2)
ir = np.stack([filt(rng.standard_normal(len(ir_t)), "lowpass", 6000) * np.exp(-ir_t * 3.0) for _ in range(2)])
ir /= np.sqrt((ir ** 2).sum(axis=1, keepdims=True))
wet = np.stack([fftconvolve(send[c], ir[c])[:N] for c in range(2)]) * 0.5
mix = dry * duck ** 0.6 + filt(wet, "highpass", 180) * duck
mix = filt(mix, "highpass", 28)
mix = np.tanh(mix * 0.9) / 0.9
mix = mix[:, : int(DUR * SR)]
mix /= np.abs(mix).max() / 0.89
with wave.open(os.path.join(ROOT, "media", "audio", "music.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype(np.int16).tobytes())
print(f"music.wav {mix.shape[1] / SR:.2f}s  drop at {MEET:.3f}s, drums end {DRUMS_END:.3f}s")
