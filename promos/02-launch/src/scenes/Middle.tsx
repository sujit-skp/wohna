// Drop + brand (365-502), search (502-588), ways to stay (588-754), verified (754-895). Global frames.
import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Blobs, Burst, C, Check, Chip, Eyebrow, HEAD, lerp, Mark, OUT, Phone, pop, Ring, Ripple, Rise, Shake, UI, W, Wordmark } from "../kit";

const Light: React.FC<{ children?: React.ReactNode; bg?: string }> = ({ children, bg = "#fff" }) => (
  <AbsoluteFill style={{ background: bg }}>
    <Blobs />
    {children}
  </AbsoluteFill>
);

// ---------- Meet Wohna: logo drop, then the site's hero line
export const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const m = pop(f, W(29), { damping: 9, stiffness: 150 });
  const word = lerp(f, W(30) - 2, W(30) + 10, 0, 1);
  const up = lerp(f, W(31) - 8, W(31) + 6, 0, 1);
  const chips = ["Protected payments", "Verified listings", "Digital contracts", "Direct communication"];
  const img = pop(f, W(36), { damping: 15 });
  const signBar = lerp(f, W(34) + 2, W(34) + 12, 0, 1);
  return (
    <Light>
      <Shake hits={[W(29), W(34)]} amp={22}>
        <Ring x={540} y={820} at={W(29)} size={1500} color={C.blue} width={30} len={24} />
        <Ring x={540} y={820} at={W(29) + 4} size={1100} color={C.coral} width={18} len={22} />
        <Burst x={540} y={820} at={W(29)} n={30} dist={620} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", transform: `translateY(${interpolate(up, [0, 1], [600, 120])}px) scale(${interpolate(up, [0, 1], [1, 0.42])})`, transformOrigin: "50% 0" }}>
          <div style={{ transform: `scale(${m}) rotate(${(1 - m) * -40}deg)` }}>
            <Mark size={340} />
          </div>
          <div style={{ marginTop: 10 }}><Wordmark size={150} reveal={word} /></div>
        </div>
        <div style={{ position: "absolute", left: 90, top: 470, opacity: up }}>
          <div style={{ display: "flex", gap: 30 }}>
            <Rise text="Search." at={W(31)} size={128} align="left" />
            <Rise text="Book." at={W(32)} size={128} align="left" />
          </div>
          <div style={{ position: "relative", display: "inline-block" }}>
            <div style={{ position: "absolute", left: -6, bottom: 20, height: 50, width: `${signBar * 104}%`, background: "rgba(255,90,87,.18)", borderRadius: 8 }} />
            <Rise text="Sign." at={W(34)} size={128} color={C.coral} align="left" />
          </div>
          <div style={{ marginTop: 16, width: 900 }}>
            <Rise text="Rental homes, entirely online." at={[W(35), W(36), W(37), W(38)]} size={70} align="left" weight={700} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 90, top: 1060, width: 900, height: 560, borderRadius: 48, overflow: "hidden", transform: `translateY(${(1 - img) * 900}px) rotate(${(1 - img) * 6}deg)`, boxShadow: "0 40px 90px rgba(15,27,77,.25)" }}>
          <Img src={staticFile("img/hero.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", transform: `scale(${lerp(f, W(36), 502, 1.15, 1.02)})` }} />
        </div>
        {chips.map((c, i) => {
          const p = pop(f, W(37) + i * 4, { damping: 11, stiffness: 220 });
          const pos = [[60, 1010], [560, 1110], [70, 1520], [430, 1590]][i];
          return (
            <div key={c} style={{ position: "absolute", left: pos[0], top: pos[1], transform: `scale(${p}) rotate(${(i % 2 ? 2 : -2)}deg)` }}>
              <Chip size={32}><Check size={40} bg={C.coral} draw={lerp(f, W(37) + i * 4 + 3, W(37) + i * 4 + 12, 0, 1)} />{c}</Chip>
            </div>
          );
        })}
      </Shake>
    </Light>
  );
};

