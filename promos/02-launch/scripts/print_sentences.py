from pathlib import Path
import json

d = json.load(open(str(Path(__file__).resolve().parents[1] / "src/words.json"), encoding="utf-8"))
words = d["words"]

current_line = []
for w in words:
    current_line.append(w["word"])
    if w["word"].endswith(('.', '?', '!')):
        start_t = words[w["i"] - len(current_line) + 1]["start"]
        end_t = w["end"]
        first_idx = w["i"] - len(current_line) + 1
        print(f"[{first_idx:3d}-{w['i']:3d}] {start_t:5.2f}s - {end_t:5.2f}s: {' '.join(current_line)}")
        current_line = []
if current_line:
    first_idx = words[-len(current_line)]["i"]
    print(f"[{first_idx:3d}-{words[-1]['i']:3d}] {words[first_idx]['start']:5.2f}s - {words[-1]['end']:5.2f}s: {' '.join(current_line)}")
