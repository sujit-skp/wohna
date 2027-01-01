// Chat + booking (895-1069), protected payment (1069-1167), sign (1167-1342),
// Search. Book. Sign. (1342-1435), end card (1435-end). Global frames.
import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Blobs, Burst, C, Check, Chip, Cursor, Eyebrow, Flash, HEAD, lerp, Mark, OUT, Phone, pop, Ring, Ripple, Rise, Shake, UI, W, Wordmark } from "../kit";

const Shield: React.FC<{ size?: number; color?: string }> = ({ size = 40, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round"><path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5z" /><path d="m8.5 12 2.5 2.5 4.5-5" strokeLinecap="round" /></svg>
);

// ---------- Found the one? Chat + secure your booking
export const Chat: React.FC = () => {
  const f = useCurrentFrame();
  const ph = pop(f, 893, { damping: 15 });
  const toChat = lerp(f, W(68) - 6, W(68) + 4, 0, 1);
  const heart = pop(f, W(67), { damping: 8, stiffness: 260 });
  const btn = pop(f, W(73) - 2, { damping: 14 });
  const tap = W(75);
  const sent = f >= tap + 7;
  const shield = pop(f, W(79), { damping: 10, stiffness: 220 });
  const head = f < W(68) - 2 ? 0 : f < W(73) - 2 ? 1 : 2;
  const msgs = [
    { me: true, t: "Hi! Is the studio still available?", at: W(68) + 3 },
    { me: false, t: "Yes! Send a booking request 🙂", at: W(72) },
  ];
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Blobs opacity={0.15} />
      <div style={{ position: "absolute", top: 170, width: "100%", padding: "0 60px" }}>
        {head === 0 && <Rise text="Found the one?" at={[W(65), W(66), W(67)]} size={100} highlight={{ one: C.coral }} />}
        {head === 1 && <Rise text="Chat with the provider directly." at={[W(68), W(69), W(70), W(71), W(72)]} size={84} highlight={{ Chat: C.blue }} />}
        {head === 2 && <Rise text="Secure your booking." at={[W(74), W(75), W(76)]} size={96} highlight={{ Secure: C.blue }} />}
      </div>
      <div style={{ position: "absolute", left: 220, top: 450, transform: `translateY(${(1 - ph) * 1300}px) scale(.9) rotate(${Math.sin(f / 20) * 0.8}deg)`, transformOrigin: "50% 0" }}>
        <Phone>
          {/* listing detail */}
          <AbsoluteFill style={{ transform: `translateX(${-toChat * 600}px)` }}>
            <div style={{ position: "relative", height: 560 }}>
              <Img src={staticFile("img/stay-homes.webp")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", right: 28, top: 96, width: 96, height: 96, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${f >= W(67) ? 0.8 + 0.2 * heart : 1})` }}>
                <svg width="52" height="52" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.4 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.6 0 6 3.5 4.5 7.2C19.5 16.4 12 21 12 21z" fill={f >= W(67) ? C.coral : "none"} stroke={C.coral} strokeWidth="2" /></svg>
              </div>
            </div>
            <div style={{ padding: "30px 34px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: UI, fontWeight: 600, fontSize: 26, color: C.blue, background: "#eef2ff", borderRadius: 999, padding: "8px 18px 8px 10px" }}><Check size={32} bg={C.blue} />Verified</div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 52, color: C.ink, marginTop: 18 }}>Studio · Vienna</div>
              <div style={{ fontFamily: UI, fontSize: 28, color: C.muted, marginTop: 8 }}>Fully furnished</div>
              {[0, 1, 2].map((i) => <div key={i} style={{ height: 18, width: `${90 - i * 18}%`, borderRadius: 9, background: "#eceef4", marginTop: 26 }} />)}
            </div>
          </AbsoluteFill>
          {/* chat */}
          <AbsoluteFill style={{ transform: `translateX(${(1 - toChat) * 600}px)`, background: "#f7f8fb" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "92px 30px 24px", background: "#fff", borderBottom: `2px solid ${C.line}` }}>
              <div style={{ width: 76, height: 76, borderRadius: "50%", background: C.navy, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 34 }}>P</div>
              <div>
                <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 32, color: C.ink }}>Provider</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: UI, fontSize: 24, color: C.blue }}><Check size={26} bg={C.blue} />Verified</div>
              </div>
            </div>
            <div style={{ padding: "34px 26px", display: "flex", flexDirection: "column", gap: 22 }}>
              {msgs.map((m) => {
                if (f < m.at - (m.me ? 0 : 10)) return null;
                const typing = f < m.at;
                const p = pop(f, m.at, { damping: 12, stiffness: 240 });
                return (
                  <div key={m.t} style={{ alignSelf: m.me ? "flex-end" : "flex-start", maxWidth: 440, background: m.me ? C.blue : "#fff", color: m.me ? "#fff" : C.ink, borderRadius: m.me ? "30px 30px 8px 30px" : "30px 30px 30px 8px", padding: "22px 28px", fontFamily: UI, fontSize: 30, boxShadow: "0 6px 18px rgba(15,27,77,.08)", transform: `scale(${typing ? 1 : 0.6 + 0.4 * p})`, transformOrigin: m.me ? "right bottom" : "left bottom" }}>
                    {typing ? <span style={{ letterSpacing: 6, color: C.muted }}>{"•••".slice(0, 1 + ((f >> 1) % 3))}</span> : m.t}
                  </div>
                );
              })}
            </div>
            <div style={{ position: "absolute", left: 26, right: 26, bottom: 60, transform: `translateY(${(1 - btn) * 300}px)` }}>
              <div style={{ height: 116, borderRadius: 30, background: sent ? C.green : C.blue, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, fontFamily: UI, fontWeight: 600, fontSize: 36, color: "#fff", transform: `scale(${f >= tap && f < tap + 6 ? 0.95 : 1})` }}>
                {sent ? <><Check size={50} bg="#fff" color={C.green} draw={lerp(f, tap + 7, tap + 15, 0, 1)} />Booking request sent</> : "Secure your booking"}
              </div>
            </div>
          </AbsoluteFill>
        </Phone>
        <Ripple x={320} y={1300 - 60 - 58} at={tap} color={C.blue} size={420} />
        {f >= W(73) + 2 && f < tap + 14 && <Cursor x={lerp(f, W(73) + 2, tap, 700, 360)} y={lerp(f, W(73) + 2, tap, 1500, 1190)} press={f >= tap ? 1 : 0} scale={1.4} />}
      </div>
      <Burst x={980} y={560} at={W(67)} n={12} dist={200} colors={[C.coral, "#ffb3b1"]} />
      {f >= W(79) && (
        <div style={{ position: "absolute", left: 600, top: 1090, transform: `scale(${shield}) rotate(-4deg)` }}>
          <Chip size={36} bg={C.navy} color="#fff"><Shield size={44} />Protected process</Chip>
        </div>
      )}
      <Burst x={800} y={1130} at={W(79)} n={14} dist={260} />
    </AbsoluteFill>
  );
};

