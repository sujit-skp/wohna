from pathlib import Path
import numpy as np
import wave
import os

SR = 48000
BPM = 120
BEAT = 60.0 / BPM  # 0.5 s
BAR = 4 * BEAT    # 2.0 s
TOTAL = 58.5
N = int(TOTAL * SR)

L = np.zeros(N, dtype=np.float32)
R = np.zeros(N, dtype=np.float32)
rng = np.random.default_rng(42)

def hz(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))

def add(sig, t, pan=0.0, gain=1.0):
    i = int(t * SR)
    if i >= N:
        return
    chunk = sig[: N - i] * gain
    left_gain = np.sqrt(0.5 * (1.0 - pan))
    right_gain = np.sqrt(0.5 * (1.0 + pan))
    L[i : i + len(chunk)] += chunk * left_gain
    R[i : i + len(chunk)] += chunk * right_gain

def lowpass(x, cut):
    a = float(np.exp(-2.0 * np.pi * cut / SR))
    y = np.empty_like(x)
    acc = 0.0
    for k in range(len(x)):
        acc = (1.0 - a) * x[k] + a * acc
        y[k] = acc
    return y

def env(n, att, rel_tau):
    t = np.arange(n) / SR
    return np.minimum(1.0, t / max(att, 1e-5)) * np.exp(-t / rel_tau)

def pad_note(m, dur):
    t = np.arange(int(dur * SR)) / SR
    s = sum(np.sin(2 * np.pi * hz(m) * detune * t) * (0.6 if detune == 1.0 else 0.25)
            for detune in (0.998, 1.0, 1.002))
    e = np.minimum(1.0, t / 0.25) * np.minimum(1.0, (dur - t) / 0.3).clip(0)
    return lowpass(s * e, 1600.0) * 0.4

def pluck(m, dur=0.4):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.35 * np.sin(2 * np.pi * 2 * hz(m) * t) * np.exp(-t / 0.05)
    return s * env(len(t), 0.003, 0.12) * 0.4

def kick():
    t = np.arange(int(0.35 * SR)) / SR
    f = 48.0 + 110.0 * np.exp(-t / 0.035)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR)
    return s * env(len(t), 0.001, 0.14) * 0.9

