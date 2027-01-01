// Hook (0-190) and pain (190-365): dark, red-flag world that collapses into the drop.
import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Burst, C, Cursor, Flash, Glitch, HEAD, lerp, pop, Ring, Rise, Shake, UI, W } from "../kit";

const NightBg: React.FC<{ tint?: string }> = ({ tint = "rgba(255,90,87,.10)" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 30%, #1a2350 0%, ${C.night} 70%)` }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.04) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.04) 2px, transparent 2px)", backgroundSize: "90px 90px", backgroundPosition: `0 ${f * 1.5}px` }} />
      <AbsoluteFill style={{ background: `radial-gradient(90% 60% at 50% 110%, ${tint}, transparent 70%)` }} />
    </AbsoluteFill>
  );
};

const Flag: React.FC<{ size?: number }> = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M5 22V3" stroke={C.red} strokeWidth="2.6" strokeLinecap="round" /><path d="M5 3h12l-2.5 4.5L17 12H5z" fill={C.red} /></svg>
);

// ---------- 1a: the transfer you should not send (0-96)
const Transfer: React.FC = () => {
  const f = useCurrentFrame();
  const card = pop(f, 16, { damping: 14 });
  const amount = Math.round(interpolate(f, [W(3), W(3) + 16], [0, 2000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const stop = W(8);
  const frozen = f >= stop;
  const cx = lerp(f, 38, 66, 1100, 640), cy = lerp(f, 38, 66, 1700, 1268);
  const press = f >= 66 && f < stop ? lerp(f, 66, 72, 0, 1) : 0;
  const stamp = pop(f, stop, { damping: 11, stiffness: 260 });
  const push = lerp(f, 0, 96, 1, 1.08);
  return (
    <AbsoluteFill>
      <NightBg />
      <Glitch at={[stop, stop + 9]}>
        <Shake hits={[W(0), stop]} amp={30}>
          <AbsoluteFill style={{ transform: `scale(${push})`, filter: frozen ? "grayscale(.7) contrast(1.15)" : undefined }}>
            <div style={{ position: "absolute", top: 210, width: "100%" }}>
              <Rise text="NEVER" at={W(0)} size={230} color={C.coral} weight={900} />
              <div style={{ marginTop: 10 }}><Rise text="WIRE A DEPOSIT" at={[W(1), W(2), W(4)]} size={92} color="#fff" weight={800} /></div>
            </div>
            <div style={{ position: "absolute", left: 110, top: 700, width: 860, borderRadius: 48, background: "#fff", padding: "48px 56px", transform: `translateY(${(1 - card) * 500}px) scale(${0.85 + 0.15 * card})`, opacity: card, boxShadow: "0 50px 100px rgba(0,0,0,.45)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div style={{ width: 74, height: 74, borderRadius: 22, background: "#eef2ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round"><path d="M3 10h18M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18M12 3l9 5H3z" /></svg>
                </div>
                <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 40, color: C.ink }}>Bank transfer</div>
              </div>
              <div style={{ marginTop: 34, fontFamily: UI, fontSize: 28, color: C.muted }}>To</div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 6 }}>
                <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 38, color: C.ink }}>"Landlord"</div>
                <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 26, color: C.red, background: "#fde8e8", borderRadius: 999, padding: "6px 18px" }}>never met</div>
              </div>
              <div style={{ marginTop: 26, fontFamily: HEAD, fontWeight: 900, fontSize: 168, color: C.ink, letterSpacing: "-0.03em", lineHeight: 1 }}>€{amount.toLocaleString("en-US")}</div>
              <div style={{ marginTop: 12, fontFamily: UI, fontSize: 30, color: C.muted }}>Deposit · flat in Vienna (unseen)</div>
              <div style={{ marginTop: 40, height: 120, borderRadius: 30, background: C.blue, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: UI, fontWeight: 600, fontSize: 44, color: "#fff", transform: `scale(${1 - press * 0.04})` }}>
                Send €2,000
              </div>
            </div>
            {!frozen && f > 36 && <Cursor x={cx} y={cy} press={press} scale={1.3} />}
          </AbsoluteFill>
        </Shake>
      </Glitch>
      {frozen && <AbsoluteFill style={{ background: `rgba(239,68,68,${0.22 + 0.08 * Math.sin(f / 2)})`, mixBlendMode: "multiply" }} />}
      {f >= stop && (
        <div style={{ position: "absolute", left: 160, top: 1010, width: 760, height: 300, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(-10deg) scale(${3 - 2 * stamp})`, opacity: Math.min(1, stamp * 1.5) }}>
          <div style={{ border: `16px solid ${C.red}`, borderRadius: 40, padding: "6px 60px", fontFamily: HEAD, fontWeight: 900, fontSize: 200, color: C.red, background: "rgba(255,255,255,.92)", letterSpacing: "0.04em" }}>STOP</div>
        </div>
      )}
      <div style={{ position: "absolute", top: 1560, width: "100%" }}>
        <Rise text="before you see this." at={[W(5), W(6), W(7), W(8)]} size={64} color="#fff" weight={700} />
      </div>
      <Flash at={stop} len={5} color={C.red} peak={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 1b: Moving to Vienna? (96-135) over a real (CC0) Vienna skyline photo
const Vienna: React.FC = () => {
  const f = useCurrentFrame();
  const local = f - 96;
  const pin = pop(f, W(11), { damping: 10, stiffness: 220 });
  const plane = lerp(f, 96, W(11) + 2, 0, 1);
  const px = interpolate(plane, [0, 1], [-120, 540]);
  const py = 980 - Math.sin(plane * Math.PI * 0.9) * 360 + plane * -40;
  return (
    <AbsoluteFill style={{ background: C.night, transform: `scale(${lerp(f, 96, 135, 1.1, 1)})` }}>
      <Img src={staticFile("img/problem/vienna.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.08 - local * 0.002})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(rgba(10,13,31,.9) 0%, rgba(10,13,31,.62) 36%, rgba(10,13,31,0) 58%, rgba(10,13,31,.55) 100%)" }} />
      <svg width="1080" height="1920" style={{ position: "absolute" }}>
        <path d={`M -120 980 Q 210 ${560} ${px} ${py}`} stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeDasharray="16 16" fill="none" />
      </svg>
      {f < W(11) + 2 && (
        <svg width="110" height="110" viewBox="0 0 24 24" style={{ position: "absolute", left: px - 55, top: py - 55, transform: "rotate(35deg)" }}>
          <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="#fff" />
        </svg>
      )}
      <div style={{ position: "absolute", left: 540 - 70, top: 930 - 190 * pin, width: 140, height: 190, opacity: pin > 0.01 ? 1 : 0 }}>
        <svg width="140" height="190" viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0z" fill={C.coral} /><circle cx="12" cy="11.5" r="4.6" fill="#fff" /></svg>
      </div>
      <Ring x={540} y={930} at={W(11) + 4} color="#fff" size={520} width={10} />
      <div style={{ position: "absolute", top: 300, width: "100%" }}>
        <Rise text="Moving to" at={[W(9), W(10)]} size={110} color="#fff" weight={800} />
        <Rise text="Vienna?" at={W(11)} size={190} color={C.coral} weight={900} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 1c: losing money (135-190)
const Losing: React.FC = () => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [W(15), W(17) + 12], [2000, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const red = lerp(f, W(15), W(17), 0, 1);
  const strike = lerp(f, W(17), W(17) + 8, 0, 1);
  return (
    <AbsoluteFill>
      <Img src={staticFile("img/problem/cash-fan.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.15 - (f - 135) * 0.002})`, filter: `saturate(${1 - red * 0.7})` }} />
      <AbsoluteFill style={{ background: `linear-gradient(rgba(10,13,31,.9) 0%, rgba(10,13,31,.55) 40%, rgba(10,13,31,.75) 100%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(90% 60% at 50% 110%, rgba(239,68,68,${0.15 + red * 0.3}), transparent 70%)` }} />
      <Shake hits={[W(16), W(17)]} amp={14}>
        <div style={{ position: "absolute", top: 250, width: "100%" }}>
          <Rise text="How do you stop" at={[W(12), W(13), W(14), W(15)]} size={96} color="#fff" weight={800} />
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <Rise text="losing money?" at={[W(16), W(17)]} size={130} color={C.coral} weight={900} />
          </div>
        </div>
        <div style={{ position: "absolute", top: 820, width: "100%", textAlign: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 280, letterSpacing: "-0.04em", color: `rgb(255,${255 - 165 * red},${255 - 168 * red})`, transform: `scale(${1 + 0.05 * Math.sin(f / 2) * red})` }}>
          €{v.toLocaleString("en-US")}
        </div>
        <div style={{ position: "absolute", left: 120, top: 980, width: 840 * strike, height: 22, borderRadius: 11, background: C.red, transform: "rotate(-6deg)", transformOrigin: "left center" }} />
        {Array.from({ length: 22 }).map((_, i) => {
          const born = W(15) + i * 1.3;
          const d = f - born;
          if (d < 0) return null;
          const x0 = 260 + random(`cx${i}`) * 560;
          const vx = (random(`vx${i}`) - 0.5) * 22;
          const y = 1000 + d * -14 + 1.6 * d * d;
          return (
            <div key={i} style={{ position: "absolute", left: x0 + vx * d, top: y, width: 96, height: 96, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #ffe48a, #f2b70f 60%, #b88300)", border: "5px solid #8a6200", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 50, color: "#7a5600", transform: `rotate(${d * 17 * (i % 2 ? 1 : -1)}deg) scaleX(${Math.cos(d / 3 + i)})` }}>
              €
            </div>
          );
        })}
      </Shake>
    </AbsoluteFill>
  );
};

// ---------- 2: pain cuts (190-326) + collapse (326-365)
const Headline: React.FC<{ text: string; at: number[]; red?: string[] }> = ({ text, at, red = [] }) => (
  <div style={{ position: "absolute", top: 240, width: "100%", padding: "0 70px" }}>
    <Rise text={text} at={at} size={112} color="#fff" weight={900} highlight={Object.fromEntries(red.map((r) => [r, C.coral]))} />
  </div>
);

const Sketchy: React.FC<{ f: number }> = ({ f }) => {
  const card = pop(f, 192, { damping: 12 });
  const flags = ["No viewing possible", "Pay before you see it", "Photos from the internet"];
  return (
    <>
      <Headline text="Sketchy listings." at={[W(18), W(19)]} red={["Sketchy"]} />
      <div style={{ position: "absolute", left: 120, top: 560, width: 840, borderRadius: 44, background: "#fff", overflow: "hidden", transform: `rotate(${(1 - card) * -12 + 2}deg) scale(${0.7 + 0.3 * card})`, opacity: card, boxShadow: "0 50px 100px rgba(0,0,0,.5)" }}>
        <div style={{ width: 840, height: 470, overflow: "hidden", position: "relative" }}>
          <Img src={staticFile("img/problem/room.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.35) contrast(1.15) brightness(.95)" }} />
          <div style={{ position: "absolute", top: 24, left: 24, background: "#ffde00", color: "#111", fontFamily: HEAD, fontWeight: 900, fontSize: 40, padding: "6px 20px", borderRadius: 12, transform: "rotate(-4deg)" }}>TOO GOOD!!!</div>
        </div>
        <div style={{ padding: "30px 40px 40px" }}>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 42, color: C.ink }}>Huge flat, city centre</div>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 64, color: C.ink, marginTop: 6 }}>€390<span style={{ fontSize: 34, color: C.muted, fontWeight: 600 }}> /month</span></div>
        </div>
      </div>
      {flags.map((t, i) => {
        const p = pop(f, 200 + i * 7, { damping: 10, stiffness: 240 });
        return (
          <div key={t} style={{ position: "absolute", left: i % 2 ? 230 : 140, top: 1260 + i * 120, transform: `scale(${p}) rotate(${(i - 1) * 2.5}deg)`, transformOrigin: "left center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, background: "#fff", borderRadius: 999, padding: "18px 34px", boxShadow: "0 16px 40px rgba(0,0,0,.4)", border: `4px solid ${C.red}` }}>
              <Flag /><span style={{ fontFamily: UI, fontWeight: 600, fontSize: 36, color: C.ink }}>{t}</span>
            </div>
          </div>
        );
      })}
    </>
  );
};

