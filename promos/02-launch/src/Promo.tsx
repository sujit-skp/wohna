import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ColorFilters, Flash, Grain, W } from "./kit";
import { Hook, Pain } from "./scenes/Open";
import { Reveal, Search, Verified, Ways } from "./scenes/Middle";
import { Chat, EndCard, Payment, Sign, Steps } from "./scenes/End";

type T = "none" | "up" | "left" | "zoom";
const ENTER = 8;
const EXIT = 6;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// mounts a scene for [a, b) and whips it in/out with a directional motion blur
const Layer: React.FC<{ id: string; a: number; b: number; enter?: T; exit?: T; children: React.ReactNode }> = ({ id, a, b, enter = "none", exit = "none", children }) => {
  const f = useCurrentFrame();
  if (f < a || f >= b) return null;
  let x = 0, y = 0, s = 1, bx = 0, by = 0;
  const pin = interpolate(f, [a, a + ENTER], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const pout = interpolate(f, [b - EXIT, b - 1], [0, 1], { ...clamp, easing: Easing.bezier(0.7, 0, 0.84, 0) });
  if (enter === "up") { y += (1 - pin) * 1500; by += (1 - pin) * 60; }
  if (enter === "left") { x += (1 - pin) * 1200; bx += (1 - pin) * 60; }
  if (enter === "zoom") { s *= 1 + (1 - pin) * 0.45; bx += (1 - pin) * 18; by += (1 - pin) * 18; }
  if (exit === "up") { y -= pout * 1500; by += pout * 60; }
  if (exit === "left") { x -= pout * 1200; bx += pout * 60; }
  if (exit === "zoom") { s *= 1 + pout * 0.8; bx += pout * 18; by += pout * 18; }
  const blur = bx + by > 0.5;
  return (
    <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${s})`, filter: blur ? `url(#mb-${id})` : undefined, overflow: "hidden" }}>
      {blur && (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id={`mb-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={`${bx} ${by}`} /></filter>
        </svg>
      )}
      {children}
    </AbsoluteFill>
  );
};

export const CUTS = { pain: 190, reveal: W(29), search: 502, ways: 588, verified: 754, chat: 895, payment: 1069, sign: 1167, steps: 1342, end: W(105) - 2 };

export const Promo: React.FC<{ audio?: boolean }> = ({ audio = true }) => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <ColorFilters />
      <Layer id="hook" a={0} b={CUTS.pain}><Hook /></Layer>
      <Layer id="pain" a={CUTS.pain} b={CUTS.reveal}><Pain /></Layer>
      <Layer id="reveal" a={CUTS.reveal} b={CUTS.search} exit="up"><Reveal /></Layer>
      <Layer id="search" a={CUTS.search} b={CUTS.ways} enter="up" exit="left"><Search /></Layer>
      <Layer id="ways" a={CUTS.ways} b={CUTS.verified} exit="zoom"><Ways /></Layer>
      <Layer id="verified" a={CUTS.verified} b={CUTS.chat} enter="zoom" exit="up"><Verified /></Layer>
      <Layer id="chat" a={CUTS.chat} b={CUTS.payment} enter="up" exit="zoom"><Chat /></Layer>
      <Layer id="payment" a={CUTS.payment} b={CUTS.sign} enter="zoom" exit="left"><Payment /></Layer>
      <Layer id="sign" a={CUTS.sign} b={CUTS.steps} enter="left"><Sign /></Layer>
      <Layer id="steps" a={CUTS.steps} b={CUTS.end}><Steps /></Layer>
      <Layer id="end" a={CUTS.end} b={99999}><EndCard /></Layer>
      <Flash at={CUTS.reveal} len={9} />
      <Grain opacity={0.05} />
      {audio && <Audio src={staticFile("audio/mix.wav")} />}
    </AbsoluteFill>
  );
};
