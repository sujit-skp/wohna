# Wohna promo videos: rules for Antigravity

You make promo videos for wohna.eu in this repo. The person you work with may not be a programmer and is probably on a MacBook Air: explain in plain
words, run the commands yourself, and show pictures instead of code.

- First time on a computer, or any "command not found": follow the `setup-mac` skill (`node tools/check-setup.mjs` says what is missing).
- Any new video or big change: follow the `new-promo` skill and `docs/GUIDE.md`.
- Before writing any text about Wohna: read `docs/BRAND.md`. Before writing Flow prompts: read `docs/FLOW.md`.

## Commands (run from the repo root)

On a Mac, first `source .venv/bin/activate` in every new terminal, or the Python steps fail.

| Step | Command |
|---|---|
| Is the computer ready? | `node tools/check-setup.mjs` |
| Voice | `node tools/tts.mjs --file promos/<p>/vo/script.txt --out promos/<p>/vo/vo --wav` |
| Time the pauses | `python -X utf8 promos/<p>/scripts/build_vo.py` |
| Music | `python -X utf8 promos/<p>/scripts/music.py` |
| Mix voice + music + sounds | `python -X utf8 promos/<p>/scripts/mix.py` |
| Code check | `npx tsc --noEmit` |
| Look at it (one frame per second) | `node tools/stills.mjs promos/<p>` |
| Look at frames full size | `node tools/stills.mjs promos/<p> 120 400` |
| Render | `node tools/render.mjs promos/<p>` (`--720` quick check, `--4k` final only) |
| Quality check | `node tools/qc.mjs promos/<p>` |
| Load Flow prompts | `node flow/load.mjs promos/<p>` |
| Start Chrome for Flow | `npm run flow:chrome` |
| New sound effect | `python tools/synth.py --list`, then `python tools/synth.py whoosh --variants 3` |

## How a promo folder works

```
promos/<p>/
  brief.md  plan.md      what was asked; decisions and status
  promo.json             { "id": composition id, "name": output file name }
  vo/script.txt          the spoken words, one line each, starting with a [delivery tag]
  vo/vo.wav, vo.json     the voice and the time of every word (made by tools/tts.mjs)
  scripts/               build_vo.py, music.py, mix.py
  src/words.json         word times after the pauses are set. EVERYTHING on screen is timed from this file
  src/index.tsx          registers the composition; its id must equal promo.json's id
  src/kit.tsx            colours, fonts, W(i) = the frame where word i starts, small building blocks
  src/ui.tsx             the Wohna screens (browser, phone, listing, calendar, payment), drawn in code
  src/Promo.tsx          the scenes in order
  public/                pictures, clips and the finished mix.wav used by the code
  final/                 approved, delivered videos (git-lfs)
  renders/               your test renders (not in git)
```

The chain: `script.txt → vo.wav → words.json → music + mix + pictures`. If the script changes, run **every** step again in that order and re-check the
word numbers used in `Promo.tsx`, `build_vo.py`, `music.py` and `mix.py`: they count words from 0. Scene start frames are written twice, in `Promo.tsx`
and in `mix.py`. Change both, or the sounds drift away from the pictures.

## Rules

1. **Never invent anything about Wohna.** No made-up prices, numbers, reviews, guarantees or features. Every claim comes from wohna.eu on the day, or from
   the client. Prices and free dates change: open each listing again before every new campaign.
2. **Show the script before making the voice.** Wait for a yes. Then show still pictures before the full render.
3. **Look at the pictures yourself** after every visual change: open the stills and check that nothing is cropped, nothing overlaps, text is readable on a
   phone, and no text covers a face.
4. **Vertical ads keep a safe zone**: nothing important in the top ~180 px, the bottom ~260 px or within ~72 px of the sides (1080×1920). Instagram puts
   its buttons there.
5. **Voice**: `en-US-Andrew:DragonHDLatestNeural`, always at normal speed. Too fast? Make the pauses longer in `build_vo.py` (`GAP`), never slow the voice.
   Plain words only, no "WOOOW" or ALL CAPS in the script.
6. **Sound**: music well under the voice, effects at least 10 dB under it, bells and sparkles 18 dB under. `mix.py` does this: keep that part.
   No sound file twice within 30 s.
7. **Render once.** Check stills first, then `--720`, then full size. One render at a time. `--4k` only for an approved final.
8. **Delivery** = `node tools/qc.mjs` says PASS **and** you looked at its picture sheet. Then move the file from `renders/` to `final/`.
9. **Keys**: `.env` holds someone else's paid Azure key. Never print it, commit it, or paste it anywhere. Don't make the voice again when the script has
   not changed: every run costs the owner money.
10. **Flow costs credits.** Ask before starting a batch and say roughly how many pictures and clips it is.
11. Don't change finished promos in place. Copy the folder to a new number instead.
12. Commit only when the person asks. Videos in `final/` go through git-lfs.