const Strangers: React.FC<{ f: number }> = ({ f }) => {
  const box = pop(f, 230, { damping: 13 });
  const msgs = [
    { t: "Hi! So many people want this flat 😅", at: 234 },
    { t: "Send the €2,000 deposit today.", at: W(21) },
    { t: "Wire only. Keys come by post.", at: W(23) },
  ];
  return (
    <>
      <Img src={staticFile("img/problem/cash-hand.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.12 - (f - 229) * 0.002})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(rgba(10,13,31,.88) 0%, rgba(10,13,31,.5) 45%, rgba(10,13,31,.8) 100%)" }} />
      <Headline text="Strangers asking for money." at={[W(20), W(21), W(22), W(23)]} red={["money"]} />
      <div style={{ position: "absolute", left: 100, top: 640, width: 880, height: 900, borderRadius: 50, background: "#111633", border: "3px solid #2b3366", transform: `translateY(${(1 - box) * 300}px)`, opacity: box, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "34px 40px", borderBottom: "2px solid #2b3366" }}>
          <div style={{ width: 84, height: 84, borderRadius: "50%", background: "#3a4170", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 46, color: "#aab" }}>?</div>
          <div>
            <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 38, color: "#fff" }}>Unknown number</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: UI, fontSize: 28, color: C.red, marginTop: 4 }}><Flag size={26} /> Not verified</div>
          </div>
        </div>
        <div style={{ padding: "40px 40px", display: "flex", flexDirection: "column", gap: 28 }}>
          {msgs.map((m) => {
            const p = pop(f, m.at, { damping: 12, stiffness: 230 });
            if (f < m.at - 6) return null;
            const typing = f < m.at;
            return (
              <div key={m.t} style={{ alignSelf: "flex-start", maxWidth: 700, background: "#262d57", color: "#fff", borderRadius: "34px 34px 34px 10px", padding: "26px 34px", fontFamily: UI, fontSize: 38, transform: `scale(${typing ? 1 : 0.6 + 0.4 * p})`, transformOrigin: "left bottom" }}>
                {typing ? <span style={{ letterSpacing: 8 }}>{"•••".slice(0, 1 + ((f >> 1) % 3))}</span> : m.t}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

const GERMAN = "§ 1 Mietgegenstand. Der Vermieter vermietet dem Mieter die nachstehend bezeichnete Wohnung zur ausschließlichen Nutzung zu Wohnzwecken. § 2 Mietdauer und Kündigung. Das Mietverhältnis beginnt am vereinbarten Tag und wird auf bestimmte Zeit abgeschlossen; eine vorzeitige Auflösung ist nur unter Einhaltung der gesetzlichen Fristen zulässig. § 3 Mietzins und Betriebskosten. Der monatliche Hauptmietzins zuzüglich der anteiligen Betriebskosten und öffentlichen Abgaben ist im Vorhinein bis zum Fünften eines jeden Monats zu entrichten. § 4 Kaution. Der Mieter leistet eine Kaution in Höhe von drei Bruttomonatsmieten, welche bei Beendigung des Mietverhältnisses nach Abzug allfälliger Forderungen zurückzuzahlen ist. § 5 Erhaltungspflichten. ";

const Contracts: React.FC<{ f: number }> = ({ f }) => {
  const doc = pop(f, 280, { damping: 14 });
  const scramble = lerp(f, W(26), W(28) + 6, 0, 0.55);
  const text = GERMAN.repeat(2).split("").map((ch, i) => (ch !== " " && random(`c${i}-${f >> 1}`) < scramble ? "#%&@?$§xzq"[Math.floor(random(`k${i}-${f}`) * 10)] : ch)).join("");
  return (
    <>
      <Headline text="Contracts you can't even read." at={[W(24), W(25), W(26), W(27), W(28)]} red={["can't"]} />
      <div style={{ position: "absolute", left: 130, top: 650, width: 820, height: 1000, borderRadius: 24, background: "#fbfaf6", overflow: "hidden", transform: `rotate(${-4 + (1 - doc) * 10}deg) translateY(${(1 - doc) * 400}px)`, boxShadow: "0 50px 100px rgba(0,0,0,.5)" }}>
        <div style={{ padding: "50px 56px", transform: `translateY(${-lerp(f, 285, 326, 0, 520)}px)` }}>
          <div style={{ fontFamily: "Times New Roman, serif", fontWeight: 700, fontSize: 64, color: "#222", textAlign: "center" }}>MIETVERTRAG</div>
          <div style={{ fontFamily: "Times New Roman, serif", fontSize: 25, color: "#333", textAlign: "center", marginBottom: 26 }}>gemäß den Bestimmungen des Mietrechtsgesetzes</div>
          <div style={{ fontFamily: "Times New Roman, serif", fontSize: 27, lineHeight: 1.45, color: "#333", textAlign: "justify", filter: `blur(${scramble * 2.4}px)` }}>{text}</div>
        </div>
      </div>
    </>
  );
};

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 96) return <Transfer />;
  if (f < 135) return <Glitch at={[96]} len={4}><Vienna /></Glitch>;
  return <Glitch at={[135]} len={4}><Losing /></Glitch>;
};

export const Pain: React.FC = () => {
  const f = useCurrentFrame();
  // TV-off collapse: squash vertically, then horizontally, into a dot
  const sy = interpolate(f, [326, 333], [1, 0.006], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sx = interpolate(f, [332, 340], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cut = f < 229 ? 0 : f < 279 ? 1 : 2;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {f < 341 && (
        <AbsoluteFill style={{ transform: `scale(${sx}, ${sy})`, filter: f >= 326 ? `brightness(${1 + (f - 326) * 0.4})` : undefined }}>
          <NightBg />
          <Glitch at={[190, 229, 279, 320]} len={4}>
            <Shake hits={[193, 232, 282, W(28)]} amp={18}>
              {cut === 0 && <Sketchy f={f} />}
              {cut === 1 && <Strangers f={f} />}
              {cut === 2 && <Contracts f={f} />}
            </Shake>
          </Glitch>
          <AbsoluteFill style={{ boxShadow: `inset 0 0 ${220 + 60 * Math.sin(f / 4)}px rgba(239,68,68,.55)` }} />
        </AbsoluteFill>
      )}
      {f >= 333 && <Suction f={f} />}
    </AbsoluteFill>
  );
};

// dark beat before the drop: sparks pulled into a growing core
const Suction: React.FC<{ f: number }> = ({ f }) => {
  const g = lerp(f, 333, 365, 0, 1);
  return (
    <AbsoluteFill>
      {Array.from({ length: 40 }).map((_, i) => {
        const a = random(`sa${i}`) * Math.PI * 2;
        const life = ((f - 333 + random(`sl${i}`) * 20) % 20) / 20;
        const r = (1 - life) * (500 + random(`sr${i}`) * 400);
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * r, top: 960 + Math.sin(a) * r, width: 30 * (1 - life) + 4, height: 4, borderRadius: 2, background: i % 2 ? "#7aa2ff" : C.coral, transform: `rotate(${(a * 180) / Math.PI}deg)`, opacity: life }} />;
      })}
      <div style={{ position: "absolute", left: 540 - 20 - 60 * g, top: 960 - 20 - 60 * g, width: 40 + 120 * g, height: 40 + 120 * g, borderRadius: "50%", background: "#fff", boxShadow: `0 0 ${80 + 200 * g}px ${20 + 60 * g}px rgba(122,162,255,.8)` }} />
      <Burst x={540} y={960} at={364} n={0} />
    </AbsoluteFill>
  );
};
