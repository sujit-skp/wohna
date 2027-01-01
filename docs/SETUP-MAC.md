# Set up a MacBook for Wohna videos

The quick way: install steps 1 and 2 below, open this folder in Antigravity, type `/setup-mac` and let it do the rest.

## What has to be installed

| # | What | Why | How |
|---|---|---|---|
| 1 | **Antigravity** | The AI that edits the videos with you | [antigravity.google](https://antigravity.google), sign in with your Google account |
| 2 | **Homebrew** | Installs the other programs | Paste the line from [brew.sh](https://brew.sh) into Terminal, then run the "Next steps" lines it prints |
| 3 | Xcode command line tools | Basic Mac developer tools | `xcode-select --install` (Homebrew usually does this for you) |
| 4 | **Node.js** 22 or newer | Runs Remotion and the tools | `brew install node` |
| 5 | **Python** 3.11 or newer | Music, sounds and mixing | `brew install python` |
| 6 | **ffmpeg** | Makes and checks the MP4 files | `brew install ffmpeg` |
| 7 | **git + git-lfs** | Downloads the project and its big videos | `brew install git git-lfs` |
| 8 | **Google Chrome** | Google Flow and its extension | `brew install --cask google-chrome` |
| 9 | Project packages | Remotion, voice, fonts, numpy, … | the commands below |
| 10 | **`.env` file** | The Azure voice key | You get it privately; put it in this folder |
| 11 | **Google AI plan with Flow** | Only to generate new characters or clips | Your own Google account, [flow.google.com](https://flow.google.com/) |

You don't need Photoshop, Premiere, After Effects, Docker or an Apple developer account.

## All commands in one go

```bash
brew install node python ffmpeg git git-lfs
brew install --cask google-chrome          # skip if you have Chrome

git lfs install
git clone <the repo address you were given> wohna
cd wohna
git lfs pull                               # the finished videos, about 0.8 GB

npm install
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# now put the .env file you were sent into this folder, then:
node tools/check-setup.mjs
```

It should end with **READY**. Files that start with a dot are hidden in Finder: press **Cmd + Shift + .** to see `.env`.
Your browser may save the file as `env` or `.env.txt`: the name must be exactly `.env`.

**In every new terminal**, run `source .venv/bin/activate` first. The prompt then starts with `(.venv)`.

Keep about 15 GB free. The project is about 1 GB, the packages about 1 GB, and a 4K render needs several GB while it runs.

## MacBook Air tips

The Air has no fan, so it slows down when it gets hot. The render tool already uses fewer workers on a Mac (2 with 8 GB of memory, 3 with more).

- Plug it in and put it on a hard table, not on a bed or a sofa.
- Quit Chrome and other big apps before a render, above all with 8 GB of memory.
- Stop it from sleeping during a render: `caffeinate -i node tools/render.mjs promos/05-december-motion`
- Work with stills and `--720` renders. Do the full size once at the end. Instagram and Facebook ads only need 1080×1920; make `--4k` only if someone asks.
- Out of memory, or Chrome crashes in the middle? Add `--concurrency 1`.

## If something goes wrong

| You see | Do this |
|---|---|
| `command not found: brew` | Run the "Next steps" lines Homebrew printed, then open a new terminal |
| `command not found: python` | `source .venv/bin/activate` |
| `No module named numpy` | The same, then `pip install -r requirements.txt` |
| A finished video won't open and is only about 130 bytes | `git lfs install && git lfs pull` |
| `AZURE_SPEECH_KEY missing in .env` | The `.env` file is missing or has the wrong name (see above) |
| Azure answers `401` or `Forbidden` | The key was changed or switched off: ask the owner for a new one |
| macOS asks if the terminal may open your Downloads folder | Allow it: the Flow helper moves your downloads |
| Fonts look wrong in a picture | The fonts come from Google Fonts: check the internet connection and try again |
| `videotoolbox did not work on this machine` | Nothing: it continues with x264 by itself |
| Port 7890 in use | The Flow helper already runs in another terminal window |

## Good to know

These videos were made on a Windows PC. Everything Windows-only was replaced and re-tested there, but the Mac parts themselves (the Mac video chip, starting
Chrome, Homebrew) have not been run on a real MacBook yet. `/setup-mac` finishes with a small test render to prove your machine works.
Emoji look a little different on a Mac (Apple's own drawings), and in `04-december-editorial` the small text uses Open Sans instead of Segoe UI.