// ---------- Your payment is only released after a successful move-in
export const Payment: React.FC = () => {
  const f = useCurrentFrame();
  const drop = lerp(f, W(82) - 4, W(82) + 6, 0, 1, (t) => t * t);
  const held = f >= W(82) + 6;
  const fill = lerp(f, W(85), W(88) + 14, 0, 1, (t) => t);
  const movedIn = f >= W(89);
  const open = lerp(f, W(89) + 4, W(89) + 10, 0, 1);
  const travel = lerp(f, W(89) + 8, W(89) + 22, 0, 1);
  const released = f >= W(89) + 22;
  const nodes = [
    { x: 190, label: "You pay", on: held, color: C.blue },
    { x: 540, label: "Move-in", on: movedIn, color: C.green },
    { x: 890, label: "Released", on: released, color: C.green },
  ];
  const coinX = interpolate(travel, [0, 1], [190, 890]);
  const coinY = held ? 1060 - Math.sin(travel * Math.PI) * 140 : interpolate(drop, [0, 1], [700, 1060]);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(110% 70% at 50% 40%, #1d2c7a, ${C.navy} 70%)` }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.08) 2px, transparent 2px)", backgroundSize: "44px 44px" }} />
      <div style={{ position: "absolute", top: 180, width: "100%", textAlign: "center" }}>
        <Eyebrow size={34}>Protected payments</Eyebrow>
        <div style={{ marginTop: 26 }}>
          <Rise text="Your payment is only" at={[W(81), W(82), W(83), W(84)]} size={80} color="#fff" />
          <Rise text="released after a" at={[W(85), W(86), W(87)]} size={80} color="#fff" highlight={{ released: "#9db8ff" }} />
          <Rise text="successful move-in." at={[W(88), W(89)]} size={80} color="#fff" highlight={{ "move-in": "#6ee7b7" }} />
        </div>
      </div>
      <Shake hits={[W(82) + 6, W(89)]} amp={14}>
        <AbsoluteFill style={{ transform: "translateY(130px)" }}>
        {/* padlock */}
        <div style={{ position: "absolute", left: 540 - 130, top: 560, width: 260, height: 300, transform: `scale(${pop(f, 1070, { damping: 12 })})` }}>
          <svg width="260" height="300" viewBox="0 0 26 30">
            <path d={`M7 ${13 - open * 4} V8 a6 6 0 0 1 12 0 v${5 - open * 0}`} stroke={movedIn ? "#6ee7b7" : "#9db8ff"} strokeWidth="2.6" fill="none" strokeLinecap="round" transform={`translate(${open * 5} ${-open * 3})`} />
            <rect x="3" y="13" width="20" height="16" rx="4" fill={movedIn ? C.green : C.blue} />
            <circle cx="13" cy="20" r="2.2" fill="#fff" /><rect x="12.2" y="20" width="1.6" height="4.5" rx=".8" fill="#fff" />
          </svg>
          {held && !movedIn && <div style={{ position: "absolute", left: -40, top: 120, width: 340, height: 220, borderRadius: "50%", boxShadow: `0 0 ${60 + 20 * Math.sin(f / 3)}px 10px rgba(80,130,255,.45)`, zIndex: -1 }} />}
        </div>
        <Ring x={540} y={740} at={W(89)} size={800} color="#6ee7b7" width={16} />
        {/* track */}
        <div style={{ position: "absolute", left: 190, top: 1056, width: 700, height: 10, borderRadius: 5, background: "rgba(255,255,255,.18)" }} />
        <div style={{ position: "absolute", left: 190, top: 1056, width: 350 * fill + (released ? 350 : 350 * travel), height: 10, borderRadius: 5, background: "linear-gradient(90deg, #7aa2ff, #6ee7b7)" }} />
        {nodes.map((n, i) => {
          const p = pop(f, 1072 + i * 4, { damping: 12 });
          return (
            <div key={n.label} style={{ position: "absolute", left: n.x - 80, top: 980, width: 160, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${p})` }}>
              <div style={{ width: 160, height: 160, borderRadius: "50%", background: n.on ? n.color : "#2a3672", border: "6px solid rgba(255,255,255,.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {i === 0 && <svg width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="2.5" y="6" width="19" height="13" rx="2.5" /><path d="M2.5 10h19" /></svg>}
                {i === 1 && <svg width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round"><path d="M3 11 12 3l9 8v10H3z" /><path d="M9.5 21v-6h5v6" /></svg>}
                {i === 2 && (n.on ? <Check size={96} bg="transparent" draw={lerp(f, W(89) + 22, W(89) + 30, 0, 1)} /> : <svg width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>)}
              </div>
              <div style={{ marginTop: 22, fontFamily: UI, fontWeight: 600, fontSize: 36, color: n.on ? "#fff" : "rgba(255,255,255,.6)", whiteSpace: "nowrap" }}>{n.label}</div>
            </div>
          );
        })}
        {f >= W(82) - 4 && !released && (
          <div style={{ position: "absolute", left: coinX - 56, top: coinY - 56 - 140, width: 112, height: 112, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #ffe48a, #f2b70f 60%, #b88300)", border: "6px solid #8a6200", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 60, color: "#7a5600", boxShadow: "0 0 40px rgba(255,201,77,.6)" }}>€</div>
        )}
        <Burst x={890} y={1060} at={W(89) + 22} n={22} dist={300} colors={["#6ee7b7", "#ffc94d", "#fff"]} />
        {held && !movedIn && (
          <div style={{ position: "absolute", left: 90, top: 1290, transform: `scale(${pop(f, W(82) + 8)})` }}>
            <Chip size={34} bg="rgba(255,255,255,.12)" color="#fff" style={{ boxShadow: "none", border: "2px solid rgba(255,255,255,.25)" }}><Shield size={40} />Held until you move in</Chip>
          </div>
        )}
        </AbsoluteFill>
      </Shake>
    </AbsoluteFill>
  );
};

// ---------- Review and sign your rental agreement online. No printer. No paperwork.
const SIG = "M40 120 C 60 40, 90 40, 95 100 S 120 150, 140 90 S 170 30, 185 95 C 195 140, 215 140, 230 95 S 260 60, 275 100 C 290 135, 320 120, 340 85 S 380 70, 420 105 C 450 125, 480 95, 520 80";

export const Sign: React.FC = () => {
  const f = useCurrentFrame();
  const doc = pop(f, 1168, { damping: 15 });
  const review = lerp(f, W(91), W(93), 0, 1, (t) => t);
  const sig = lerp(f, W(93) + 2, W(97), 0, 1, (t) => t);
  const signed = pop(f, W(97), { damping: 9, stiffness: 260 });
  const shrink = lerp(f, W(98) - 8, W(98) + 4, 0, 1);
  const tiles = [
    { label: "No printer", at: W(98), strike: W(99), icon: "M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z" },
    { label: "No paperwork", at: W(100), strike: W(101), icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8" },
  ];
  // the pen follows the end of the signature
  const penX = 190 + (40 + sig * 480) * 1.035, penY = 1225 + Math.sin(sig * 18) * 30;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#eef2ff, #fff)" }}>
      <Blobs opacity={0.12} />
      <div style={{ position: "absolute", top: 180, width: "100%" }}>
        <Rise text="Review and sign" at={[W(91), W(92), W(93)]} size={100} highlight={{ sign: C.coral }} />
        <Rise text="online." at={W(97)} size={100} />
      </div>
      <Shake hits={[W(97), W(99), W(101)]} amp={14}>
        <div style={{ position: "absolute", left: 130, top: 470, width: 820, height: 1000, borderRadius: 40, background: "#fff", boxShadow: "0 40px 90px rgba(15,27,77,.18)", padding: "56px 60px", transform: `translateY(${(1 - doc) * 1100 + shrink * 10}px) scale(${1 - shrink * 0.42})`, transformOrigin: "50% 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 52, color: C.ink }}>Rental agreement</div>
            <Mark size={70} />
          </div>
          <div style={{ display: "flex", gap: 40, marginTop: 26 }}>
            {[["Property", "Studio · Vienna"], ["Signing", "Online"]].map(([k, v]) => (
              <div key={k}><div style={{ fontFamily: UI, fontSize: 24, color: C.muted }}>{k}</div><div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, color: C.ink }}>{v}</div></div>
            ))}
          </div>
          <div style={{ position: "relative", marginTop: 34 }}>
            {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ height: 18, width: `${100 - (i % 3) * 12 - (i === 8 ? 40 : 0)}%`, borderRadius: 9, background: "#eceef4", marginBottom: 22 }} />)}
            <div style={{ position: "absolute", left: -20, right: -20, top: review * 340 - 10, height: 60, borderRadius: 14, background: "rgba(30,79,204,.12)", border: `3px solid ${C.blue}`, opacity: f >= W(91) && f < W(93) + 4 ? 1 : 0 }} />
          </div>
          <div style={{ marginTop: 18, fontFamily: UI, fontSize: 26, color: C.muted }}>Signature</div>
          <div style={{ position: "relative", height: 200, borderBottom: `3px dashed ${C.line}` }}>
            <svg width="580" height="200" viewBox="0 0 560 200" style={{ position: "absolute", left: 0, top: 0 }}>
              <path d={SIG} fill="none" stroke={C.blue} strokeWidth="7" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sig} />
            </svg>
          </div>
          {f >= W(97) && (
            <div style={{ position: "absolute", right: 50, top: 860, transform: `rotate(-12deg) scale(${2.4 - 1.4 * signed})`, opacity: Math.min(1, signed * 1.5) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, border: `8px solid ${C.green}`, borderRadius: 24, padding: "10px 30px", fontFamily: HEAD, fontWeight: 900, fontSize: 64, color: C.green, background: "rgba(255,255,255,.9)" }}>
                <Check size={60} bg={C.green} />SIGNED
              </div>
            </div>
          )}
        </div>
        {f >= W(93) && f < W(97) + 4 && (
          <svg width="90" height="90" viewBox="0 0 24 24" style={{ position: "absolute", left: penX, top: penY - 80 }}>
            <path d="M3 21l3.8-1 11-11a2.1 2.1 0 0 0-3-3l-11 11z" fill={C.navy} /><path d="M14.5 6.5l3 3" stroke="#fff" strokeWidth="1.2" />
          </svg>
        )}
        <Burst x={760} y={1150} at={W(97)} n={26} dist={420} />
        {tiles.map((t, i) => {
          const p = pop(f, t.at - 2, { damping: 12, stiffness: 220 });
          const s = lerp(f, t.strike, t.strike + 7, 0, 1);
          if (f < t.at - 2) return null;
          return (
            <div key={t.label} style={{ position: "absolute", left: 110 + i * 450, top: 1140, width: 410, height: 380, borderRadius: 44, background: "#fff", boxShadow: "0 30px 70px rgba(15,27,77,.16)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${p}) rotate(${i ? 3 : -3}deg)` }}>
              <div style={{ position: "relative" }}>
                <svg width="170" height="170" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 1 - s * 0.5 }}><path d={t.icon} /></svg>
                <svg width="210" height="210" viewBox="0 0 24 24" style={{ position: "absolute", left: -20, top: -20 }}>
                  <path d="M3 3 21 21" stroke={C.coral} strokeWidth="2.6" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - s} />
                </svg>
              </div>
              <div style={{ marginTop: 18, fontFamily: HEAD, fontWeight: 800, fontSize: 46, color: C.ink }}>{t.label}</div>
            </div>
          );
        })}
      </Shake>
    </AbsoluteFill>
  );
};

