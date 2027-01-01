"""Re-time the Azure VO: insert breaths before chosen lines, add a lead-in and an end-card tail.
Writes media/audio/vo-timed.wav and src/words.json (adjusted word timings, index = word number).
    python -I -X utf8 scripts/build_vo.py
"""
import json, os, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
LEAD = 0.15
TAIL = 4.0
# extra silence (s) inserted before the line that starts with word index -> seconds
GAPS = {29: 0.70, 39: 0.25, 65: 0.20, 102: 0.35}

with wave.open(os.path.join(ROOT, "vo", "vo.wav")) as w:
    assert w.getframerate() == SR and w.getnchannels() == 1
    pcm = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
words = json.load(open(os.path.join(ROOT, "vo", "vo.json"), encoding="utf8"))["words"]

out, shifted, shift, cursor = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD, 0
for i, wd in enumerate(words):
    if i in GAPS:
        # cut halfway through the existing pause so no breath or word tail is clipped
        cut = int((words[i - 1]["end"] + wd["start"]) / 2 * SR)
        out.append(pcm[cursor:cut]); cursor = cut
        out.append(np.zeros(int(GAPS[i] * SR), np.float32)); shift += GAPS[i]
    shifted.append({"i": i, "word": wd["word"], "start": round(wd["start"] + shift, 3), "end": round(wd["end"] + shift, 3)})
out.append(pcm[cursor:])
out.append(np.zeros(int(TAIL * SR), np.float32))
vo = np.concatenate(out)

os.makedirs(os.path.join(ROOT, "media", "audio"), exist_ok=True)
with wave.open(os.path.join(ROOT, "media", "audio", "vo-timed.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(vo, -1, 1) * 32767).astype(np.int16).tobytes())
dur = round(len(vo) / SR, 3)
json.dump({"duration": dur, "words": shifted}, open(os.path.join(ROOT, "src", "words.json"), "w", encoding="utf8"), indent=0)
assert all(w["end"] > w["start"] for w in shifted), "zero-length word"
print(f"vo-timed.wav {dur}s, {len(shifted)} words")
for w in shifted:
    print(w["i"], w["word"], w["start"], w["end"])
