// Voiceover with Microsoft Azure Speech. Needs AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in .env (repo root).
// Writes <out>.wav + <out>.json (the time of every word) + <out>.srt
//
//   node tools/tts.mjs --file promos/06-spring/vo/script.txt --out promos/06-spring/vo/vo --wav
//   node tools/tts.mjs --text "Hello from Wohna." --out /tmp/test --wav
//   node tools/tts.mjs --voices --locale en-US        list the voices
//
// Options: --voice (default en-US-Andrew:DragonHDLatestNeural, the Wohna narrator)   --gap 350 / --para-gap 600 (pauses, ms)
//          --say names.json  { "Wohna": "how to say it" } when a name is spoken wrong (timings keep the real spelling)
// Script lines start with a delivery tag such as [playful] or [confident] (full list: TAGS below). The tag is not spoken.
// A blank line between paragraphs gives the longer pause. --out has no extension.

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
if (fs.existsSync(path.join(root, ".env"))) process.loadEnvFile(path.join(root, ".env"));

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const env = (k) => {
  if (!process.env[k] || process.env[k].startsWith("PASTE")) throw new Error(`${k} missing in .env (see .env.example)`);
  return process.env[k];
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// [tag] -> prosody offsets on top of --rate/--pitch (percent). Unknown tags are spoken neutrally.
const TAGS = {
  "quiet intensity": { rate: -8, pitch: -3, volume: -12 },
  "tense curiosity": { rate: 3, pitch: 1, volume: 0 },
  "calm wonder": { rate: -10, pitch: -1, volume: -6 },
  "thoughtful reflection": { rate: -8, pitch: -3, volume: -4 },
  urgent: { rate: 8, pitch: 2, volume: 6 },
  dramatic: { rate: -6, pitch: -4, volume: 6 },
  whisper: { rate: -10, pitch: -2, volume: -20 },
  excited: { rate: 8, pitch: 4, volume: 4 },
  sad: { rate: -12, pitch: -4, volume: -8 },
  playful: { rate: 4, pitch: 3, volume: 2 },
  "wry humor": { rate: -4, pitch: -2, volume: -2 },
  confident: { rate: 0, pitch: -1, volume: 4 },
  conspiratorial: { rate: -6, pitch: -2, volume: -10 },
  "warm encouragement": { rate: -4, pitch: 1, volume: 0 },
};
const num = (v) => Number(String(v).replace("%", ""));
const pct = (n) => `${n >= 0 ? "+" : ""}${n}%`;
// --say <file.json> { "Word or phrase": "how to say it" }: spoken through an SSML alias, while the word timings,
// SRT and subtitles keep the real spelling (same idea as cast.mjs). Longest phrase wins; one pass, so no nesting.
const SAY = opt("say") ? JSON.parse(fs.readFileSync(path.resolve(opt("say")), "utf8")) : {};
const sayKeys = Object.keys(SAY).sort((a, b) => b.length - a.length);
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const sayRe = sayKeys.length ? new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])(${sayKeys.map(reEsc).join("|")})(?![\\p{L}\\p{M}\\p{N}])`, "gu") : null;
const sayAs = (s) => (sayRe ? s.replace(sayRe, (w) => `<sub alias="${SAY[w]}">${w}</sub>`) : s);
// Azure reports an alias as its spoken words, then a stray token 'aliasTail">Real Words more' (the tail may be empty,
// and the token may swallow the next real words, whose timing it then carries). Rebuild real-spelling timings.
const unAlias = (got) => {
  const out = [];
  const spread = (texts, a, b) => texts.forEach((w, k) => out.push({ word: w, start: a + ((b - a) * k) / texts.length, end: a + ((b - a) * (k + 1)) / texts.length }));
  for (const w of got) {
    const at = w.word.indexOf('">');
    if (at < 0) { out.push(w); continue; }
    const tail = w.word.slice(0, at);
    const real = w.word.slice(at + 2);
    const key = sayKeys.find((k) => real.startsWith(k));
    if (!key) { out.push({ ...w, word: real }); continue; }
    const rest = real.slice(key.length);
    const punct = rest.match(/^[^\s]*/)[0];
    const more = rest.slice(punct.length).trim().split(/\s+/).filter(Boolean);
    const popped = out.splice(out.length - (SAY[key].split(/\s+/).length - (tail ? 1 : 0)));
    const a = popped.length ? popped[0].start : w.start;
    let b = tail ? w.end : popped.length ? popped.at(-1).end : w.start;
    let c = w.end; // the trailing real words own [b, c]
    if (tail && more.length) { b = w.start + (w.end - w.start) / (1 + more.length); }
    const kw = key.split(/\s+/);
    kw[kw.length - 1] += punct;
    spread(kw, a, b);
    if (more.length) spread(more, b, c);
  }
  return out;
};
// Azure sometimes reports two words as one entry ("New place?"). The pictures count words, so every entry must be ONE word:
// share its time out by word length.
const oneWordEach = (w) => {
  const parts = w.word.split(/\s+/).filter(Boolean);
  if (parts.length < 2) return [w];
  const total = parts.reduce((n, p) => n + p.length, 0);
  let at = w.start;
  return parts.map((word) => { const start = at; at += ((w.end - w.start) * word.length) / total; return { word, start, end: at }; });
};
const taggedSsml = (text) =>
  text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const m = l.match(/^\[([^\]]+)\]\s*(.*)$/);
      const t = TAGS[m?.[1].toLowerCase().trim()] ?? {};
      const line = m ? m[2] : l;
      return `<prosody rate="${pct(num(opt("rate", 0)) + (t.rate ?? 0))}" pitch="${pct(num(opt("pitch", 0)) + (t.pitch ?? 0))}" volume="${pct(t.volume ?? 0)}">${sayAs(esc(line))}</prosody>`;
    })
    .join(`<break time="${opt("gap", 350)}ms"/>`);

// ---------- Azure ----------

const azure = async (text) => {
  const sdk = (await import("microsoft-cognitiveservices-speech-sdk")).default;
  const config = sdk.SpeechConfig.fromSubscription(env("AZURE_SPEECH_KEY"), env("AZURE_SPEECH_REGION"));
  config.speechSynthesisOutputFormat = args.includes("--wav")
    ? sdk.SpeechSynthesisOutputFormat.Riff48Khz16BitMonoPcm
    : sdk.SpeechSynthesisOutputFormat.Audio48Khz192KBitRateMonoMp3;
  const synth = new sdk.SpeechSynthesizer(config, null);

  if (args.includes("--voices")) {
    const res = await synth.getVoicesAsync(opt("locale", "en-US"));
    for (const v of res.voices) {
      console.log(`${v.shortName.padEnd(36)} ${v.gender === 1 ? "female" : v.gender === 2 ? "male" : "?"}  styles: ${(v.styleList ?? []).join(", ") || "-"}`);
    }
    synth.close();
    process.exit(0);
  }

  const voice = opt("voice", "en-US-Andrew:DragonHDLatestNeural");
  const lang = voice.split("-").slice(0, 2).join("-");
  const wrap = (inner) => {
    if (opt("style")) inner = `<mstts:express-as style="${opt("style")}">${inner}</mstts:express-as>`;
    return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${lang}"><voice name="${voice}">${inner}</voice></speak>`;
  };

  // Tagged scripts are synthesised a few paragraphs (blank-line blocks) per request and joined.
  // Pauses: --gap between lines (ms, default 350), --para-gap between paragraphs (600). The paragraph
  // breaks sit INSIDE a request: Azure drops a <break> at the very end of a request (the pause came out
  // ~0.1 s), and longer requests keep the HD voices natural. --chunk-words (350, ~2.5 min) per request;
  // Azure caps a request at 10 minutes.
  let docs;
  if (opt("ssml")) docs = [fs.readFileSync(path.resolve(opt("ssml")), "utf8")];
  else if (/^\s*\[[^\]]+\]/m.test(text)) {
    const blocks = text.split(/\r?\n\s*\r?\n/).map((b) => b.trim()).filter(Boolean);
    const count = (s) => s.replace(/\[[^\]]+\]/g, "").split(/\s+/).filter(Boolean).length;
    const groups = [];
    for (const b of blocks) {
      const g = groups.at(-1);
      if (g && g.reduce((n, x) => n + count(x), 0) + count(b) <= Number(opt("chunk-words", 350))) g.push(b);
      else groups.push([b]);
    }
    docs = groups.map((g) => wrap(g.map(taggedSsml).join(`<break time="${opt("para-gap", 600)}ms"/>`)));
  } else docs = [wrap(`<prosody rate="${opt("rate", "+0%")}" pitch="${opt("pitch", "+0%")}">${esc(text)}</prosody>`)];

  const pcmOf = (wav) => {
    let o = 12;
    while (o < wav.length) {
      const id = wav.toString("ascii", o, o + 4);
      const size = wav.readUInt32LE(o + 4);
      if (id === "data") return wav.subarray(o + 8, o + 8 + size);
      o += 8 + size + (size % 2);
    }
    throw new Error("no data chunk");
  };

  const words = [];
  const parts = [];
  let clock = 0;
  for (const [i, ssml] of docs.entries()) {
    if (docs.length > 1) process.stdout.write(`[${i + 1}/${docs.length}] `);
    for (let attempt = 1; ; attempt++) {
      const s = new sdk.SpeechSynthesizer(config, null);
      const got = [];
      s.wordBoundary = (_, e) => {
        const start = clock + e.audioOffset / 1e7;
        if (e.boundaryType === sdk.SpeechSynthesisBoundaryType.Punctuation) {
          if (got.length) got.at(-1).word += e.text; // keep । , . on the word so SRT can split sentences
        } else if (e.boundaryType === sdk.SpeechSynthesisBoundaryType.Word) {
          got.push({ word: e.text, start, end: start + e.duration / 1e7 });
        }
      };
      const result = await new Promise((resolve, reject) => s.speakSsmlAsync(ssml, resolve, reject));
      s.close();
      if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
        const audio = Buffer.from(result.audioData);
        const pcm = args.includes("--wav") ? pcmOf(audio) : audio;
        parts.push(pcm);
        words.push(...(sayKeys.length ? unAlias(got) : got).flatMap(oneWordEach));
        clock += args.includes("--wav") ? pcm.length / 2 / 48000 : result.audioDuration / 1e7;
        // Between requests: append silence AFTER the request's own audio (never cutting into it) up to
        // --para-gap, since the trailing <break> is dropped (WAV only; ~0.08 s is the next request's lead-in).
        if (args.includes("--wav") && i < docs.length - 1 && got.length) {
          const para = Number(opt("para-gap", 600)) / 1000;
          const pad = Math.max(0, para - (clock - got.at(-1).end) - 0.08);
          const n = Math.round(pad * 48000);
          parts.push(Buffer.alloc(n * 2));
          clock += n / 48000;
        }
        break;
      }
      const err = sdk.CancellationDetails.fromResult(result).errorDetails;
      if (attempt >= 4) throw new Error(`Azure: ${err}`);
      process.stdout.write(`(retry ${attempt}) `);
      await new Promise((r) => setTimeout(r, 4000 * attempt));
    }
  }
  if (docs.length > 1) console.log();

  if (!args.includes("--wav")) return { audio: Buffer.concat(parts), words };
  const pcm = Buffer.concat(parts);
  const h = Buffer.alloc(44);
  h.write("RIFF", 0);
  h.writeUInt32LE(36 + pcm.length, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(48000, 24);
  h.writeUInt32LE(96000, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(pcm.length, 40);
  return { audio: Buffer.concat([h, pcm]), words };
};

// ---------- run ----------

const text = opt("text") ?? (opt("file") ? fs.readFileSync(path.resolve(opt("file")), "utf8").trim() : "");
const out = opt("out");
if (!args.includes("--voices") && ((!text && !opt("ssml")) || !out)) throw new Error("need --text, --file or --ssml, and --out");

const { audio, words } = await azure(text);

const base = path.resolve(out);
fs.mkdirSync(path.dirname(base), { recursive: true });
const audioFile = `${base}.${args.includes("--wav") ? "wav" : "mp3"}`;
fs.writeFileSync(audioFile, audio);
fs.writeFileSync(`${base}.json`, JSON.stringify({ engine: "azure", text, words }, null, 1));

// SRT: one cue per sentence (split on । . ! ?), long sentences cut at ~8 words
const ts = (s) => {
  const ms = Math.round(s * 1000);
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
const cues = [];
let group = [];
for (const w of words) {
  group.push(w);
  if (/[।.!?|]$/.test(w.word) || group.length >= 8) {
    cues.push(group);
    group = [];
  }
}
if (group.length) cues.push(group);
fs.writeFileSync(
  `${base}.srt`,
  cues.map((g, i) => `${i + 1}\n${ts(g[0].start)} --> ${ts(g.at(-1).end)}\n${g.map((w) => w.word).join(" ")}\n`).join("\n"),
);

const dur = words.length ? words.at(-1).end : 0;
console.log(`saved ${path.relative(process.cwd(), audioFile)} (${dur.toFixed(2)} s, ${words.length} words) + .json + .srt`);
