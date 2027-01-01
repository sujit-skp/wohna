// Check a finished video and print PASS or FAIL. Also writes a picture sheet to look at.
//   node tools/qc.mjs promos/05-december-motion              the newest file in its renders/ folder
//   node tools/qc.mjs promos/05-december-motion --file promos/05-december-motion/final/x.mp4
// Checks: size, 30 fps, every frame there, sound there, -14 LUFS (±1), true peak under -0.5 dBTP, no black gap in the middle.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { ffmpeg, loadPromo } from "./lib/promo.mjs";

const args = process.argv.slice(2);
const fileArg = args.includes("--file") ? args[args.indexOf("--file") + 1] : null;
const promo = loadPromo(args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--file"));
const dir = path.join(promo.root, "renders");
const newest = () => fs.existsSync(dir) && fs.readdirSync(dir).filter((f) => f.endsWith(".mp4")).map((f) => path.join(dir, f)).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
const file = fileArg ? path.resolve(fileArg) : newest();
if (!file || !fs.existsSync(file)) { console.error("No video found: render first, or use --file"); process.exit(1); }

const info = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file], { encoding: "utf8" }));
const v = info.streams.find((s) => s.codec_type === "video"), a = info.streams.find((s) => s.codec_type === "audio");
const dur = Number(info.format.duration);
const probe = (extra) => spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, ...extra, "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).stderr;
const sound = a ? probe(["-map", "0:a", "-af", "ebur128=peak=true"]).split("Summary:").at(-1) : "";
const lufs = Number(sound.match(/I:\s+(-?[\d.]+) LUFS/)?.[1]), peak = Number(sound.match(/Peak:\s+(-?[\d.]+) dBFS/)?.[1]);
const black = [...probe(["-map", "0:v", "-vf", "scale=480:-2,blackdetect=d=0.3:pix_th=0.06"]).matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)]
  .map((m) => [Number(m[1]), Number(m[2])]).filter(([s, e]) => s > 0.1 && e < dur - 0.1);
const short = Math.min(v.width, v.height);
const checks = [
  ["size", [720, 1080, 2160].includes(short), `${v.width}x${v.height}`],
  ["30 fps", v.r_frame_rate === "30/1", v.r_frame_rate],
  ["every frame", Math.abs(Number(v.nb_frames) - dur * 30) <= 3, `${v.nb_frames} frames, ${dur.toFixed(2)} s`],
  ["sound", !!a, a ? `${a.codec_name} ${a.sample_rate} Hz` : "no audio stream"],
  ["loudness -14 LUFS", Math.abs(lufs + 14) <= 1, `${lufs} LUFS`],
  ["true peak", peak < -0.5, `${peak} dBTP`],
  ["no black gap", !black.length, black.length ? black.map(([s, e]) => `${s}-${e} s`).join(", ") : "none"],
];
for (const [name, ok, val] of checks) console.log(`${ok ? "ok  " : "FAIL"}  ${name.padEnd(18)} ${val}`);

const cols = v.height > v.width ? 9 : 6, every = 1;
const sheet = path.join(promo.root, "renders", `${path.basename(file, ".mp4")}-sheet.jpg`);
fs.mkdirSync(path.dirname(sheet), { recursive: true });
ffmpeg(["-i", file, "-vf", `fps=1/${every},scale=${v.height > v.width ? 200 : 360}:-2,tile=${cols}x${Math.ceil((Math.floor(dur / every) + 1) / cols)}:padding=4`, "-frames:v", "1", "-q:v", "3", sheet]);
const pass = checks.every((c) => c[1]);
console.log(`\nQC ${path.basename(file)}: ${pass ? "PASS" : "FAIL"}\nNow LOOK at ${sheet} (one picture per second): the numbers can't see a cropped word or an ugly overlap.`);
process.exit(pass ? 0 : 2);
