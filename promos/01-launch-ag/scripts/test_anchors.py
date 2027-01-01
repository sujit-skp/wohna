from pathlib import Path
import json

with open(str(Path(__file__).resolve().parents[1] / "src/vo.json"), "r", encoding="utf-8") as f:
    d = json.load(f)

words = d['words']
norm = lambda s: ''.join(c.lower() for c in s if c.isalnum() or c == "'")

def at(word, after=0):
    for w in words:
        if w['start'] >= after - 0.05 and norm(w['word']) == norm(word):
            return w['start']
    raise ValueError(f"Word '{word}' after {after}s not found!")

test_words = [
    ("moving", 0),
    ("shady", 4),
    ("german", 5),
    ("wiring", 7),
    ("meet", 9),
    ("wohna", 10),
    ("explore", 14),
    ("student", 16),
    ("studios", 17),
    ("business", 18),
    ("vienna", 20),
    ("every", 22),
    ("transparent", 23),
    ("guaranteed", 26),
    ("chat", 29),
    ("vetted", 30),
    ("reservation", 32),
    ("deposit", 35),
    ("protected", 37),
    ("escrow", 38),
    ("move-in", 41),
    ("review", 42),
    ("e-sign", 43),
    ("tenancy", 44),
    ("zero", 46),
    ("stress", 48),
    ("search", 49),
    ("book", 50),
    ("sign", 51),
    ("welcome", 51.5),
    ("wohna", 52.5),
]

for w, a in test_words:
    t = at(w, a)
    print(f"OK: {w:15} after {a:4.1f}s -> {t:6.2f}s")

print("All word anchors tested successfully!")
