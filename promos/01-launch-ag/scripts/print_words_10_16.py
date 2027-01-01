from pathlib import Path
import json

with open(str(Path(__file__).resolve().parents[1] / "src/vo.json"), "r", encoding="utf-8") as f:
    d = json.load(f)

for w in d['words']:
    if 10.0 <= w['start'] <= 16.0:
        print(f"{w['word']:18} : {w['start']:6.2f}s")
