// Is this computer ready to make Wohna videos?   node tools/check-setup.mjs
// Uses only Node itself, so it also works before npm install. Prints what is missing and how to install it.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const mac = process.platform === "darwin";
const run = (cmd, args) => { const r = spawnSync(cmd, args, { encoding: "utf8" }); return r.error || r.status !== 0 ? null : (r.stdout + r.stderr).trim(); };
const how = (m, w) => (mac ? m : w);
const rows = [];
const add = (name, ok, detail, fix, optional = false) => rows.push({ name, ok: !!ok, detail, fix, optional });

const node = process.versions.node.split(".").map(Number);
add("Node.js 22+", node[0] >= 22, process.version, how("brew install node", "winget install OpenJS.NodeJS.LTS"));
add("git", run("git", ["--version"]), run("git", ["--version"]), how("xcode-select --install", "winget install Git.Git"));
add("git-lfs", run("git", ["lfs", "version"]), run("git", ["lfs", "version"])?.split(" ")[0], how("brew install git-lfs && git lfs install && git lfs pull", "winget install GitHub.GitLFS, then git lfs install && git lfs pull"));
const ff = run("ffmpeg", ["-version"]);
add("ffmpeg", ff, ff?.split("\n")[0].slice(0, 40), how("brew install ffmpeg", "winget install Gyan.FFmpeg"));
add("ffprobe", run("ffprobe", ["-version"]), "", how("brew install ffmpeg", "winget install Gyan.FFmpeg"));
if (ff) {
  const enc = run("ffmpeg", ["-hide_banner", "-encoders"]) ?? "";
  add("ffmpeg libx264", enc.includes("libx264"), "", "this ffmpeg build has no x264: install the full one (Mac: brew install ffmpeg)");
  const chip = how("h264_videotoolbox", "h264_nvenc");
  add(`video chip (${chip})`, enc.includes(chip), "", "fine without it: rendering uses x264, only slower", true);
}
const py = run("python", ["--version"]) ?? run("python3", ["--version"]);
add("Python 3.11+", py && Number(py.match(/3\.(\d+)/)?.[1]) >= 11, py, how("brew install python", "winget install Python.Python.3.13"));
const pyCmd = run("python", ["--version"]) ? "python" : "python3";
add("Python packages", run(pyCmd, ["-c", "import numpy, scipy, cv2, PIL"]) !== null, "numpy scipy cv2 PIL",
  how("python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt  (activate again in every new terminal)", "python -m venv .venv ; .venv\\Scripts\\activate ; pip install -r requirements.txt"));
add("npm packages", fs.existsSync(path.join(root, "node_modules", "@remotion", "renderer")), "", "npm install");
const chrome = how("/Applications/Google Chrome.app", "C:/Program Files/Google/Chrome/Application/chrome.exe");
add("Google Chrome", fs.existsSync(chrome), "", how("brew install --cask google-chrome", "winget install Google.Chrome"));
const env = fs.existsSync(path.join(root, ".env")) ? fs.readFileSync(path.join(root, ".env"), "utf8") : "";
const has = (k) => new RegExp(`^\\s*${k}\\s*=\\s*"?(?!PASTE)\\S+`, "m").test(env);
add("Azure voice key in .env", has("AZURE_SPEECH_KEY") && has("AZURE_SPEECH_REGION"), "", "put the .env file you were sent in this folder (or: cp .env.example .env and fill it in)");
const clip = path.join(root, "promos", "03-homepage", "final", "Wohna-Promo2-4K.mp4");
add("finished videos downloaded", fs.existsSync(clip) && fs.statSync(clip).size > 1e6, "", "git lfs install && git lfs pull");

for (const r of rows) console.log(`${r.ok ? "ok     " : r.optional ? "note   " : "MISSING"}  ${r.name.padEnd(30)} ${r.ok ? r.detail ?? "" : `-> ${r.fix}`}`);
const bad = rows.filter((r) => !r.ok && !r.optional).length;
console.log(bad ? `\n${bad} thing(s) to fix. Run this again afterwards.` : "\nREADY: everything needed is installed.");
process.exit(bad ? 1 : 0);
