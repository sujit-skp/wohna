// Enhanced UI components & VFX design system for Wohna 9:16 Demo Video
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// waits for the fonts before any frame is drawn (the old CSS @import sometimes lost that race)
loadPoppins("normal", { weights: ["400", "500", "600", "700", "800", "900"], subsets: ["latin"] });
loadJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
export const POPPINS = "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
export const JAKARTA = "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif";

export const C = {
  bg: "#080c16",
  bgGradient: "radial-gradient(ellipse 90% 60% at 50% 15%, #15244d 0%, #080c16 85%)",
  blue: "#1e4fcc",
  blueDark: "#0f1b4d",
  blueLight: "#456ce3",
  coral: "#f04242",
  coralDark: "#bb192c",
  green: "#10b981",
  greenGlow: "rgba(16, 185, 129, 0.4)",
  white: "#ffffff",
  text: "#ffffff",
  textMuted: "#94a3b8",
  card: "rgba(18, 24, 38, 0.85)",
  cardBorder: "rgba(255, 255, 255, 0.14)",
  cardGlass: "rgba(255, 255, 255, 0.06)",
  gold: "#f59e0b",
};

export const SHADOW_SM = "0 4px 12px rgba(0, 0, 0, 0.35)";
export const SHADOW_LG = "0 30px 80px rgba(0, 0, 0, 0.7), 0 10px 30px rgba(0, 0, 0, 0.4)";
export const GLOW_BLUE = "0 0 60px rgba(30, 79, 204, 0.55)";
export const GLOW_CORAL = "0 0 60px rgba(240, 66, 66, 0.55)";
export const GLOW_GREEN = "0 0 60px rgba(16, 185, 129, 0.55)";

export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};

const smooth = Easing.bezier(0.16, 1, 0.3, 1);

/** 0 -> 1 between t0 and t1 with smooth bezier easing */
export const ease = (t: number, t0: number, t1: number) =>
  interpolate(t, [t0, t1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: smooth });

/** Spring pop starting at t0 */
export const usePop = (t0: number, damping = 12, stiffness = 180) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - t0 * fps, fps, config: { damping, stiffness, mass: 0.85 } });
};

/** Atmospheric 3D Floating Particles / Sparkles Overlay */
export const ParticlesOverlay: React.FC<{ count?: number }> = ({ count = 28 }) => {
  const t = useT();
  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: ((i * 137.5) % 1000) + 40,
      y: ((i * 223.7) % 1800) + 60,
      size: (i % 4) * 2 + 3,
      speed: 0.2 + (i % 5) * 0.15,
      opacity: 0.2 + (i % 6) * 0.1,
      color: i % 3 === 0 ? "#1e4fcc" : i % 3 === 1 ? "#f04242" : "#34d399",
    }));
  }, [count]);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5 }}>
      {particles.map((p, idx) => {
        const currentY = (p.y - t * p.speed * 60) % 1920;
        const currentX = p.x + Math.sin(t * 1.5 + idx) * 20;
        const pulse = 0.6 + 0.4 * Math.sin(t * 3 + idx * 2);
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: currentX,
              top: currentY < 0 ? currentY + 1920 : currentY,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: p.color,
              opacity: p.opacity * pulse,
              filter: `blur(${p.size > 5 ? 1 : 0.5}px)`,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            }}
          />
        );
      })}
    </div>
  );
};

/** Dynamic Pulsing Neon Gradient Orb */
export const GlowOrb: React.FC<{
  x: number;
  y: number;
  size: number;
  color: string;
  pulseSpeed?: number;
  style?: React.CSSProperties;
}> = ({ x, y, size, color, pulseSpeed = 1.0, style }) => {
  const t = useT();
  const scale = 1 + 0.12 * Math.sin(t * pulseSpeed * 2);
  const opacity = 0.35 + 0.15 * Math.sin(t * pulseSpeed * 2);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: "blur(60px)",
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        pointerEvents: "none",
        zIndex: 1,
        ...style,
      }}
    />
  );
};

