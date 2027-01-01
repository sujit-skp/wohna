# Pictures and clips with Google Flow

Flow (Google) makes the characters, still pictures and 8-second clips that don't exist as Wohna photos. The Chrome extension in `flow/extension` types your prompts
into Flow one after the other and downloads the results, so you don't sit there for an hour.

You need: your own Google account with a plan that includes Flow and enough credits. In November 2026, 10 clips cost about 100 credits. Flow shows the current price.

## Install the extension (once)

1. Chrome → `chrome://extensions` → switch on **Developer mode** (top right).
2. **Load unpacked** → choose the folder `flow/extension` in this repo.
3. Chrome → Settings → Downloads → switch **off** "Ask where to save each file before downloading".

## Every batch

1. Write `promos/<promo>/prompts.txt` (format below).
2. `node flow/load.mjs promos/<promo>`
3. Quit Chrome completely (**Cmd + Q**), then `npm run flow:chrome`. Leave that terminal window open: it moves the downloads into the promo.
4. `chrome://extensions` → press the reload arrow on "Wohna Flow Auto-Pilot". **Do this after every `load.mjs`.**
5. Open your Flow project and refresh the page. Zoom must be **100 %** (Cmd + 0). A bar with your promo's name appears at the top.
6. Choose the picture model and 16:9 or 9:16 in Flow yourself. Press **▶️ Run 5** for a first test, look at the results, then **Start**.
7. Finished? `node flow/load.mjs --reset`, and Ctrl + C in the terminal.

Chrome shows "Wohna Flow Auto-Pilot started debugging this browser". That is normal: it is how the extension clicks. Don't press Cancel while it works.

| Button | What it does |
|---|---|
| Start / Pause | Runs through everything: characters, then scenes |
| ▶️ Run 5 | Makes 5 and stops |
| 🎯 Jump | Starts at the Nth scene **in your list** (if your scenes are 1, 2, 3, 4, 7, then "5" means scene 7). `5v` starts at its clip |
| ⚡ 2K | Downloads every picture in 2K by itself |
| 🎬 Anim | Makes the clip for scenes that have a `Video:` line. Switch it off for pictures only |
| ⬇ Latest | Downloads the newest picture or clip |
| 📋 Logs | Shows what it is doing. Also saved in `flow/logs/` |

**Where files go**: pictures → `promos/<promo>/media/images/inbox/`, clips → `media/videos/scenes/scene3.mp4`, characters → `media/images/characters/`.
If the helper was not running they wait in `Downloads/Wohna/<promo>/`.

**Check every file before you use it.** Sometimes the extension misses a download or gives a clip the wrong scene number. Compare each one with its prompt and rename it
if needed. Then copy the good ones to `promos/<promo>/public/`.

## prompts.txt

```
Character: MIA (student)
Image: Stylized 3D animated character reference sheet, 16:9, plain soft light-grey backdrop: ...

Scene 1
Image: Stylized 3D animated feature-film still, 16:9: ... No text, no logos, no watermark.
Video: Animate the attached image into an 8-second 3D animated video, 16:9. Same woman, same room, still camera. She reads her phone and smiles. No text, no speech, no music.

Scene 2
Image: ...
```

`Video:` is optional. A complete, working example: `promos/03-homepage/prompts.txt`.

## Prompts that work

- **Say the whole person every time**, in the same words: hair, face, clothes, colours. Flow forgets. If a face still drifts, attach the character sheet in Flow.
- **Reuse the "Warm house style" text** from `promos/03-homepage/prompts.txt`: bright Viennese Altbau flat, golden light, parquet, plants, small blue and coral accents.
  It makes every shot look like Wohna.
- **Keep it short and plain.** Long camera language ("35mm, f/2.0, cinematic commercial still") got blocked with "might violate our policies"; the same scene in plain
  words passed. Write "adult woman", not "girl". If something is blocked, test shorter versions first (`promos/03-homepage/flow-test/prompts.txt`).
- **Stylized 3D people were more reliable than photo-real ones**: fewer blocks and steadier faces.
- **Never ask for the Wohna website or any text.** Ask for "a laptop screen that glows plain bright white" and put the real screen on top in code.
- **Clips**: still camera, one clear action, one change of mood. End with "No text, no speech, no music". Mute the clip in the video.
- Flow says "unusual activity"? Stop, wait, and do the rest slowly by hand.

## After downloading

1. **Look at the hands, faces and doors in every clip**, not only the first frame. One clip of ours had a third hand for half a second. Use only the good part, or make it again.
2. **The sparkle mark** in the bottom-right corner is Google's visible AI mark. Our framing keeps that corner out of the picture (the clips sit in cards and panels). In promo 03 it was
   also cleaned from the clips with `promos/03-homepage/scripts/wm_*.py`. Google also puts an invisible mark (SynthID) in every picture, so label the video as AI content when you upload
   (see `docs/BRAND.md`).
3. **Make clips easy to render**, or Remotion can time out on them:
   ```bash
   ffmpeg -i scene1.mp4 -an -c:v libx264 -preset slow -crf 14 -g 12 -keyint_min 12 -pix_fmt yuv420p -movflags +faststart promos/<promo>/public/clips/s1.mp4
   ```
4. A clip is 8 seconds at most: keep each shot under 7.8 s.

If Google changes the Flow website, the extension's clicks can stop working. Then use Flow by hand with the same prompts, and ask AG to look at `flow/logs/extension_live.log` and
`flow/extension/content.js`.
