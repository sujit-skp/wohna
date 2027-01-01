---
name: new-promo
description: Makes a new Wohna promo video from an idea or brief to the finished MP4, step by step with approval stops. Use when someone wants a new Wohna video, ad, reel or promo, a new version of an existing one, or a seasonal campaign.
---

# Make a new Wohna promo

Read `docs/GUIDE.md` and `docs/BRAND.md` first. Keep `plan.md` in the promo folder up to date: what is done, what was decided, what is next.

1. **Ask once, together**: what the video is for and where it runs (Reels/ads = 9:16, homepage/YouTube = 16:9), how long (30–35 s is normal for ads), the one
   thing viewers should do, and which listings or features must appear. Use sensible defaults for the rest.
2. **Check the facts** on wohna.eu today: prices, free dates, feature wording. Write them in `brief.md` with links and the date.
3. **Copy the closest promo** to the next number: `05-december-motion` for 9:16, `03-homepage` for 16:9.
   ```bash
   mkdir promos/06-name && cp -R promos/05-december-motion/{promo.json,src,public,scripts,vo} promos/06-name/
   ```
   Then give it its own id: the same new `id` in `promo.json` and `src/index.tsx`, and a new `name` in `promo.json`. Delete `vo/vo.*` and pictures you won't use.
4. **Write the script** in `vo/script.txt` (about 2 words per second of video). Write the storyboard as a table in `brief.md`: time, spoken line, what is on
   screen, on-screen words.
   **STOP: show both and wait for a yes.**
5. **Pictures**: real Wohna photos first. People or scenes that don't exist: write `prompts.txt` and follow `docs/FLOW.md`.
   **STOP before a Flow batch: it uses credits and the person runs it.**
6. **Voice**, then `build_vo.py`. It prints every word with its number: use those numbers everywhere. Rewrite its `GAP` table for the new script.
7. **Scenes** in `src/Promo.tsx`. Reuse `kit.tsx` and `ui.tsx`. Each scene starts a few frames before its first word. Run `npx tsc --noEmit` often.
8. **Music and mix**: set the word numbers for the drop and the ending in `music.py`, and the cue list and scene frames in `mix.py`.
9. **Stills**: `node tools/stills.mjs promos/06-name`. Look at every sheet, then at the busiest frames in full size. Fix, and look again.
   **STOP: show the sheets and wait for a yes.**
10. `--720` render, then `node tools/qc.mjs`. Ask the person to watch it **with sound, on a phone**. Collect all notes, then fix them in one go.
11. Full render, `qc.mjs` PASS, look at the picture sheet, move the file to `final/`. Report the file, its length and size, and every claim that still needs
    the client's OK.
