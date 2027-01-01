import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadVietnam } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import words from "./words.json";

export const { fontFamily: HEAD } = loadVietnam("normal", { weights: ["500", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
export const { fontFamily: UI } = loadPoppins("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin", "latin-ext"] });

export const FPS = 30;
export const C = {
  blue: "#1e4fcc",
  logo: "#334eac",
  coral: "#ff5a57",
  navy: "#0f1b4d",
  ink: "#1e1e1e",
  muted: "#6b7280",
  line: "#e5e7eb",
  soft: "#f6f7fb",
  green: "#10b981",
  red: "#ef4444",
  night: "#0a0d1f",
};

// VO word start (in frames). Index = word number in src/words.json.
export const W = (i: number) => Math.round(words.words[i].start * FPS);
export const WE = (i: number) => Math.round(words.words[i].end * FPS);
export const TOTAL = Math.ceil(words.duration * FPS);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const IN = Easing.bezier(0.7, 0, 0.84, 0);
export const lerp = (f: number, a: number, b: number, from: number, to: number, easing = OUT) =>
  interpolate(f, [a, b], [from, to], { ...clamp, easing });
export const pop = (f: number, at: number, cfg: Partial<{ damping: number; stiffness: number; mass: number }> = {}) =>
  spring({ frame: f - at, fps: FPS, config: { damping: 13, stiffness: 170, mass: 0.75, ...cfg } });

// camera shake that decays after each hit frame
export const shake = (f: number, hits: number[], amp = 26, len = 10) => {
  let x = 0, y = 0, r = 0;
  for (const h of hits) {
    const d = f - h;
    if (d < 0 || d > len) continue;
    const k = (1 - d / len) ** 2 * amp;
    x += (random(`sx${h}-${d}`) - 0.5) * 2 * k;
    y += (random(`sy${h}-${d}`) - 0.5) * 2 * k;
    r += (random(`sr${h}-${d}`) - 0.5) * 0.06 * k;
  }
  return `translate(${x}px, ${y}px) rotate(${r}deg)`;
};

export const Shake: React.FC<{ hits: number[]; amp?: number; len?: number; children: React.ReactNode }> = ({ hits, amp, len, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: shake(f, hits, amp, len) }}>{children}</AbsoluteFill>;
};