/** Full screen scene with blur + scale transition */
export const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t > to) return null;
  const i = ease(t, from, from + 0.35);
  const o = ease(t, to - 0.35, to);
  return (
    <AbsoluteFill
      style={{
        opacity: i * (1 - o),
        transform: `scale(${1.03 - 0.03 * i - 0.02 * o})`,
        filter: i < 1 || o > 0 ? `blur(${(1 - i) * 12 + o * 12}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Kinetic word-by-word animated title */
export const Words: React.FC<{
  words: [string, number][];
  size?: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
  lineHeight?: number;
}> = ({ words, size = 64, color = C.white, weight = 700, style, lineHeight = 1.15 }) => {
  const t = useT();
  return (
    <div
      style={{
        fontFamily: POPPINS,
        fontSize: size,
        fontWeight: weight,
        color,
        letterSpacing: -size * 0.02,
        lineHeight,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: `0 ${size * 0.28}px`,
        ...style,
      }}
    >
      {words.map(([w, at], k) => {
        const p = ease(t, at - 0.04, at + 0.25);
        return (
          <span
            key={k}
            style={{
              opacity: p,
              transform: `translateY(${(1 - p) * size * 0.4}px) scale(${0.92 + 0.08 * p})`,
              filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined,
              display: "inline-block",
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** Floating interactive Tag / Pill */
export const Pill: React.FC<{
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  color?: string;
  style?: React.CSSProperties;
}> = ({ label, icon, active = false, color = C.blue, style }) => (
  <div
    style={{
      fontFamily: JAKARTA,
      fontSize: 24,
      fontWeight: 600,
      padding: "12px 26px",
      borderRadius: 999,
      display: "flex",
      alignItems: "center",
      gap: 12,
      background: active ? color : "rgba(255, 255, 255, 0.08)",
      color: C.white,
      border: `2px solid ${active ? "rgba(255,255,255,0.4)" : "rgba(255, 255, 255, 0.15)"}`,
      boxShadow: active ? `0 8px 24px ${color}66` : SHADOW_SM,
      backdropFilter: "blur(12px)",
      ...style,
    }}
  >
    {icon}
    <span>{label}</span>
  </div>
);

/** Modern sleek Smartphone Device Frame for 9:16 vertical view */
export const PhoneFrame: React.FC<{
  children: React.ReactNode;
  tiltAngle?: number;
  style?: React.CSSProperties;
}> = ({ children, tiltAngle = 0, style }) => (
  <div
    style={{
      width: 780,
      height: 1220,
      borderRadius: 56,
      background: "#0d1322",
      border: "8px solid rgba(255, 255, 255, 0.18)",
      boxShadow: `${SHADOW_LG}, 0 0 70px rgba(30, 79, 204, 0.3)`,
      overflow: "hidden",
      position: "relative",
      display: "flex",
      flexDirection: "column",
      transform: `perspective(1200px) rotateY(${tiltAngle}deg)`,
      transition: "transform 0.4s ease-out",
      ...style,
    }}
  >
    {/* Dynamic Island / Notch */}
    <div
      style={{
        position: "absolute",
        top: 18,
        left: "50%",
        transform: "translateX(-50%)",
        width: 170,
        height: 32,
        borderRadius: 20,
        background: "#000000",
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
      }}
    >
      <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#1a1f30" }} />
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#0e4429" }} />
    </div>

    {/* Phone screen content */}
    <div style={{ flex: 1, position: "relative", overflow: "hidden", paddingTop: 40 }}>
      {children}
    </div>
  </div>
);

/** Wohna Logo with Brand Icon and Clean Typography */
export const WohnaLogo: React.FC<{ size?: number; glow?: boolean; style?: React.CSSProperties }> = ({
  size = 56,
  glow = true,
  style,
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: size * 0.35,
      ...style,
    }}
  >
    <div
      style={{
        width: size * 1.1,
        height: size * 1.1,
        borderRadius: size * 0.28,
        background: "linear-gradient(135deg, #1e4fcc 0%, #bb192c 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: glow ? `0 10px 30px rgba(30, 79, 204, 0.5)` : undefined,
      }}
    >
      <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    </div>
    <span
      style={{
        fontFamily: POPPINS,
        fontSize: size,
        fontWeight: 800,
        letterSpacing: -size * 0.03,
        color: C.white,
      }}
    >
      wohna<span style={{ color: C.coral }}>.eu</span>
    </span>
  </div>
);

/** Animated Cursor with realistic pointer, click bounce, and expanding ripple wave VFX */
export const Cursor: React.FC<{
  x: number;
  y: number;
  click?: boolean;
  style?: React.CSSProperties;
}> = ({ x, y, click = false, style }) => {
  const t = useT();
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 100,
        transform: `translate(-6px, -4px) scale(${click ? 0.86 : 1})`,
        transition: "transform 0.08s ease-out",
        filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.5))",
        ...style,
      }}
    >
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
        <path
          d="M5.5 3.2L18.4 11.8C19.2 12.3 19 13.5 18 13.7L12.8 14.7L9.5 20.3C9 21.1 7.8 21.1 7.4 20.2L5.1 4.3C4.9 3.5 5.7 2.8 6.5 3.3"
          fill="#FFFFFF"
          stroke="#0f172a"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      {click && (
        <div
          style={{
            position: "absolute",
            top: 2,
            left: 2,
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: `2px solid ${C.coral}`,
            transform: "translate(-20px, -20px)",
            opacity: 0.9,
            animation: "none",
            boxShadow: `0 0 16px ${C.coral}`,
          }}
        />
      )}
    </div>
  );
};

/** Verified Badge with subtle glow and checkmark */
export const VerifiedBadge: React.FC<{ text?: string; size?: number }> = ({ text = "Verified by Wohna", size = 20 }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "8px 16px",
      borderRadius: 999,
      background: "rgba(16, 185, 129, 0.15)",
      border: "1.5px solid rgba(16, 185, 129, 0.4)",
      color: "#34d399",
      fontFamily: JAKARTA,
      fontSize: size,
      fontWeight: 600,
      boxShadow: "0 4px 16px rgba(16, 185, 129, 0.25)",
      backdropFilter: "blur(8px)",
    }}
  >
    <svg width={size * 1.1} height={size * 1.1} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
    <span>{text}</span>
  </div>
);
