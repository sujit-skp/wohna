# How we make a Wohna promo

In Antigravity, `/new-promo` walks through all of this. Read it once anyway: knowing why each step exists is what makes the next video good.

```
idea → facts → script → voice → word times → scenes → music + sounds → stills → test render → final
                 ✋                                                      ✋          ✋
```
✋ = show it to the person who decides, and wait for a yes. A change costs a minute there and an hour later.

## 1. Idea and facts

- **One video, one idea, one action.** "Five rooms free in December → explore rooms on Wohna."
- Where does it run? Reels and ads: vertical 9:16, 30–35 s. Homepage or YouTube: wide 16:9, 30–50 s.
- Collect the facts from wohna.eu with links and the date (`docs/BRAND.md` has the rules). Save the brief as `brief.md`.

## 2. Script

The script decides if the video works. Write it before anything visual.

- **The first 2–3 seconds are everything.** Say something the right viewer recognises at once: "Vienna in December? Magical. Still no room? Not so magical."
- Order: hook → promise → proof (real rooms, real screens) → how easy it is → why it's safe → one clear call to action → "Wohna."
- About **2 words per second**: 60–70 words for 30–35 s. Less text makes a better video.
- Short spoken sentences. Read it out loud. If you run out of breath, cut.

`vo/script.txt` has one line per thought, each with a delivery tag. An empty line makes a longer pause:

```
[warm encouragement] Vienna in December? Magical.
[wry humor] Still no room? Not so magical.

[excited] Your December room shortlist just dropped.
```

Tags: `playful`, `confident`, `excited`, `warm encouragement`, `wry humor`, `urgent`, `calm wonder`, `tense curiosity`, `thoughtful reflection`, `quiet intensity`, `dramatic`,
`conspiratorial`, `whisper`. Don't use `sad`: it sounds like a slow robot.

## 3. Storyboard

A table in `brief.md`: time, spoken line, picture, words on screen. Words on screen are **shorter** than the spoken ones, never the same full sentence. Change the picture every 2–3 seconds, and
give each screen one thing to look at.

## 4. Voice and timing

```bash
node tools/tts.mjs --file promos/06-name/vo/script.txt --out promos/06-name/vo/vo --wav
python -X utf8 promos/06-name/scripts/build_vo.py
```

The first command makes the voice (Azure, "Andrew HD") and the time of every word. The second one sets the pauses and prints each word with its number: `24:Five@11.914`. Those numbers drive
everything: in the code, `W(24)` is the frame where "Five" starts. So when timing changes, pictures and sounds move together.

To give a scene more time, make the pause before its first word longer in the `GAP` table. Never slow down or speed up the voice.

## 5. Pictures

1. Real photos and real screens from wohna.eu come first. `promos/04-december-editorial/capture.mjs` shows how to take phone and desktop screenshots automatically.
2. Wohna screens that move (calendar, booking, chat, payment) are rebuilt in code in `src/ui.tsx`. They stay sharp at every size and can be animated. Copy the real site exactly, with made-up
   names and no real person's data.
3. People and moods: Google Flow (`docs/FLOW.md`).

## 6. Scenes

`src/Promo.tsx` lists the scenes. Start from the copied promo and change one scene at a time. To see it live: `npx remotion studio promos/06-name/src/index.tsx --public-dir promos/06-name/public`

What makes it look expensive:

- **Calm movement.** Soft springs, slow zooms on photos (1.04 → 1.12), 8–24 frames of cross-fade.
- **Old text leaves before new text arrives.** Two layouts must never shine through each other.
- **Show where to look.** A cursor or fingertip that taps the button, then the button reacts, then the screen changes.
- **Go through things, not past them**: push into the laptop, and the website fills the screen.
- **On the beat.** In 05 each room is exactly one bar of music (1.92 s at 125 BPM), and the swipe lands on the downbeat.
- One coral thing per screen. Lots of empty space. Big text.

## 7. Music and sounds

```bash
python -X utf8 promos/06-name/scripts/music.py
python -X utf8 promos/06-name/scripts/mix.py
```

`music.py` builds the track from scratch, so there are no licence problems. It starts small, **drops when Wohna or the solution appears**, lifts before the ending and resolves on the last
"Wohna". Set the word numbers at the top. Give each campaign its own feel: change tempo, chords or instruments.

`mix.py` puts voice, music and effects together at −14 LUFS, the level social platforms expect. Each line in `CUES` is (time, sound, loudness, left/right). Aim for one small sound every 1–2 seconds:
pops, clicks, swipes, soft whooshes. Keep big hits for one or two moments. It prints a warning when a sound repeats too soon.

More sounds: everything in `sfx/`, or make new ones with `tools/synth.py`.

## 8. Look before you render

```bash
node tools/stills.mjs promos/06-name             # one picture per second, on sheets
node tools/stills.mjs promos/06-name 352 640     # full size
```

- [ ] Nothing cropped, nothing overlapping, no text on faces
- [ ] Readable on a phone at arm's length
- [ ] Vertical: top 180 px, bottom 260 px and 72 px at the sides are free of important things
- [ ] Prices, names, districts and dates match wohna.eu today
- [ ] Hands hold things properly, and no extra fingers
- [ ] No scene is empty for more than a moment
- [ ] The logo and the call to action stay long enough to read twice

## 9. Render and check

```bash
node tools/render.mjs promos/06-name --720       # watch this one first, with sound, on a phone
node tools/render.mjs promos/06-name             # final, 1080p
node tools/qc.mjs promos/06-name                 # must say PASS, then look at the sheet it made
```

Move the approved file to `promos/06-name/final/`, and write in `plan.md` what was decided and what the client still has to confirm.

## What we learned the hard way

| What happened | What we do now |
|---|---|
| "It runs too fast" (twice) | Longer pauses and fewer shots: 13 instead of 16. The homepage film went from 30 s to 51 s and got better each time |
| "Some sounds are too loud, like big bells" | Bells and sparkles sit 18 dB under the voice, other effects 10 dB. Ringing sounds feel louder than the meter says |
| "The music is not good" | A real arrangement with a drop on the key word instead of a cheerful loop |
| Hard jumps and white flashes between pages | Background dissolves into background; content fades out first, then in |
| The voice was made before anyone saw the script | Script first, then a yes, then voice |
| A Wohna photo appeared as the scam listing | Only neutral free photos for anything negative |
| A first draft promised escrow and guarantees | Only claims that are on the site or confirmed by the client |
| Flow blocked a harmless scene | Short, plain prompts, and stylized 3D people |
| Flow clips froze the render | Re-save clips with `-g 12` (see `docs/FLOW.md`) |
| A third hand for half a second | Watch every AI clip to the end before using it |