// RGB-split slice glitch over `frames` (absolute frames of the parent sequence)
export const Glitch: React.FC<{ at: number[]; len?: number; children: React.ReactNode }> = ({ at, len = 5, children }) => {
  const f = useCurrentFrame();
  const hit = at.find((a) => f >= a && f < a + len);
  if (hit === undefined) return <AbsoluteFill>{children}</AbsoluteFill>;
  const d = f - hit;
  const bands = 7;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${-14 + d * 3}px)`, mixBlendMode: "screen", filter: "url(#rOnly)", opacity: 0.9 }}>{children}</AbsoluteFill>
      {Array.from({ length: bands }).map((_, i) => {
        const top = (i / bands) * 100;
        const off = (random(`g${hit}-${d}-${i}`) - 0.5) * 90 * (1 - d / len);
        return (
          <AbsoluteFill key={i} style={{ clipPath: `inset(${top}% 0 ${100 - top - 100 / bands}% 0)`, transform: `translateX(${off}px)` }}>
            {children}
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{ transform: `translateX(${12 - d * 2}px)`, mixBlendMode: "screen", filter: "url(#cOnly)", opacity: 0.7 }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ColorFilters: React.FC = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <filter id="rOnly"><feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
    <filter id="cOnly"><feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" /></filter>
  </svg>
);

export const Flash: React.FC<{ at: number; len?: number; color?: string; peak?: number }> = ({ at, len = 8, color = "#fff", peak = 1 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at - 1, at, at + len], [0, peak, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none" }} /> : null;
};

// subtle animated film grain
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.06 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

// soft drifting colour light (brand blobs) for bright scenes
export const Blobs: React.FC<{ colors?: string[]; opacity?: number }> = ({ colors = [C.blue, C.coral, "#7aa2ff"], opacity = 0.18 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", opacity }}>
      {colors.map((c, i) => {
        const x = 540 + Math.sin(f / 60 + i * 2.1) * 360;
        const y = 960 + Math.cos(f / 75 + i * 1.7) * 640;
        return <div key={i} style={{ position: "absolute", left: x - 450, top: y - 450, width: 900, height: 900, borderRadius: "50%", background: c, filter: "blur(160px)" }} />;
      })}
    </AbsoluteFill>
  );
};

// words that rise out of a mask, one per VO word frame (or staggered)
export const Rise: React.FC<{
  text: string;
  at: number | number[];
  size: number;
  color?: string;
  weight?: number;
  highlight?: Record<string, string>;
  stagger?: number;
  align?: "left" | "center";
  lineHeight?: number;
  font?: string;
  letterSpacing?: number;
}> = ({ text, at, size, color = C.ink, weight = 800, highlight = {}, stagger = 3, align = "center", lineHeight = 1.05, font = HEAD, letterSpacing = -0.02 }) => {
  const f = useCurrentFrame();
  const ws = text.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: align === "center" ? "center" : "flex-start", columnGap: size * 0.26, fontFamily: font, fontWeight: weight, fontSize: size, lineHeight, letterSpacing: `${letterSpacing}em`, color }}>
      {ws.map((w, i) => {
        const start = Array.isArray(at) ? at[Math.min(i, at.length - 1)] : at + i * stagger;
        const p = pop(f, start, { damping: 15, stiffness: 190 });
        const clean = w.replace(/[.,?!]/g, "");
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: size * 0.12, marginBottom: -size * 0.12 }}>
            <span style={{ display: "inline-block", transform: `translateY(${(1 - p) * 120}%) rotate(${(1 - p) * 6}deg)`, opacity: p < 0.03 ? 0 : 1, color: highlight[clean] ?? color }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

export const Cursor: React.FC<{ x: number; y: number; press?: number; scale?: number }> = ({ x, y, press = 0, scale = 1 }) => (
  <svg width={70 * scale} height={70 * scale} viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y, transform: `scale(${1 - press * 0.18})`, transformOrigin: "10% 10%", filter: "drop-shadow(0 8px 14px rgba(0,0,0,.35))" }}>
    <path d="M4 2 L4 20 L9 15.5 L12.5 22.5 L15.5 21 L12 14 L19 14 Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const Ripple: React.FC<{ x: number; y: number; at: number; color?: string; size?: number }> = ({ x, y, at, color = "#fff", size = 260 }) => {
  const f = useCurrentFrame();
  const p = lerp(f, at, at + 16, 0, 1);
  if (f < at || p >= 1) return null;
  return <div style={{ position: "absolute", left: x - (size * p) / 2, top: y - (size * p) / 2, width: size * p, height: size * p, borderRadius: "50%", border: `${8 * (1 - p)}px solid ${color}`, opacity: 1 - p }} />;
};

// radial particle burst (dots + streaks)
export const Burst: React.FC<{ x: number; y: number; at: number; colors?: string[]; n?: number; dist?: number; len?: number }> = ({ x, y, at, colors = [C.blue, C.coral, "#ffc94d", C.green], n = 22, dist = 420, len = 26 }) => {
  const f = useCurrentFrame();
  const d = f - at;
  if (d < 0 || d > len) return null;
  const p = OUT(d / len);
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + random(`b${at}${i}`) * 0.4;
        const r = dist * (0.55 + random(`r${at}${i}`) * 0.6) * p;
        const s = (10 + random(`s${at}${i}`) * 16) * (1 - p * 0.8);
        const streak = i % 3 === 0;
        return (
          <div key={i} style={{ position: "absolute", left: x + Math.cos(a) * r - s / 2, top: y + Math.sin(a) * r - s / 2, width: streak ? s * 3.5 : s, height: s, borderRadius: s, background: colors[i % colors.length], transform: `rotate(${(a * 180) / Math.PI}deg)`, opacity: 1 - p * 0.9 }} />
        );
      })}
    </>
  );
};

export const Ring: React.FC<{ x: number; y: number; at: number; color?: string; size?: number; len?: number; width?: number }> = ({ x, y, at, color = C.blue, size = 900, len = 20, width = 14 }) => {
  const f = useCurrentFrame();
  const d = f - at;
  if (d < 0 || d > len) return null;
  const p = OUT(d / len);
  return <div style={{ position: "absolute", left: x - (size * p) / 2, top: y - (size * p) / 2, width: size * p, height: size * p, borderRadius: "50%", border: `${width * (1 - p) + 1}px solid ${color}`, opacity: 1 - p }} />;
};

export const Mark: React.FC<{ size: number; white?: boolean; style?: React.CSSProperties }> = ({ size, white, style }) => (
  <Img src={staticFile("wohna-mark.svg")} style={{ width: size, height: size, filter: white ? "brightness(0) invert(1)" : undefined, ...style }} />
);

export const Wordmark: React.FC<{ size: number; color?: string; reveal?: number }> = ({ size, color = C.logo, reveal = 1 }) => (
  <div style={{ overflow: "hidden", display: "inline-block" }}>
    <div style={{ fontFamily: UI, fontWeight: 700, fontSize: size, letterSpacing: "0.02em", color, transform: `translateX(${(1 - reveal) * -105}%)`, lineHeight: 1 }}>WOHNA</div>
  </div>
);

// phone frame; children render inside a 600x1260 screen
export const Phone: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; dark?: boolean }> = ({ children, style, dark }) => (
  <div style={{ position: "absolute", width: 640, height: 1300, borderRadius: 96, background: "#0b0b0f", padding: 20, boxShadow: "0 60px 120px rgba(15,27,77,.35), 0 0 0 3px #2a2c35 inset", ...style }}>
    <div style={{ position: "relative", width: 600, height: 1260, borderRadius: 78, overflow: "hidden", background: dark ? C.night : "#fff" }}>
      {children}
      <div style={{ position: "absolute", top: 18, left: 210, width: 180, height: 50, borderRadius: 30, background: "#0b0b0f" }} />
    </div>
  </div>
);

export const Check: React.FC<{ size?: number; color?: string; bg?: string; draw?: number }> = ({ size = 40, color = "#fff", bg = C.green, draw = 1 }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24">
      <path d="M20 6 9 17l-5-5" fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={24} strokeDashoffset={24 * (1 - draw)} />
    </svg>
  </div>
);

export const Chip: React.FC<{ children: React.ReactNode; color?: string; bg?: string; size?: number; style?: React.CSSProperties }> = ({ children, color = C.ink, bg = "#fff", size = 30, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: size * 0.4, padding: `${size * 0.42}px ${size * 0.8}px`, borderRadius: 999, background: bg, color, fontFamily: UI, fontWeight: 600, fontSize: size, boxShadow: "0 10px 30px rgba(15,27,77,.12)", whiteSpace: "nowrap", ...style }}>
    {children}
  </div>
);

// eyebrow label like the site's section kickers ("WAYS TO STAY")
export const Eyebrow: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.coral, size = 30 }) => (
  <div style={{ fontFamily: UI, fontWeight: 600, fontSize: size, letterSpacing: "0.24em", color, textTransform: "uppercase" }}>{children}</div>
);
