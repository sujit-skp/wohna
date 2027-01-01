// Shared by render.mjs, stills.mjs and qc.mjs: reads promos/<folder>/promo.json and opens its composition.
//   promo.json: { "id": Remotion composition id, "name": output file name, "entry", "publicDir",
//                 "audio": finished mix inside the promo folder, or null when the sound is inside the composition }
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { ensureBrowser, selectComposition } from "@remotion/renderer";

export const REPO = path.resolve(import.meta.dirname, "..", "..");

export const loadPromo = (arg) => {
  const list = fs.readdirSync(path.join(REPO, "promos")).filter((d) => fs.existsSync(path.join(REPO, "promos", d, "promo.json")));
  const root = [path.resolve(arg ?? ""), path.join(REPO, "promos", arg ?? "")].find((d) => arg && fs.existsSync(path.join(d, "promo.json")));
  if (!root) {
    console.error(`Say which promo, for example: promos/${list.at(-1)}\nPromos:\n  ${list.join("\n  ")}`);
    process.exit(1);
  }
  return { entry: "src/index.tsx", publicDir: "public", audio: "public/audio/mix.wav", ...JSON.parse(fs.readFileSync(path.join(root, "promo.json"), "utf8")), root };
};

// Pictures only: the finished mix is added by ffmpeg, so the composition's own <Audio> is switched off where it can be.
export const openComposition = async (promo) => {
  await ensureBrowser();
  const serveUrl = await bundle({ entryPoint: path.join(promo.root, promo.entry), publicDir: path.join(promo.root, promo.publicDir) });
  const inputProps = promo.audio ? { audio: false } : {};
  const composition = await selectComposition({ serveUrl, id: promo.id, inputProps, chromiumOptions: { gl: "angle" } });
  return { serveUrl, inputProps, composition };
};

export const ffmpeg = (args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });

// H.264 encoders to try in order: the computer's video chip first, then x264 on the CPU (always works).
export const encoders = (pixels) => {
  const big = pixels > 1920 * 1080 * 1.5;
  const all = {
    videotoolbox: ["-c:v", "h264_videotoolbox", "-b:v", big ? "50M" : "18M", "-maxrate", big ? "70M" : "25M", "-bufsize", big ? "140M" : "50M", "-profile:v", "high"],
    nvenc: ["-c:v", "h264_nvenc", "-preset", "p6", "-rc", "vbr", "-cq", "17", "-b:v", "0", "-maxrate", big ? "60M" : "25M", "-bufsize", big ? "120M" : "50M", "-profile:v", "high"],
    x264: ["-c:v", "libx264", "-preset", "slow", "-crf", "17", "-profile:v", "high"],
  };
  return Object.entries(all).filter(([name]) => name === "x264" || (name === "videotoolbox") === (process.platform === "darwin"));
};