def clap():
    n = int(0.2 * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    noise = noise - lowpass(noise, 800.0)
    return noise * env(n, 0.002, 0.045) * 0.45

def hat(open_hat=False):
    dur = 0.18 if open_hat else 0.05
    n = int(dur * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    noise = noise - lowpass(noise, 6500.0)
    return noise * env(n, 0.001, 0.03 if open_hat else 0.012) * 0.3

def bass(m, dur=0.22):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.25 * np.sin(2 * np.pi * 2 * hz(m) * t)
    return s * np.minimum(1.0, t / 0.005) * np.minimum(1.0, (dur - t) / 0.02).clip(0) * 0.7

def riser(dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 140 + 750 * (t / dur) ** 2
    phase = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sin(phase) * 0.35
    noise = rng.standard_normal(n).astype(np.float32) * 0.25
    noise = noise - lowpass(noise, 2800.0)
    e = (t / dur) ** 1.8
    return (tone + noise) * e * 0.55

# Chords: F - G - Am - C/Em (Modern uplifting SaaS progression)
CHORDS = [
    (53, [65, 69, 72, 77]), # F maj
    (55, [67, 71, 74, 79]), # G maj
    (57, [69, 72, 76, 81]), # A min
    (48, [60, 64, 67, 72]), # C maj
]

DROP_TIME = 10.78
BREAK_TIME = 50.0
END_HIT = 53.1

print(f"Generating 1-minute soundtrack ({TOTAL}s)...")

# 1. Chords & Pads across the track
t = 0.0
chord_idx = 0
while t < TOTAL - 2.0:
    root, chord_notes = CHORDS[chord_idx % len(CHORDS)]
    chord_idx += 1
    chord_dur = BAR
    
    # Pad chords (active everywhere except the silence before drop: 10.0 - 10.78)
    if not (10.0 <= t < 10.78) and not (49.8 <= t < 50.2):
        for n_m in chord_notes[:3]:
            pad = pad_note(n_m - 12, chord_dur)
            add(pad, t, pan=0.0, gain=0.55 if t >= DROP_TIME else 0.4)
            
    t += chord_dur

# 2. Riser leading into Drop (8.2s -> 10.75s)
add(riser(2.55), 8.2, pan=0.0, gain=0.65)

# 3. Arpeggio plucks
t = 0.0
arp_idx = 0
while t < TOTAL - 3.0:
    root, chord_notes = CHORDS[int(t / BAR) % len(CHORDS)]
    note = chord_notes[arp_idx % len(chord_notes)]
    arp_idx += 1
    
    # Pluck step (16th notes = 0.125s)
    if not (10.0 <= t < 10.78) and not (49.8 <= t < 50.2):
        pan = 0.3 if (arp_idx % 2 == 0) else -0.3
        add(pluck(note, 0.25), t, pan=pan, gain=0.4 if t >= DROP_TIME else 0.3)
        
    t += 0.25 # 8th notes

# 4. Drums & Bass (Drop from 10.78s to 50.0s)
t_bar = DROP_TIME
while t_bar < BREAK_TIME:
    root, chord_notes = CHORDS[int((t_bar - DROP_TIME) / BAR) % len(CHORDS)]
    
    for b in range(4):
        beat_t = t_bar + b * BEAT
        if beat_t >= BREAK_TIME:
            break
            
        # Kick on 1 and 3, sometimes syncopated 3.5
        if b == 0 or b == 2:
            add(kick(), beat_t, gain=0.9)
        if b == 2 and (int(t_bar) % 4 == 0):
            add(kick(), beat_t + 0.375, gain=0.6)
            
        # Clap on 2 and 4
        if b == 1 or b == 3:
            add(clap(), beat_t, gain=0.75)
            
        # Hats on every 8th note
        add(hat(open_hat=(b == 1 or b == 3)), beat_t, pan=-0.2, gain=0.45)
        add(hat(open_hat=False), beat_t + 0.25, pan=0.2, gain=0.35)
        
        # Bass on 1, 2, 3, 4
        add(bass(root - 12, 0.3), beat_t, gain=0.8)
        if b == 2:
            add(bass(root - 7, 0.2), beat_t + 0.25, gain=0.65)

    t_bar += BAR

# 5. Outro Hits (50.28s Search, 51.10s Book, 51.68s Sign, 53.13s Welcome Home Wohna)
for hit_t, pitch in [(50.28, 60), (51.10, 64), (51.68, 67), (53.13, 72)]:
    add(kick(), hit_t, gain=0.95)
    add(clap(), hit_t, gain=0.85)
    for chord_n in [53, 65, 69, 72, 77]:
        add(pluck(chord_n, 1.2), hit_t, gain=0.65)

# Final shimmer chord on Wohna (53.1s)
for n_m in [48, 60, 64, 67, 72, 76]:
    add(pad_note(n_m, 4.5), 53.13, gain=0.75)

# Normalize audio (-1.0 dB peak)
peak = max(np.max(np.abs(L)), np.max(np.abs(R)))
if peak > 0:
    gain = 0.88 / peak
    L *= gain
    R *= gain

# Fade out last 2.0s
fade_n = int(2.0 * SR)
fade_env = np.linspace(1.0, 0.0, fade_n, dtype=np.float32)
L[-fade_n:] *= fade_env
R[-fade_n:] *= fade_env

out_wav = str(Path(__file__).resolve().parents[1] / "media/audio/music.wav")
int_L = (L * 32767).clip(-32768, 32767).astype(np.int16)
int_R = (R * 32767).clip(-32768, 32767).astype(np.int16)
stereo = np.empty((N * 2,), dtype=np.int16)
stereo[0::2] = int_L
stereo[1::2] = int_R

with wave.open(out_wav, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(stereo.tobytes())

print(f"Music saved to {out_wav} ({os.path.getsize(out_wav)} bytes, {TOTAL} s)")