// ---------- Search verified homes across Vienna
const MapBg: React.FC<{ f: number }> = ({ f }) => (
  <svg width="1080" height="1920" style={{ position: "absolute", opacity: 0.7, transform: `translateY(${-f * 0.6}px) scale(1.15)` }}>
    {Array.from({ length: 34 }).map((_, i) => {
      const x1 = random(`m1${i}`) * 1300 - 100, y1 = random(`m2${i}`) * 2200;
      const a = random(`m3${i}`) * Math.PI;
      return <line key={i} x1={x1} y1={y1} x2={x1 + Math.cos(a) * 900} y2={y1 + Math.sin(a) * 900} stroke="#c9d3f5" strokeWidth={i % 5 ? 6 : 14} strokeLinecap="round" />;
    })}
    <path d="M-50 400 C 300 600, 500 300, 800 700 S 1000 1300, 1200 1500" stroke="#9fc0ff" strokeWidth="70" fill="none" opacity=".6" />
    {[[150, 1500, 140], [880, 420, 110], [300, 300, 90]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#bfe8cf" opacity=".7" />)}
  </svg>
);

const Pin: React.FC<{ x: number; y: number; at: number; f: number; color?: string }> = ({ x, y, at, f, color = C.coral }) => {
  const p = pop(f, at, { damping: 9, stiffness: 240 });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x - 40, top: y - 110 + (1 - p) * -120, opacity: Math.min(1, p * 2) }}>
      <svg width="80" height="108" viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0z" fill={color} /><circle cx="12" cy="11.5" r="4.6" fill="#fff" /></svg>
    </div>
  );
};

const Listing: React.FC<{ img: string; title: string; f: number; at: number; small?: boolean }> = ({ img, title, f, at, small }) => {
  const p = pop(f, at, { damping: 15 });
  return (
    <div style={{ borderRadius: 30, background: "#fff", overflow: "hidden", boxShadow: "0 12px 30px rgba(15,27,77,.12)", transform: `translateY(${(1 - p) * 300}px)`, opacity: p }}>
      <div style={{ position: "relative", height: small ? 230 : 300 }}>
        <Img src={staticFile(`img/${img}.webp`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 18, top: 18, display: "flex", alignItems: "center", gap: 8, background: "#fff", borderRadius: 999, padding: "8px 16px 8px 10px", fontFamily: UI, fontWeight: 600, fontSize: 22, color: C.blue }}>
          <Check size={28} bg={C.blue} />Verified
        </div>
      </div>
      <div style={{ padding: "18px 22px", fontFamily: UI, fontWeight: 600, fontSize: 28, color: C.ink }}>{title}</div>
    </div>
  );
};

