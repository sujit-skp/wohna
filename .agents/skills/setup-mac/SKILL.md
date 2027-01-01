---
name: setup-mac
description: Gets a MacBook ready to make Wohna videos. Checks and installs Homebrew, Node, Python, ffmpeg, git-lfs, Chrome, the project packages and the voice key. Use on a new computer, or when any command in this repo is "not found" or fails to start.
---

# Set up this Mac

Goal: `node tools/check-setup.mjs` ends with `READY`. Explain each install in one plain sentence before running it, and let the person type their own Mac
password: never ask for it in the chat.

1. `xcode-select -p` shows a path? If not: `xcode-select --install`, and wait until they clicked through the window.
2. `brew --version` works? If not, ask the person to paste the install line from https://brew.sh into Terminal themselves (it asks for their password).
   On Apple Silicon, then run what it prints under "Next steps", usually:
   `echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile && eval "$(/opt/homebrew/bin/brew shellenv)"`
3. `brew install node python ffmpeg git git-lfs`. Chrome, only if `/Applications/Google Chrome.app` is missing: `brew install --cask google-chrome`
4. In the repo folder:
   ```bash
   git lfs install && git lfs pull
   npm install
   python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt
   ```
5. `.env` missing? Ask the person for the file they were sent privately and where it is, then copy it into this folder. If they only have the two values:
   `cp .env.example .env` and let **them** type the values in. Never show the contents.
6. `node tools/check-setup.mjs`. Fix each `MISSING` line with the command it prints, and run it again until `READY`.
7. Prove it works:
   ```bash
   npx tsc --noEmit
   node tools/stills.mjs promos/05-december-motion 400
   node tools/render.mjs promos/05-december-motion --720
   node tools/qc.mjs promos/05-december-motion
   ```
   The first picture downloads Remotion's own browser (about 110 MB, once). Open the picture and the video and ask the person if they look right.
   The render line ends with `(videotoolbox)` when the Mac's video chip is used. `(x264)` is fine too, only slower.

If something fails, look in the table at the end of `docs/SETUP-MAC.md`. Fix the cause; don't edit the promos to get around a missing program.
