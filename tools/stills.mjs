// Look at a promo without rendering the video. Files go to promos/<promo>/media/images/stills/.
//   node tools/stills.mjs promos/05-december-motion              contact sheets, one frame per second
//   node tools/stills.mjs promos/05-december-motion 120 400      those frames at full size -> f0120.jpg, f0400.jpg
//   --step 15   more frames in the sheets      --offset 0   first frame (default 15)
import fs from "node:fs";
import path from "node:path";
import { renderStill } from "@remotion/renderer";
import { ffmpeg, loadPromo, openComposition } from "./lib/promo.mjs";

const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? Number(args[args.indexOf(n) + 1]) : d);
const free = args.filter((a, i) => !a.startsWith("--") && !String(args[i - 1]).startsWith("--"));
const nums = free.filter((a) => /^\d+$/.test(a)).map(Number);
const promo = loadPromo(free.find((a) => !/^\d+$/.test(a)));
const out = path.join(promo.root, "media", "images", "stills");
fs.mkdirSync(out, { recursive: true });

const { serveUrl, inputProps, composition } = await openComposition(promo);
const { width, height, durationInFrames } = composition;
const offset = opt("--offset", 15), step = opt("--step", 30);
const frames = nums.length ? nums : Array.from({ length: Math.ceil((durationInFrames - offset) / step) }, (_, i) => offset + i * step);
const files = [];
for (const frame of frames) {
  const file = path.join(out, `f${String(frame).padStart(4, "0")}.jpg`);
  await renderStill({ composition, serveUrl, output: file, frame, scale: nums.length ? 1 : 0.4, imageFormat: "jpeg", jpegQuality: 90, inputProps, chromiumOptions: { gl: "angle" } });
  files.push(file);
  process.stdout.write(`${frame} `);
}
console.log();
if (nums.length) { console.log(files.join("\n")); process.exit(0); }

// 12 frames per sheet: 6x2 for vertical videos, 3x4 for wide ones
const [cols, w, h] = height > width ? [6, 360, 640] : [3, 640, 360];
for (let s = 0; s < files.length; s += 12) {
  const g = files.slice(s, s + 12);
  const sheet = path.join(out, `sheet-${String(s / 12 + 1).padStart(2, "0")}.jpg`);
  const list = path.join(out, "list.txt");
  fs.writeFileSync(list, g.map((f) => `file '${f.replaceAll("\\", "/").replaceAll("'", "'\\''")}'\nduration 1`).join("\n"));
  ffmpeg(["-f", "concat", "-safe", "0", "-i", list, "-vf", `scale=${w}:${h},tile=${cols}x${12 / cols}:padding=4`, "-frames:v", "1", "-q:v", "3", sheet]);
  fs.rmSync(list);
  console.log(`${sheet}  frames ${frames[s]}-${frames[Math.min(s + 11, frames.length - 1)]}, left to right, top to bottom`);
}
for (const f of files) fs.rmSync(f);