export const Search: React.FC = () => {
  const f = useCurrentFrame();
  const typed = "Vienna".slice(0, Math.max(0, Math.floor((f - (W(39) + 2)) / 2)));
  const tap = W(40);
  const results = f >= tap + 4;
  const ph = pop(f, 500, { damping: 16 });
  const ry = lerp(f, 500, 588, -24, -8);
  const scroll = lerp(f, tap + 10, 588, 0, 260);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#eef2ff, #fff 70%)" }}>
      <MapBg f={f - 500} />
      <div style={{ position: "absolute", top: 190, width: "100%" }}>
        <Rise text="Search verified homes" at={[W(39), W(40), W(41)]} size={82} highlight={{ verified: C.blue }} />
        <Rise text="across Vienna." at={[W(42), W(43)]} size={82} highlight={{ Vienna: C.coral }} />
      </div>
      {[[110, 760, 546], [960, 700, 550], [150, 1250, 554], [985, 1180, 558], [120, 1600, 562], [960, 1560, 566]].map(([x, y, at], i) => (
        <Pin key={i} x={x} y={y} at={at} f={f} color={i % 2 ? C.blue : C.coral} />
      ))}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, perspective: 2400 }}>
        <div style={{ position: "absolute", left: 220, top: 500, transform: `translateY(${(1 - ph) * 1200 + Math.sin(f / 14) * 10}px) rotateY(${ry}deg) rotateX(6deg) scale(.98)`, transformStyle: "preserve-3d" }}>
          <Phone>
            <div style={{ padding: "96px 28px 0", transform: `translateY(${-scroll}px)` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}><Mark size={56} /><Wordmark size={38} /></div>
              <div style={{ marginTop: 28, display: "flex", alignItems: "center", borderRadius: 999, border: `3px solid ${typed ? C.blue : C.line}`, padding: "10px 10px 10px 30px", boxShadow: "0 10px 30px rgba(15,27,77,.1)" }}>
                <div style={{ flex: 1, fontFamily: UI, fontSize: 30, color: typed ? C.ink : "#9ca3af" }}>
                  {typed || "Where?"}{f >= W(39) && f < tap && (f >> 3) % 2 === 0 ? <span style={{ color: C.blue }}>|</span> : null}
                </div>
                <div style={{ fontFamily: UI, fontSize: 26, color: "#9ca3af", paddingRight: 18, borderLeft: `2px solid ${C.line}`, paddingLeft: 18 }}>When?</div>
                <div style={{ position: "relative", width: 76, height: 76, borderRadius: "50%", background: C.blue, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${f >= tap && f < tap + 5 ? 0.88 : 1})` }}>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
                </div>
              </div>
              {results && (
                <div style={{ marginTop: 26 }}>
                  <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, color: C.ink, marginBottom: 18, opacity: lerp(f, tap + 4, tap + 10, 0, 1) }}>Homes in Vienna</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                    <Listing img="stay-homes" title="Studio · Vienna" f={f} at={tap + 6} />
                    <Listing img="stay-student" title="Room · Vienna" f={f} at={tap + 11} />
                    <Listing img="stay-business" title="Apartment · Vienna" f={f} at={tap + 16} />
                  </div>
                </div>
              )}
            </div>
          </Phone>
          <Ripple x={20 + 600 - 28 - 48} y={20 + 96 + 56 + 28 + 48} at={tap} color={C.blue} size={200} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Ways to stay: three cards, whip-panned on the words
const STAYS = [
  { img: "stay-student", title: "Rooms & Student Living", desc: "Affordable, community-focused flatshares.", at: W(44) },
  { img: "stay-homes", title: "Studios & Apartments", desc: "Fully furnished homes for independent living.", at: W(46) },
  { img: "stay-business", title: "Business & Project Stays", desc: "Serviced accommodations with flexible terms.", at: W(48) },
];

export const Ways: React.FC = () => {
  const f = useCurrentFrame();
  const idx = f < STAYS[1].at - 3 ? 0 : f < STAYS[2].at - 3 ? 1 : 2;
  const s = STAYS[idx];
  const start = s.at - 3;
  const d = f - start;
  const enter = OUT(Math.min(1, Math.max(0, d / 9)));
  const next = STAYS[idx + 1];
  const leave = next ? interpolate(f, [next.at - 8, next.at - 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const x = (1 - enter) * 1100 - leave * leave * 1100;
  const blur = (1 - enter) * 40 + leave * 40;
  const flex = idx === 2 ? pop(f, W(51), { damping: 10, stiffness: 220 }) : 0;
  return (
    <AbsoluteFill style={{ background: C.soft }}>
      <Blobs opacity={0.14} />
      <svg width="0" height="0"><filter id="hblur"><feGaussianBlur stdDeviation={`${blur} 0`} /></filter></svg>
      <div style={{ position: "absolute", top: 190, width: "100%", textAlign: "center" }}>
        <Eyebrow size={34}>Ways to stay</Eyebrow>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 22 }}>
          {STAYS.map((_, i) => <div key={i} style={{ width: i === idx ? 70 : 22, height: 22, borderRadius: 11, background: i === idx ? C.coral : "#d6d9e4" }} />)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 80, top: 330, width: 920, borderRadius: 56, background: "#fff", overflow: "hidden", boxShadow: "0 40px 90px rgba(15,27,77,.18)", transform: `translateX(${x}px) rotate(${(1 - enter) * 4 - leave * 4}deg)`, filter: blur > 0.5 ? "url(#hblur)" : undefined }}>
        <div style={{ height: 700, overflow: "hidden" }}>
          <Img src={staticFile(`img/${s.img}.webp`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.18 - Math.min(d, 60) * 0.0025}) translateX(${(idx - 1) * -10 + d * 0.3}px)` }} />
        </div>
        <div style={{ padding: "44px 56px 56px" }}>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 64, color: C.ink, letterSpacing: "-0.02em" }}>{s.title}</div>
          <div style={{ fontFamily: UI, fontSize: 36, color: C.muted, marginTop: 14 }}>{s.desc}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 30, fontFamily: UI, fontWeight: 600, fontSize: 34, color: C.blue }}>
            Explore <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2.6" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </div>
        </div>
      </div>
      {idx === 2 && f >= W(51) && (
        <div style={{ position: "absolute", left: 560, top: 360, transform: `scale(${flex}) rotate(4deg)` }}>
          <Chip size={38} bg={C.coral} color="#fff">Flexible terms</Chip>
        </div>
      )}
      <Burst x={800} y={400} at={W(51)} n={14} dist={240} />
    </AbsoluteFill>
  );
};

