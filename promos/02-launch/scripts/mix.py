"""Final audio: VO + music (ducked under the voice) + SFX cues, then loudness-normalised.
SFX come from the shared level-matched library (sfx/ in the repo root). A family cue
picks the least-recently-used variant, so no file repeats within 30 s when the family allows it.
Every SFX is checked to peak below the voice peak.
    python -X utf8 scripts/mix.py    -> public/audio/mix.wav (+ media/audio/mix-pre.wav)
"""
import json, os, subprocess, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIB = os.path.join(ROOT, "..", "..", "sfx")
SR = 48000
F = lambda frame: frame / 30
W = {w["i"]: w["start"] for w in json.load(open(os.path.join(ROOT, "src", "words.json"), encoding="utf8"))["words"]}


def read_wav(p):
    with wave.open(p) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        return x.reshape(-1, w.getnchannels()).T


def read_mp3(name):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(LIB, name + ".mp3"), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).T.copy()


vo = read_wav(os.path.join(ROOT, "media", "audio", "vo-timed.wav"))[0]
music = read_wav(os.path.join(ROOT, "media", "audio", "music.wav"))
N = len(vo)
music = music[:, :N] if music.shape[1] >= N else np.pad(music, ((0, 0), (0, N - music.shape[1])))

SFX_BOOST = 4  # dB on top of each cue gain
FAM = {
    "whoosh": ["whoosh-synth", "whoosh-synth1", "whoosh-synth2", "whoosh", "whoosh-soft-synth2", "swipe-synth2"],
    "soft": ["whoosh-soft", "whoosh-soft-synth", "whoosh-soft-synth1", "whoosh-soft-synth2"],
    "swipe": ["swipe-v", "swipe-v1", "swipe-v2", "swipe-v3", "swipe-synth", "swipe-synth1", "swipe-synth2", "swipe"],
    "pop": ["pop-v", "pop-v1", "pop-v2", "pop-v3", "pop-synth", "pop-synth1", "pop-synth2", "pop"],
    "tick": ["pop-small-v", "pop-small-v1", "pop-small-v2", "pop-small-v3", "pop-small-v4", "pop-small-synth", "pop-small-synth1", "pop-small-synth2", "pop-small"],
    "click": ["click-v", "click-v1", "click-v2", "click-v3", "click-synth", "click-synth1", "click-synth2", "click"],
    "ding": ["ding-synth", "ding-synth1", "ding-synth2", "ding"],
    "notif": ["notification", "notification1"],
    "sparkle": ["sparkle-twinkle", "sparkle-twinkle1", "sparkle-twinkle2", "sparkle-synth"],
    "shimmer": ["heavenly-shimmer-synth", "heavenly-shimmer-synth1", "heavenly-shimmer-synth2", "heavenly-shimmer-synth3"],
    "hit": ["boom-synth", "boom-synth1", "boom-synth2"],
    "slam": ["slam-synth", "slam-synth1", "slam-synth2"],
    "clink": ["clink", "clink1"],
    "clank": ["clank", "clank1"],
}
last = {}


def pick(fam, t):
    if fam not in FAM: return fam
    name = min(FAM[fam], key=lambda n: last.get(n, -1e9))
    if t - last.get(name, -1e9) < 30: print(f"  note: {name} repeats within 30 s at {t:.2f}s (family {fam} exhausted)")
    last[name] = t
    return name


