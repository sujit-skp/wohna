from pathlib import Path
import json

d = json.load(open(str(Path(__file__).resolve().parents[1] / "src/words.json"), encoding="utf-8"))
print("Duration:", d["duration"])
print("Word count:", len(d["words"]))

targets = ['never', 'sketchy', 'meet', 'wohna', 'search', 'student', 'verified', 'found', 'chat', 'payment', 'review', 'sign', 'move']
for w in d["words"]:
    for t in targets:
        if t in w["word"].lower():
            print(f"{w['i']:3d}: {w['word']:18} {w['start']:6.2f}s -> {w['end']:6.2f}s")