// ---------- Verified listings get extra checks
export const Verified: React.FC = () => {
  const f = useCurrentFrame();
  const card = pop(f, 755, { damping: 14 });
  const scanY = lerp(f, W(54), W(57) + 10, -40, 560, (t) => t);
  const scanning = f >= W(54) && f < W(57) + 14;
  const checks = [
    { t: "Additional verification", at: W(55) },
    { t: "Greater trust", at: W(57) },
    { t: "Transparency", at: W(58) + 2 },
  ];
  const badge = pop(f, W(61), { damping: 9, stiffness: 240 });
  const shine = lerp(f, W(61) + 4, W(61) + 20, -60, 160);
  return (
    <AbsoluteFill style={{ background: C.soft }}>
      <Blobs opacity={0.12} />
      <div style={{ position: "absolute", top: 180, width: "100%" }}>
        <Rise text="Verified listings" at={[W(53), W(54)]} size={96} highlight={{ Verified: C.blue }} />
        <Rise text="get extra checks." at={[W(55), W(56), W(57)]} size={96} />
      </div>
      <Shake hits={[W(61)]} amp={16}>
        <div style={{ position: "absolute", left: 120, top: 470, width: 840, borderRadius: 50, background: "#fff", overflow: "hidden", boxShadow: "0 40px 90px rgba(15,27,77,.18)", transform: `translateY(${(1 - card) * 900}px)` }}>
          <div style={{ position: "relative", height: 540, overflow: "hidden" }}>
            <Img src={staticFile("img/stay-homes.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${lerp(f, 755, 895, 1.12, 1)})` }} />
            {scanning && (
              <>
                <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(122,162,255,.35) 2px, transparent 2px), linear-gradient(90deg, rgba(122,162,255,.35) 2px, transparent 2px)", backgroundSize: "60px 60px", opacity: 0.8, clipPath: `inset(0 0 ${100 - (scanY / 540) * 100}% 0)` }} />
                <div style={{ position: "absolute", left: 0, top: scanY - 160, width: "100%", height: 160, background: "linear-gradient(transparent, rgba(30,79,204,.35))" }} />
                <div style={{ position: "absolute", left: 0, top: scanY, width: "100%", height: 8, background: "#9db8ff", boxShadow: "0 0 30px 10px rgba(80,130,255,.9)" }} />
              </>
            )}
            {f >= W(61) && (
              <div style={{ position: "absolute", right: 30, top: 30, transform: `scale(${badge}) rotate(${(1 - badge) * 30}deg)`, overflow: "hidden", borderRadius: 999 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, background: C.blue, color: "#fff", padding: "18px 36px 18px 18px", fontFamily: UI, fontWeight: 700, fontSize: 46 }}>
                  <Check size={64} bg="#fff" color={C.blue} />Verified
                </div>
                <div style={{ position: "absolute", top: 0, left: `${shine}%`, width: 70, height: "100%", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent)", transform: "skewX(-20deg)" }} />
              </div>
            )}
          </div>
          <div style={{ padding: "36px 48px 44px", display: "flex", flexDirection: "column", gap: 22 }}>
            {checks.map((c) => {
              const p = pop(f, c.at, { damping: 13, stiffness: 220 });
              return (
                <div key={c.t} style={{ display: "flex", alignItems: "center", gap: 22, opacity: Math.min(1, p * 1.4), transform: `translateX(${(1 - p) * -60}px)` }}>
                  <Check size={56} bg={C.green} draw={lerp(f, c.at + 2, c.at + 10, 0, 1)} />
                  <span style={{ fontFamily: UI, fontWeight: 600, fontSize: 40, color: C.ink }}>{c.t}</span>
                </div>
              );
            })}
          </div>
        </div>
        <Ring x={800} y={545} at={W(61)} size={700} color={C.blue} width={16} />
        <Burst x={800} y={545} at={W(61)} n={20} dist={360} />
      </Shake>
      <div style={{ position: "absolute", top: 1430, width: "100%" }}>
        <Rise text="Trust what you see." at={[W(61), W(62), W(63), W(64)]} size={84} highlight={{ Trust: C.blue }} />
      </div>
    </AbsoluteFill>
  );
};