# (time s, family or file, gain dB, pan -1..1)
CUES = [
    # hook
    (W[0] - 0.02, "slam", -9, 0), (F(16), "pop", -12, 0.1), (W[3], "money-count", -16, 0.2),
    (F(40), "swipe", -20, 0.3), (W[8], "record-scratch", -7, 0), (W[8] + 0.02, "slam", -12, 0),
    (F(96), "plane", -14, -0.4), (F(96), "whoosh", -12, 0), (W[11], "pop", -11, 0), (W[11] + 0.08, "ding", -15, 0.1),
    (F(135), "glitch", -11, 0), (W[15], "coins", -11, 0), (W[17], "swipe", -12, -0.2),
    # pain
    (F(190), "buzzer-wrong", -15, 0), (F(192), "whoosh", -14, 0),
    (F(200), "tick", -13, -0.3), (F(207), "tick", -13, 0.2), (F(214), "tick", -13, -0.1),
    (F(229), "swipe", -11, 0), (F(234), "notif", -13, -0.2), (W[21], "notif", -13, 0.2), (W[23], "phone-buzz", -14, 0),
    (F(279), "whoosh", -12, 0), (W[26], "neuron-zap", -15, 0.2), (F(326), "power-down", -10, 0),
    # drop + brand
    (W[29], "hit", -6, 0), (W[30], "soft", -15, 0.2),
    (W[31], "pop", -12, -0.2), (W[32], "pop", -12, 0.2), (W[34], "pop", -10, 0),
    (W[36], "soft", -15, 0), (W[37], "tick", -15, -0.3), (W[37] + 0.13, "tick", -15, 0.3), (W[37] + 0.27, "tick", -15, -0.2), (W[37] + 0.4, "tick", -15, 0.2),
    (F(495), "whoosh", -11, 0),
    # search
    (W[39] + 0.07, "typing", -15, 0.2), (W[40], "click", -11, 0.2), (W[40] + 0.2, "tick", -16, 0), (W[40] + 0.37, "tick", -16, 0.1), (W[40] + 0.53, "tick", -16, -0.1),
    (F(546), "pop", -14, -0.5), (F(554), "pop", -14, 0.5), (F(562), "pop", -14, -0.4), (F(582), "whoosh", -11, 0),
    # ways to stay
    (F(588), "swipe", -10, 0.3), (F(627), "swipe", -10, 0.3), (F(675), "swipe", -10, 0.3), (W[51], "sparkle", -13, 0.3),
    (F(748), "soft", -12, 0),
    # verified
    (W[54], "scrub", -17, 0), (W[55], "ding", -14, -0.1), (W[57], "ding", -14, 0), (W[58] + 0.07, "ding", -14, 0.1),
    (W[61], "shimmer", -10, 0.2), (W[61], "pop", -10, 0.2), (F(889), "whoosh", -11, 0),
    # chat + booking
    (W[67], "pop", -12, 0.3), (W[67] + 0.05, "sparkle", -15, 0.3), (F(924), "swipe", -13, 0),
    (W[68] + 0.1, "notif", -14, 0.2), (W[72], "notif", -14, -0.2), (W[73] - 0.07, "soft", -14, 0),
    (W[75], "click", -10, 0), (W[75] + 0.23, "ding", -12, 0), (W[79], "shimmer", -12, 0.3), (F(1063), "whoosh", -12, 0),
    # payment
    (W[82] + 0.2, "clink", -11, -0.3), (W[82] + 0.23, "clank", -14, 0), (W[85], "soft", -16, 0),
    (W[89], "shimmer", -10, 0), (W[89] + 0.15, "clank", -13, 0), (W[89] + 0.3, "soft", -15, 0.3), (W[89] + 0.73, "cash-register", -12, 0.4),
    (F(1161), "swipe", -11, 0),
    # sign
    (W[91], "scrub", -17, 0), (W[93] + 0.07, "marker", -11, 0.1), (W[97], "slam", -13, 0), (W[97] + 0.05, "sparkle", -14, 0.2),
    (W[98] - 0.07, "pop", -12, -0.3), (W[99], "swipe", -12, -0.3), (W[100] - 0.07, "pop", -12, 0.3), (W[101], "swipe", -12, 0.3),
    # search. book. sign.
    (W[102] - 0.1, "whoosh", -11, -0.3), (W[103] - 0.1, "whoosh", -11, 0.3), (W[104] - 0.1, "whoosh", -11, -0.3),
    (W[102], "camera-shutter", -16, 0), (W[103], "click", -14, 0), (W[104], "click", -14, 0),
    # end card
    (W[105], "hit", -7, 0), (W[105] + 0.1, "sparkle", -14, 0), (W[107] + 0.47, "pop", -12, 0), (W[107] + 0.8, "sparkle", -17, 0.3),
]