// ---------- Search. Book. Sign. — three bands slam in on the words
const STEPS = [
  { n: "01", w: "Search.", img: "how-find", at: W(102), pos: "50% 30%" },
  { n: "02", w: "Book.", img: "how-book", at: W(103), pos: "50% 35%" },
  { n: "03", w: "Sign.", img: "how-sign", at: W(104), pos: "50% 40%" },
];

export const Steps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Shake hits={STEPS.map((s) => s.at)} amp={22}>
        {STEPS.map((s, i) => {
          if (f < s.at - 2) return null;
          const p = OUT(Math.min(1, (f - (s.at - 2)) / 7));
          const from = i % 2 ? 1 : -1;
          return (
            <div key={s.n} style={{ position: "absolute", left: 40, top: 230 + i * 470, width: 1000, height: 440, borderRadius: 44, overflow: "hidden", transform: `translateX(${(1 - p) * from * 1200}px) skewX(${(1 - p) * from * -10}deg)` }}>
              <Img src={staticFile(`img/${s.img}.webp`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: s.pos, transform: `scale(${1.25 - (f - s.at) * 0.003})` }} />
              <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(15,27,77,.85) 0%, rgba(15,27,77,.35) 60%, transparent)" }} />
              <div style={{ position: "absolute", left: 56, top: 70 }}>
                <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 120, color: C.coral, lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 150, color: "#fff", lineHeight: 1.05, letterSpacing: "-0.03em" }}>{s.w}</div>
              </div>
            </div>
          );
        })}
      </Shake>
      {STEPS.map((s) => <Flash key={s.n} at={s.at} len={5} peak={0.55} />)}
    </AbsoluteFill>
  );
};

