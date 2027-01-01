from pathlib import Path
import json

with open(str(Path(__file__).resolve().parents[1] / "src/vo.json"), "r", encoding="utf-8") as f:
    d = json.load(f)

for idx, w in enumerate(d['words']):
    print(f"{idx:3d}: {w['word']:20} -> {w['start']:6.2f}s")
