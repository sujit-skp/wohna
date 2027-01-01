// Render a promo to promos/<promo>/renders/.
//   node tools/render.mjs promos/05-december-motion          full size of the composition (1080p)
//   node tools/render.mjs promos/05-december-motion --4k     double size (4K)
//   node tools/render.mjs promos/05-december-motion --720    quick check copy
//   --encoder x264    skip the video chip      --concurrency 2    fewer Chrome workers on a small machine
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { renderFrames, renderMedia } from "@remotion/renderer";
import { encoders, ffmpeg, loadPromo, openComposition } from "./lib/promo.mjs";

const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const promo = loadPromo(args.find((a) => !a.startsWith("--")));
// A MacBook Air has no fan: 2 workers with 8 GB of memory, 3 with more. Elsewhere 4.
const workers = Number(opt("--concurrency", process.platform !== "darwin" ? 4 : os.totalmem() < 12e9 ? 2 : 3));
const [scale, tag] = args.includes("--4k") ? [2, "4K"] : args.includes("--720") ? [2 / 3, "720p"] : [1, "1080p"];
const outDir = path.join(promo.root, "renders");
const frames = path.join(outDir, "frames");
const out = path.join(outDir, `${promo.name}-${tag}.mp4`);
fs.rmSync(frames, { recursive: true, force: true });
fs.mkdirSync(frames, { recursive: true });

const { serveUrl, inputProps, composition } = await openComposition(promo);
let audio = promo.audio && path.join(promo.root, promo.audio);
if (!audio) {
  audio = path.join(frames, "audio.wav");
  await renderMedia({ serveUrl, composition, inputProps, codec: "wav", outputLocation: audio, chromiumOptions: { gl: "angle" } });
}
let last = 0;
await renderFrames({
  composition, serveUrl, inputProps, outputDir: frames, imageFormat: "jpeg", jpegQuality: 95, scale,
  chromiumOptions: { gl: "angle" }, concurrency: workers, timeoutInMilliseconds: 120000,
  onStart: () => {},
  onFrameUpdate: (done) => { if (done - last >= 150) { last = done; console.log(`frames ${done}/${composition.durationInFrames}`); } },
});

const first = fs.readdirSync(frames).filter((f) => f.endsWith(".jpeg")).sort()[0];
const m = first.match(/^(.*?)(\d+)\.jpeg$/);
const input = ["-framerate", String(composition.fps), "-start_number", String(Number(m[2])), "-i", path.join(frames, `${m[1]}%0${m[2].length}d.jpeg`), "-i", audio];
const tail = ["-map", "0:v", "-map", "1:a", "-pix_fmt", "yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
  "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-t", String(composition.durationInFrames / composition.fps), "-movflags", "+faststart", out];
const tries = encoders(composition.width * composition.height * scale * scale).filter(([name]) => !opt("--encoder") || name === opt("--encoder"));
let used;
for (const [name, enc] of tries) {
  try { ffmpeg([...input, ...enc, ...tail]); used = name; break; } catch { console.log(`${name} did not work on this machine`); }
}
if (!used) { console.error(`No encoder worked. The frames are still in ${frames}`); process.exit(1); }
fs.rmSync(frames, { recursive: true, force: true });
console.log(`wrote ${out} (${used})\nNext: node tools/qc.mjs ${path.relative(process.cwd(), promo.root)}`);