// ---------- Wohna. Just move. + wohna.eu
export const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const m = pop(f, W(105) - 1, { damping: 10, stiffness: 160 });
  const word = lerp(f, W(105) + 4, W(105) + 16, 0, 1);
  const under = lerp(f, W(107) + 4, W(107) + 16, 0, 1);
  const url = pop(f, W(107) + 14, { damping: 12 });
  const sweep = ((f - (W(107) + 24)) % 45) / 45;
  const push = lerp(f, W(105), 1611, 1, 1.06, (t) => t);
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Blobs opacity={0.2} />
      <Ring x={540} y={700} at={W(105)} size={1400} color={C.blue} width={24} len={24} />
      <Burst x={540} y={700} at={W(105)} n={28} dist={560} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: "absolute", top: 460, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ transform: `scale(${m}) rotate(${(1 - m) * 30}deg)` }}><Mark size={300} /></div>
          <div style={{ marginTop: 16 }}><Wordmark size={140} reveal={word} /></div>
        </div>
        <div style={{ position: "absolute", top: 1090, width: "100%", display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative" }}>
            <Rise text="Just move." at={[W(106), W(107)]} size={130} color={C.coral} weight={900} />
            <svg width="560" height="40" viewBox="0 0 560 40" style={{ position: "absolute", left: 60, bottom: -30 }}>
              <path d="M8 26 C 150 6, 380 6, 552 22" stroke={C.coral} strokeWidth="9" fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - under} />
            </svg>
          </div>
        </div>
        <div style={{ position: "absolute", top: 1330, width: "100%", display: "flex", justifyContent: "center", transform: `scale(${url})` }}>
          <div style={{ position: "relative", overflow: "hidden", borderRadius: 999, background: C.blue, color: "#fff", fontFamily: UI, fontWeight: 600, fontSize: 58, padding: "26px 70px", boxShadow: "0 24px 60px rgba(30,79,204,.4)", display: "flex", alignItems: "center", gap: 20 }}>
            wohna.eu
            <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            {f > W(107) + 24 && <div style={{ position: "absolute", top: 0, left: `${-30 + sweep * 160}%`, width: 90, height: "100%", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent)", transform: "skewX(-20deg)" }} />}
          </div>
        </div>
      </AbsoluteFill>
      <Flash at={W(105)} len={7} peak={0.8} />
    </AbsoluteFill>
  );
};
