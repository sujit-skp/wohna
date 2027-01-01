from pathlib import Path
import json

with open(str(Path(__file__).resolve().parents[1] / "media/audio/vo.json"), "r", encoding="utf-8") as f:
    d = json.load(f)

words = d['words']
print("Total words:", len(words))

key_words = ['moving', 'shady', 'german', 'wiring', 'meet', 'wohna', 'explore', 'verified', 'student', 'furnished', 'business', 'every', 'transparent', 'guaranteed', 'chat', 'vetted', 'deposit', 'escrow', 'move-in', 'review', 'e-sign', 'tenancy', 'zero', 'stress', 'search', 'book', 'sign', 'welcome']

for kw in key_words:
    for w in words:
        if kw in w['word'].lower():
            print(f"{w['word']:18} : {w['start']:6.2f}s -> {w['end']:6.2f}s")