sfx = np.zeros((2, N), np.float32)
vo_peak = np.abs(vo).max()
# user, 2026-10-29: "some sfx are too loud" -> every cue's loudest 400 ms sits at least 10 dB under the
# voice's speech level; the two brand hits (drop, end card) at least 6 dB under
_wpos = json.load(open(os.path.join(ROOT, "src", "words.json"), encoding="utf8"))["words"]
_sp = np.concatenate([vo[int(w["start"] * SR):int(w["end"] * SR)] for w in _wpos])
VO_RMS = 10 * np.log10(np.mean(_sp ** 2))
LOUD_CAP_GAP, HIT_CAP_GAP = 10, 8
# "big bell sounds" were the loud ones: chimes, shimmers, ding-dong, the register bell -> 18 dB under the voice
BELLS = {"ding", "shimmer", "notif", "sparkle", "cash-register"}
BELL_CAP_GAP = 18
LOG = []
cache = {}
for t, fam, db, pan in sorted(CUES):
    name = pick(fam, t)
    if name not in cache: cache[name] = read_mp3(name)
    s = cache[name] * 10 ** ((db + SFX_BOOST) / 20)
    s *= np.array([[np.cos((pan + 1) * np.pi / 4)], [np.sin((pan + 1) * np.pi / 4)]]) * 1.414
    pk = np.abs(s).max()
    if pk > vo_peak * 0.7:  # keep every SFX below the voice peak (-3 dB)
        print(f"  limiting {name} at {t:.2f}s: peak {20*np.log10(pk):.1f} dB > voice {20*np.log10(vo_peak):.1f} dB")
        s *= vo_peak * 0.7 / pk
    # perceived level: loudest 400 ms RMS window of the cue, compared with the voice's speech RMS
    win = int(0.4 * SR)
    mono = s.mean(axis=0)
    cs = np.concatenate([[0], np.cumsum(mono.astype(np.float64) ** 2)])
    pw = (cs[win:] - cs[:-win]) / win if len(mono) > win else np.array([np.mean(mono ** 2)])
    loud = 10 * np.log10(pw.max() + 1e-12)
    cap = VO_RMS - (BELL_CAP_GAP if fam in BELLS else HIT_CAP_GAP if fam == "hit" else LOUD_CAP_GAP)
    if loud > cap:
        s *= 10 ** ((cap - loud) / 20)
        LOG.append((loud - VO_RMS, cap - loud, name, t))
    i = int(t * SR)
    n = min(s.shape[1], N - i)
    sfx[:, i:i + n] += s[:, :n]
for rel, cut, name, t in sorted(LOG, reverse=True):
    print(f"  tamed {name:22s} at {t:5.2f}s: was {rel:+.1f} dB vs voice, cut {cut:.1f} dB")

# duck the music under the voice: smoothed envelope, about -10 dB while talking
# (driven by the word timings: full depth from 80 ms before a word to 250 ms after it, 60 ms ramps)
talk = np.zeros(N)
for wd in json.load(open(os.path.join(ROOT, "src", "words.json"), encoding="utf8"))["words"]:
    talk[max(0, int((wd["start"] - 0.08) * SR)):int((wd["end"] + 0.25) * SR)] = 1
k = int(0.06 * SR)
talk = np.convolve(talk, np.ones(k) / k, "same")
duck = 1 - 0.68 * talk  # -10 dB

MUSIC_GAIN = 10 ** (-12 / 20)
mus = music * MUSIC_GAIN * duck
mix = np.stack([vo, vo]) + mus + sfx

# strict-gate numbers: voice vs music and vs SFX while he is talking
speech = talk > 0.99
rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)
print(f"under speech: voice {rms(vo[speech]):.1f} dB, music {rms(mus[0][speech]):.1f} dB, sfx {rms(sfx[0][speech]):.1f} dB; "
      f"sfx peak {20*np.log10(np.abs(sfx).max()):.1f} dB vs voice peak {20*np.log10(vo_peak):.1f} dB")
pre = os.path.join(ROOT, "media", "audio", "mix-pre.wav")
peak = np.abs(mix).max()
mix = mix / max(peak, 1e-9) * 0.9
with wave.open(pre, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype(np.int16).tobytes())

# two-pass loudnorm to -14 LUFS, true peak -1 dBTP
first = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(first[first.rindex("{"):first.rindex("}") + 1])
af = f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
out = os.path.join(ROOT, "public", "audio", "mix.wav")
subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s24le", out], check=True)
print(f"mix.wav written; pre-norm input {m['input_i']} LUFS, TP {m['input_tp']}")
