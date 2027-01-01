# Wohna promo videos

Everything needed to make promo videos for [wohna.eu](https://www.wohna.eu): the five promos made so far (finished videos and full source), the
voice, music and sound tools, the Google Flow extension for generating characters and clips, and step-by-step guides.

The videos are written as code with [Remotion](https://www.remotion.dev) (React). You describe what you want to **Antigravity (AG)**, it edits the
code, and the tools here turn it into an MP4.

## Start here (MacBook)

1. Install the few things in **[docs/SETUP-MAC.md](docs/SETUP-MAC.md)**.
2. Put the `.env` file you were sent privately into this folder. It holds the voice key and is never in git.
3. Open this folder in Antigravity and type: **`/setup-mac`**. It checks the computer and fixes what is missing.
4. To make a video, type: **`/new-promo`** and describe it. AG follows [docs/GUIDE.md](docs/GUIDE.md) and stops to ask you at the right moments.

## The promos

| Folder | What it is | Format | Finished video |
|---|---|---|---|
| `promos/05-december-motion` | December rooms: 5 real listings on the beat. **Best starting point for vertical ads** | 9:16, 35 s | `final/Wohna-Promo3-1080x1920.mp4` |
| `promos/04-december-editorial` | The same campaign in a calm magazine style | 9:16, 30 s | `final/Wohna-December.mp4` + `.srt` |
| `promos/03-homepage` | Homepage film: Mia, Daniel, Aisha & Jonas (3D characters from Flow) + the Wohna screens. **Best starting point for wide videos** | 16:9, 51 s, 4K | `final/Wohna-Promo2-4K.mp4` |
| `promos/02-launch` | First launch promo: rental scams → Meet Wohna | 9:16, 54 s, 4K | `final/Wohna-Promo-4K-v2.mp4` |
| `promos/01-launch-ag` | Very first draft. Some claims in it are wrong, kept only as history | 9:16, 58 s | `final/WohnaPromo-1080x1920.mp4` |

**05 · December, motion**
![05](docs/previews/05-december-motion.jpg)
**04 · December, editorial**
![04](docs/previews/04-december-editorial.jpg)
**03 · Homepage**
![03](docs/previews/03-homepage.jpg)
**02 · Launch**
![02](docs/previews/02-launch.jpg)

## What is where

| Path | |
|---|---|
| `docs/SETUP-MAC.md` | What to install, and how to keep a MacBook Air happy |
| `docs/GUIDE.md` | How we make a promo, from idea to finished file, and what we learned |
| `docs/FLOW.md` | Making characters, photos and clips with Google Flow and the extension |
| `docs/BRAND.md` | Colours, fonts, tone, and which claims about Wohna are safe |
| `AGENTS.md`, `.agents/skills/` | The rules and guided tasks Antigravity reads by itself |
| `promos/<name>/` | One folder per video |
| `tools/` | Voice, sounds, stills, render, quality check, setup check |
| `flow/` | The Chrome extension, its loader and its download helper |
| `sfx/` | 166 ready sound effects, all at the same level |
