import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  Cursor,
  ease,
  GLOW_BLUE,
  GLOW_CORAL,
  GLOW_GREEN,
  GlowOrb,
  JAKARTA,
  ParticlesOverlay,
  PhoneFrame,
  Pill,
  POPPINS,
  Scene,
  SHADOW_LG,
  SHADOW_SM,
  usePop,
  useT,
  VerifiedBadge,
  WohnaLogo,
  Words,
} from "./ui";
import { at, SPEECH, VO_END } from "./words";

export const PROMO_SECONDS = 58.0;

// Audio paths relative to publicDir
const VO_AUDIO = "audio/vo.wav";
const MUSIC_AUDIO = "audio/music.wav";
const SFX_POP = "sfx/pop.mp3";
const SFX_POP_SM = "sfx/pop-small.mp3";
const SFX_CLICK = "sfx/click.mp3";
const SFX_SWIPE = "sfx/swipe.mp3";
const SFX_WHOOSH = "sfx/whoosh-soft.mp3";
const SFX_WHOOSH_SYNTH = "sfx/whoosh-synth.mp3";
const SFX_BELL = "sfx/bell-synth.mp3";
const SFX_COINS = "sfx/coins.mp3";
const SFX_SPARKLE = "sfx/sparkle-synth.mp3";
const SFX_HIT = "sfx/divine-hit-synth.mp3";

// Word anchors from 53.5s voiceover
const T = {
  moving: at("moving"),
  newCity: at("city"),
  rental: at("rental"),
  remotely: at("remotely"),
  gamble: at("gamble"),
  shady: at("shady", 4),
  german: at("german", 5),
  paperwork1: at("paperwork", 5),
  wiring: at("wiring", 7),
  thousands: at("thousands", 7),
  void: at("void", 8),
  meet: at("meet", 9),
  wohna1: at("wohna", 10),
  the: at("the", 11),
  allInOne: at("all-in-one", 11),
  platform: at("platform", 12),
  built: at("built", 12.5),
  seamless: at("seamless", 13),
  remote: at("remote", 14),
  renting: at("renting", 14.5),
  explore: at("explore", 15),
  verified1: at("verified", 15),
  student: at("student", 16),
  rooms: at("rooms", 16.5),
  furnished: at("furnished", 17),
  studios: at("studios", 17.5),
  business: at("business", 18.5),
  vienna: at("vienna", 20),
  every: at("every", 22),
  verified2: at("verified", 23),
  transparent: at("transparent", 23.5),
  pricing: at("pricing", 24),
  photos: at("photos", 25.5),
  guaranteed: at("guaranteed", 27),
  availability: at("availability", 27.5),
  chat: at("chat", 29),
  directly: at("directly", 29.5),
  vetted: at("vetted", 30),
  providers: at("providers", 31),
  lock: at("lock", 32.5),
  reservation: at("reservation", 33),
  minutes: at("minutes", 34),
  deposit: at("deposit", 35),
  completely: at("completely", 36.5),
  protected: at("protected", 37),
  escrow: at("escrow", 38),
  released: at("released", 40),
  movein: at("move-in", 41),
  review: at("review", 42),
  esign: at("e-sign", 43),
  tenancy: at("tenancy", 44),
  online: at("online", 45),
  zero1: at("zero", 46),
  paperwork2: at("paperwork", 46.5),
  zero2: at("zero", 47.5),
  stress: at("stress", 48),
  search: at("search", 49),
  book: at("book", 50),
  sign: at("sign", 51),
  welcome: at("welcome", 51.5),
  home: at("home", 52),
  wohna2: at("wohna", 52.5),
};

// 9 Non-repeating distinct scene windows
const S = {
  gamble: [0, T.shady - 0.25],
  friction: [T.shady - 0.35, T.meet - 0.25],
  reveal: [T.meet - 0.3, T.explore - 0.25],
  categories: [T.explore - 0.35, T.every - 0.25],
  transparency: [T.every - 0.35, T.chat - 0.25],
  chat: [T.chat - 0.35, T.deposit - 0.25],
  escrow: [T.deposit - 0.35, T.review - 0.25],
  lease: [T.review - 0.35, T.search - 0.25],
  finale: [T.search - 0.3, PROMO_SECONDS],
};

export const WohnaPromo: React.FC = () => {
  const t = useT();

  // Dynamic sound ducking
  const isSpeaking = SPEECH.some(([start, end]) => t >= start - 0.1 && t <= end + 0.15);
  const musicVolume =
    t < 1.0 ? 0.45 : t >= T.search - 0.2 ? 0.65 : t >= T.meet - 0.2 && t <= T.meet + 1.2 ? 0.55 : isSpeaking ? 0.18 : 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      {/* Global CSS for Google Fonts & Box Sizing */}
      <style>{`
        * { box-sizing: border-box; }
      `}</style>

      {/* Atmospheric 3D Particles VFX */}
      <ParticlesOverlay count={32} />

      {/* Dynamic Background Mesh Gradients */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: C.bgGradient,
          zIndex: 0,
        }}
      />

      {/* Glowing Neon Background Orbs */}
      <GlowOrb x={200} y={400} size={700} color="rgba(30, 79, 204, 0.3)" pulseSpeed={0.8} />
      <GlowOrb x={880} y={1500} size={750} color="rgba(187, 25, 44, 0.25)" pulseSpeed={0.7} />
      {t >= T.escrow - 1 && t <= T.movein + 2 && (
        <GlowOrb x={540} y={960} size={850} color="rgba(16, 185, 129, 0.25)" pulseSpeed={1.2} />
      )}

      {/* Sleek perspective grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
          opacity: 0.75,
          zIndex: 2,
        }}
      />

      {/* Persistent Channel / Brand Header Top Bar */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 50,
          right: 50,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 90,
        }}
      >
        <WohnaLogo size={36} />
        <div
          style={{
            fontFamily: JAKARTA,
            fontSize: 18,
            fontWeight: 700,
            padding: "8px 20px",
            borderRadius: 999,
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            color: C.textMuted,
            letterSpacing: 1.2,
            textTransform: "uppercase",
            backdropFilter: "blur(12px)",
          }}
        >
          Vienna · EU Housing
        </div>
      </div>

      {/* =========================================================================
          SCENE 1: THE HOOK / THE GAMBLE (0.0s -> 4.9s)
          "Moving to a new city? Finding a rental remotely used to be a gamble."
      ========================================================================== */}
      <Scene from={S.gamble[0]} to={S.gamble[1]}>
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 60,
            right: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: JAKARTA,
              fontSize: 22,
              fontWeight: 700,
              color: "#fbbf24",
              background: "rgba(245, 158, 11, 0.12)",
              border: "1.5px solid rgba(245, 158, 11, 0.4)",
              padding: "10px 24px",
              borderRadius: 999,
              marginBottom: 40,
              display: "flex",
              alignItems: "center",
              gap: 12,
              boxShadow: "0 4px 20px rgba(245, 158, 11, 0.2)",
            }}
          >
            <span>⚠️</span>
            <span>REMOTE RENTING REALITY</span>
          </div>

          <Words
            words={[
              ["Moving", T.moving],
              ["to", T.moving + 0.2],
              ["a", T.moving + 0.35],
              ["new", T.newCity - 0.2],
              ["city?", T.newCity],
            ]}
            size={76}
            weight={800}
            color={C.white}
          />

          <div style={{ height: 26 }} />

          <Words
            words={[
              ["Finding", T.rental - 0.4],
              ["a", T.rental - 0.1],
              ["rental", T.rental],
              ["remotely", T.remotely],
              ["used", T.remotely + 0.5],
              ["to", T.remotely + 0.65],
              ["be", T.remotely + 0.75],
              ["a", T.remotely + 0.85],
              ["gamble.", T.gamble],
            ]}
            size={52}
            weight={600}
            color={C.textMuted}
          />

          {/* 3D Risk Card with Rolling Dice & Warning Border */}
          <div
            style={{
              marginTop: 80,
              width: 700,
              height: 600,
              borderRadius: 44,
              background: "rgba(22, 27, 46, 0.75)",
              border: "2px solid rgba(239, 68, 68, 0.4)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.65), 0 0 60px rgba(239, 68, 68, 0.25)",
              backdropFilter: "blur(20px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 40,
              transform: `scale(${0.94 + 0.06 * ease(t, T.gamble - 0.3, T.gamble + 0.4)})`,
            }}
          >
            <div
              style={{
                width: 150,
                height: 150,
                borderRadius: "50%",
                background: "rgba(239, 68, 68, 0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 68,
                marginBottom: 32,
                border: "2px solid rgba(239, 68, 68, 0.45)",
                boxShadow: "0 0 40px rgba(239, 68, 68, 0.3)",
              }}
            >
              🎲
            </div>
            <div
              style={{
                fontFamily: POPPINS,
                fontSize: 40,
                fontWeight: 800,
                color: "#f87171",
                marginBottom: 16,
              }}
            >
              High Risk & Uncertainty
            </div>
            <div
              style={{
                fontFamily: JAKARTA,
                fontSize: 24,
                color: C.textMuted,
                lineHeight: 1.5,
              }}
            >
              Unseen apartments • Shady transfers • Ghost listings
            </div>
          </div>
        </div>
      </Scene>

      {/* =========================================================================
          SCENE 2: THE FRICTION & PAPERWORK (4.7s -> 10.5s)
          "Shady listings, endless German paperwork, and wiring thousands of Euros into the void."
      ========================================================================== */}
      <Scene from={S.friction[0]} to={S.friction[1]}>
        <div
          style={{
            position: "absolute",
            top: 200,
            left: 60,
            right: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: POPPINS,
              fontSize: 62,
              fontWeight: 800,
              color: C.white,
              marginBottom: 44,
            }}
          >
            The Traditional Nightmare:
          </div>

          {/* Problem Card 1: Shady Listings */}
          {t >= T.shady - 0.2 && (
            <div
              style={{
                width: 740,
                padding: "26px 36px",
                borderRadius: 26,
                background: "rgba(255, 255, 255, 0.05)",
                border: "1.5px solid rgba(239, 68, 68, 0.35)",
                boxShadow: SHADOW_SM,
                display: "flex",
                alignItems: "center",
                gap: 24,
                marginBottom: 26,
                opacity: ease(t, T.shady, T.shady + 0.3),
                transform: `translateX(${(1 - ease(t, T.shady, T.shady + 0.3)) * -60}px)`,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  background: "rgba(239, 68, 68, 0.25)",
                  color: "#ef4444",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 36,
                  flexShrink: 0,
                }}
              >
                ⚠️
              </div>
              <div style={{ textAlign: "left", flex: 1 }}>
                <div style={{ fontFamily: POPPINS, fontSize: 30, fontWeight: 700, color: C.white }}>
                  Shady Listings
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 20, color: C.textMuted }}>
                  Fake Facebook ads & phantom landlord profiles
                </div>
              </div>
              <div
                style={{
                  fontFamily: JAKARTA,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#ef4444",
                  background: "rgba(239, 68, 68, 0.15)",
                  padding: "6px 14px",
                  borderRadius: 999,
                }}
              >
                UNVERIFIED
              </div>
            </div>
          )}

          {/* Problem Card 2: Endless German Paperwork */}
          {t >= T.german - 0.2 && (
            <div
              style={{
                width: 740,
                padding: "26px 36px",
                borderRadius: 26,
                background: "rgba(255, 255, 255, 0.05)",
                border: "1.5px solid rgba(255, 255, 255, 0.15)",
                boxShadow: SHADOW_SM,
                display: "flex",
                alignItems: "center",
                gap: 24,
                marginBottom: 26,
                opacity: ease(t, T.german, T.german + 0.3),
                transform: `translateX(${(1 - ease(t, T.german, T.german + 0.3)) * 60}px)`,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  background: "rgba(239, 68, 68, 0.2)",
                  color: "#ef4444",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 36,
                  flexShrink: 0,
                }}
              >
                📑
              </div>
              <div style={{ textAlign: "left", flex: 1 }}>
                <div style={{ fontFamily: POPPINS, fontSize: 30, fontWeight: 700, color: C.white }}>
                  Endless German Paperwork
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 20, color: C.textMuted }}>
                  28-page Mietvertrag, printing, scanning & snail mail
                </div>
              </div>
              <div
                style={{
                  fontFamily: JAKARTA,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#ef4444",
                  background: "rgba(239, 68, 68, 0.15)",
                  padding: "6px 14px",
                  borderRadius: 999,
                }}
              >
                SLOW
              </div>
            </div>
          )}

          {/* Problem Card 3: Wiring Thousands into the Void */}
          {t >= T.wiring - 0.2 && (
            <div
              style={{
                width: 740,
                padding: "26px 36px",
                borderRadius: 26,
                background: "rgba(239, 68, 68, 0.1)",
                border: "2px solid rgba(239, 68, 68, 0.5)",
                boxShadow: "0 20px 60px rgba(239, 68, 68, 0.25)",
                display: "flex",
                alignItems: "center",
                gap: 24,
                opacity: ease(t, T.wiring, T.wiring + 0.3),
                transform: `translateY(${(1 - ease(t, T.wiring, T.wiring + 0.3)) * 40}px)`,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  background: "rgba(239, 68, 68, 0.28)",
                  color: "#ef4444",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 36,
                  flexShrink: 0,
                }}
              >
                💸
              </div>
              <div style={{ textAlign: "left", flex: 1 }}>
                <div style={{ fontFamily: POPPINS, fontSize: 30, fontWeight: 700, color: "#fca5a5" }}>
                  Wiring Thousands into the Void
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 20, color: C.textMuted }}>
                  Deposit sent upfront with zero move-in protection
                </div>
              </div>
              <div
                style={{
                  fontFamily: JAKARTA,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#ffffff",
                  background: "#dc2626",
                  padding: "6px 14px",
                  borderRadius: 999,
                }}
              >
                HIGH RISK
              </div>
            </div>
          )}
        </div>
      </Scene>

      {/* =========================================================================
          SCENE 3: MEET WOHNA (THE DROP REVEAL) (10.3s -> 15.6s)
          "Meet Wohna. The all-in-one platform built for seamless remote renting."
      ========================================================================== */}
      <Scene from={S.reveal[0]} to={S.reveal[1]}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 60,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: JAKARTA,
              fontSize: 26,
              fontWeight: 700,
              color: C.coral,
              letterSpacing: 3,
              textTransform: "uppercase",
              marginBottom: 36,
              opacity: ease(t, T.meet, T.meet + 0.3),
            }}
          >
            A Better Way to Rent
          </div>

          {/* Grand Logo Hit with Spring Pop */}
          <div
            style={{
              transform: `scale(${0.82 + 0.18 * ease(t, T.wohna1 - 0.1, T.wohna1 + 0.35)})`,
              filter: `drop-shadow(0 0 70px ${C.blue}aa)`,
              marginBottom: 50,
            }}
          >
            <WohnaLogo size={98} />
          </div>

          <Words
            words={[
              ["The", T.the],
              ["all-in-one", T.allInOne],
              ["platform", T.platform],
              ["built", T.built],
              ["for", T.built + 0.35],
              ["seamless", T.seamless],
              ["remote", T.remote],
              ["renting.", T.renting],
            ]}
            size={52}
            weight={700}
            color={C.white}
            style={{ maxWidth: 860, textAlign: "center" }}
          />

          {/* Three Trust Badges */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 20,
              marginTop: 70,
              opacity: ease(t, T.remote, T.remote + 0.4),
            }}
          >
            <Pill label="Verified Listings" active color={C.blue} />
            <Pill label="100% Protected Escrow" active color={C.green} />
            <Pill label="Digital Legal Leases" active color={C.coral} />
          </div>
        </div>
      </Scene>

      {/* =========================================================================
          SCENE 4: 3 STAY CATEGORIES (15.3s -> 22.6s)
          "Explore verified student rooms, furnished studios, and flexible business stays across Vienna."
      ========================================================================== */}
      <Scene from={S.categories[0]} to={S.categories[1]}>
        <div
          style={{
            position: "absolute",
            top: 130,
            left: 50,
            right: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          <Words
            words={[
              ["Explore", T.explore],
              ["verified", T.verified1],
              ["student", T.student],
              ["rooms,", T.rooms],
              ["furnished", T.furnished],
              ["studios,", T.studios],
              ["and", T.business - 0.3],
              ["flexible", T.business - 0.15],
              ["business", T.business],
              ["stays", T.business + 0.4],
              ["across", T.vienna - 0.3],
              ["Vienna.", T.vienna],
            ]}
            size={46}
            weight={700}
            color={C.white}
            style={{ textAlign: "center", maxWidth: 920, marginBottom: 36 }}
          />

          {/* 3D Tilted Smartphone App Viewport */}
          <PhoneFrame tiltAngle={-3} style={{ transform: "scale(1.02)" }}>
            {/* Search Header Bar in App */}
            <div
              style={{
                padding: "20px 24px",
                background: "rgba(255,255,255,0.04)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ fontFamily: POPPINS, fontSize: 24, fontWeight: 700, color: C.white }}>
                  Vienna · 400+ Homes
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA,
                    fontSize: 16,
                    color: C.green,
                    background: "rgba(16, 185, 129, 0.15)",
                    padding: "4px 14px",
                    borderRadius: 999,
                    fontWeight: 600,
                  }}
                >
                  ● Verified
                </div>
              </div>

              {/* Category Pills */}
              <div style={{ display: "flex", gap: 10, overflow: "hidden" }}>
                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 999,
                    background: t >= T.student ? C.blue : "rgba(255,255,255,0.1)",
                    color: C.white,
                    fontFamily: JAKARTA,
                    fontSize: 16,
                    fontWeight: 600,
                    transition: "background 0.3s ease",
                  }}
                >
                  🎓 Student Rooms
                </div>
                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 999,
                    background: t >= T.studios ? C.blue : "rgba(255,255,255,0.1)",
                    color: C.white,
                    fontFamily: JAKARTA,
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  🏢 Studios
                </div>
                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 999,
                    background: t >= T.business ? C.blue : "rgba(255,255,255,0.1)",
                    color: C.white,
                    fontFamily: JAKARTA,
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  💼 Business
                </div>
              </div>
            </div>

            {/* Listing Card 1: Student Room */}
            <div
              style={{
                margin: "18px 20px",
                borderRadius: 24,
                overflow: "hidden",
                background: "#141c2e",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: SHADOW_SM,
                position: "relative",
              }}
            >
              <div style={{ height: 260, position: "relative", overflow: "hidden" }}>
                <Img
                  src={staticFile("images/stay-student.1-535bbcl_ihy.webp")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div style={{ position: "absolute", top: 14, left: 14 }}>
                  <VerifiedBadge text="Verified by Wohna" size={15} />
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: 14,
                    right: 14,
                    background: "rgba(0,0,0,0.8)",
                    backdropFilter: "blur(8px)",
                    padding: "6px 14px",
                    borderRadius: 12,
                    fontFamily: POPPINS,
                    fontSize: 20,
                    fontWeight: 700,
                    color: C.white,
                  }}
                >
                  €560 <span style={{ fontSize: 14, color: C.textMuted }}>/ month</span>
                </div>
              </div>
              <div style={{ padding: "16px 20px" }}>
                <div style={{ fontFamily: POPPINS, fontSize: 20, fontWeight: 700, color: C.white }}>
                  Bright Private Student Room
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 15, color: C.textMuted, marginTop: 4 }}>
                  Alsergrund, 1090 Vienna • Community Flatshare • Bills Included
                </div>
              </div>
            </div>

            {/* Listing Card 2: Furnished Studio */}
            <div
              style={{
                margin: "0 20px",
                borderRadius: 24,
                overflow: "hidden",
                background: "#141c2e",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: SHADOW_SM,
                position: "relative",
                opacity: ease(t, T.studios - 0.2, T.studios + 0.3),
                transform: `translateY(${(1 - ease(t, T.studios - 0.2, T.studios + 0.3)) * 40}px)`,
              }}
            >
              <div style={{ height: 240, position: "relative", overflow: "hidden" }}>
                <Img
                  src={staticFile("images/stay-homes.2rl2zuw78uq7r.webp")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div style={{ position: "absolute", top: 14, left: 14 }}>
                  <VerifiedBadge text="Instant Booking" size={15} />
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: 14,
                    right: 14,
                    background: "rgba(0,0,0,0.8)",
                    backdropFilter: "blur(8px)",
                    padding: "6px 14px",
                    borderRadius: 12,
                    fontFamily: POPPINS,
                    fontSize: 20,
                    fontWeight: 700,
                    color: C.white,
                  }}
                >
                  €890 <span style={{ fontSize: 14, color: C.textMuted }}>/ month</span>
                </div>
              </div>
              <div style={{ padding: "16px 20px" }}>
                <div style={{ fontFamily: POPPINS, fontSize: 20, fontWeight: 700, color: C.white }}>
                  Modern Leopoldstadt Studio
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 15, color: C.textMuted, marginTop: 4 }}>
                  1020 Vienna • Dedicated Workspace • High-speed WiFi
                </div>
              </div>
            </div>

            {/* Cursor clicks Student Rooms */}
            <Cursor
              x={interpolate(t, [T.explore, T.student, T.student + 0.35], [520, 150, 150], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
              y={interpolate(t, [T.explore, T.student, T.student + 0.35], [420, 95, 95], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
              click={t >= T.student && t <= T.student + 0.3}
            />
          </PhoneFrame>
        </div>
      </Scene>

      {/* =========================================================================
          SCENE 5: VERIFIED TRANSPARENCY & GUARANTEE (22.3s -> 29.8s)
          "Every home is verified with transparent pricing, real photos, and guaranteed availability."
      ========================================================================== */}
      <Scene from={S.transparency[0]} to={S.transparency[1]}>
        <div
          style={{
            position: "absolute",
            top: 180,
            left: 50,
            right: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: JAKARTA,
              fontSize: 22,
              fontWeight: 700,
              color: "#34d399",
              background: "rgba(16, 185, 129, 0.12)",
              border: "1.5px solid rgba(16, 185, 129, 0.4)",
              padding: "10px 24px",
              borderRadius: 999,
              marginBottom: 30,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span>🛡️</span>
            <span>WOHNA VERIFICATION PROTOCOL</span>
          </div>

          <Words
            words={[
              ["Every", T.every],
              ["home", T.every + 0.25],
              ["is", T.every + 0.45],
              ["verified", T.verified2],
              ["with", T.verified2 + 0.3],
              ["transparent", T.transparent],
              ["pricing,", T.pricing],
            ]}
            size={52}
            weight={800}
            color={C.white}
            style={{ marginBottom: 14 }}
          />

          <Words
            words={[
              ["real", T.photos - 0.2],
              ["photos,", T.photos],
              ["and", T.guaranteed - 0.3],
              ["guaranteed", T.guaranteed],
              ["availability.", T.availability],
            ]}
            size={44}
            weight={600}
            color={C.blueLight}
            style={{ marginBottom: 50 }}
          />

          {/* Verification Audit Checklist Card */}
          <div
            style={{
              width: 760,
              borderRadius: 36,
              background: "rgba(18, 25, 42, 0.85)",
              border: "2px solid rgba(16, 185, 129, 0.35)",
              boxShadow: SHADOW_LG,
              padding: "44px 48px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              backdropFilter: "blur(20px)",
              transform: `translateY(${(1 - ease(t, T.every, T.every + 0.4)) * 40}px)`,
            }}
          >
            {/* Item 1 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: ease(t, T.every + 0.2, T.every + 0.5),
                transform: `translateX(${(1 - ease(t, T.every + 0.2, T.every + 0.5)) * -30}px)`,
              }}
            >
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", color: "#000", fontWeight: 800, fontSize: 20 }}>
                ✓
              </div>
              <div style={{ textAlign: "left", flex: 1 }}>
                <div style={{ fontFamily: POPPINS, fontSize: 22, fontWeight: 700, color: C.white }}>
                  Physical & Digital Address Inspection
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 16, color: C.textMuted }}>
                  Zero phantom listings. Real coordinates verified in Vienna.
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: ease(t, T.transparent, T.transparent + 0.3),
                transform: `translateX(${(1 - ease(t, T.transparent, T.transparent + 0.3)) * -30}px)`,
              }}
            >
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", color: "#000", fontWeight: 800, fontSize: 20 }}>
                ✓
              </div>
              <div style={{ textAlign: "left", flex: 1 }}>
                <div style={{ fontFamily: POPPINS, fontSize: 22, fontWeight: 700, color: C.white }}>
                  Transparent All-Inclusive Pricing
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 16, color: C.textMuted }}>
                  Exact rent, heating, electricity & WiFi shown upfront.
                </div>
              </div>
            </div>

            {/* Item 3 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: ease(t, T.guaranteed, T.guaranteed + 0.3),
                transform: `translateX(${(1 - ease(t, T.guaranteed, T.guaranteed + 0.3)) * -30}px)`,
              }}
            >
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", color: "#000", fontWeight: 800, fontSize: 20 }}>
                ✓
              </div>
              <div style={{ textAlign: "left", flex: 1 }}>
                <div style={{ fontFamily: POPPINS, fontSize: 22, fontWeight: 700, color: C.white }}>
                  Guaranteed Move-In Availability Calendar
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 16, color: C.textMuted }}>
                  Instant booking hold. Provider commits to your exact dates.
                </div>
              </div>
            </div>
          </div>
        </div>
      </Scene>

      {/* =========================================================================
          SCENE 6: DIRECT CHAT & FAST RESERVATION (29.5s -> 36.0s)
          "Chat directly with vetted housing providers, and lock in your reservation in minutes."
      ========================================================================== */}
      <Scene from={S.chat[0]} to={S.chat[1]}>
        <div
          style={{
            position: "absolute",
            top: 140,
            left: 50,
            right: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          <Words
            words={[
              ["Chat", T.chat],
              ["directly", T.directly],
              ["with", T.directly + 0.35],
              ["vetted", T.vetted],
              ["housing", T.vetted + 0.3],
              ["providers,", T.providers],
            ]}
            size={50}
            weight={700}
            color={C.white}
            style={{ textAlign: "center", marginBottom: 12 }}
          />

          <Words
            words={[
              ["and", T.lock - 0.2],
              ["lock", T.lock],
              ["in", T.lock + 0.2],
              ["your", T.lock + 0.35],
              ["reservation", T.reservation],
              ["in", T.reservation + 0.45],
              ["minutes.", T.minutes],
            ]}
            size={42}
            weight={600}
            color={C.coral}
            style={{ textAlign: "center", marginBottom: 36 }}
          />

          {/* In-App Messenger UI inside Phone */}
          <PhoneFrame style={{ transform: "scale(1.02)" }}>
            <div
              style={{
                padding: "20px 24px",
                background: "rgba(255,255,255,0.05)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #1e4fcc, #f04242)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 22,
                }}
              >
                AP
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: POPPINS, fontSize: 20, fontWeight: 700, color: C.white }}>
                  Apartments Vienna GmbH
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 14, color: C.green, fontWeight: 600 }}>
                  ● Verified Provider · Responds in 10 mins
                </div>
              </div>
            </div>

            <div style={{ padding: "30px 24px", display: "flex", flexDirection: "column", gap: 24 }}>
              {/* Landlord Message */}
              <div
                style={{
                  maxWidth: "80%",
                  padding: "18px 24px",
                  borderRadius: "24px 24px 24px 6px",
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  fontFamily: JAKARTA,
                  fontSize: 18,
                  lineHeight: 1.4,
                  color: C.white,
                  alignSelf: "flex-start",
                  opacity: ease(t, T.chat, T.chat + 0.3),
                  transform: `translateY(${(1 - ease(t, T.chat, T.chat + 0.3)) * 20}px)`,
                }}
              >
                Hello Lucas! Yes, the studio is confirmed for your semester starting October 1st.
              </div>

              {/* Renter Message */}
              {t >= T.directly + 0.5 && (
                <div
                  style={{
                    maxWidth: "75%",
                    padding: "18px 24px",
                    borderRadius: "24px 24px 6px 24px",
                    background: C.blue,
                    color: C.white,
                    fontFamily: JAKARTA,
                    fontSize: 18,
                    lineHeight: 1.4,
                    alignSelf: "flex-end",
                    boxShadow: "0 8px 24px rgba(30, 79, 204, 0.4)",
                    opacity: ease(t, T.directly + 0.5, T.directly + 0.8),
                    transform: `translateY(${(1 - ease(t, T.directly + 0.5, T.directly + 0.8)) * 20}px)`,
                  }}
                >
                  Awesome! Locking in the reservation now.
                </div>
              )}

              {/* Official Booking Offer Box */}
              {t >= T.lock - 0.2 && (
                <div
                  style={{
                    marginTop: 20,
                    padding: 24,
                    borderRadius: 28,
                    background: "rgba(20, 28, 48, 0.9)",
                    border: "2px solid rgba(30, 79, 204, 0.4)",
                    boxShadow: SHADOW_LG,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 16,
                    opacity: ease(t, T.lock, T.lock + 0.3),
                    transform: `scale(${0.9 + 0.1 * ease(t, T.lock, T.lock + 0.3)})`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
                    <div style={{ fontFamily: POPPINS, fontSize: 18, fontWeight: 700, color: C.white }}>
                      Official Reservation Hold
                    </div>
                    <div style={{ fontFamily: JAKARTA, fontSize: 16, color: C.green, fontWeight: 700 }}>
                      48h Guaranteed
                    </div>
                  </div>

                  <div
                    style={{
                      width: "100%",
                      padding: "16px",
                      borderRadius: 16,
                      background: "rgba(255,255,255,0.04)",
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: JAKARTA,
                      fontSize: 18,
                    }}
                  >
                    <span style={{ color: C.textMuted }}>Move-in Deposit:</span>
                    <span style={{ color: C.white, fontWeight: 700 }}>€650 (Protected)</span>
                  </div>

                  <div
                    style={{
                      width: "100%",
                      padding: "18px",
                      borderRadius: 16,
                      background: t >= T.reservation ? C.green : "linear-gradient(135deg, #1e4fcc, #f04242)",
                      color: C.white,
                      fontFamily: POPPINS,
                      fontSize: 20,
                      fontWeight: 700,
                      textAlign: "center",
                      boxShadow: "0 10px 30px rgba(30, 79, 204, 0.5)",
                      transform: `scale(${t >= T.reservation && t <= T.reservation + 0.3 ? 0.95 : 1})`,
                      transition: "background 0.3s ease",
                    }}
                  >
                    {t >= T.reservation ? "✓ Reservation Locked!" : "Lock In Booking Request →"}
                  </div>
                </div>
              )}
            </div>

            {/* Cursor clicks Lock in Reservation */}
            <Cursor
              x={interpolate(t, [T.lock, T.reservation, T.reservation + 0.4], [550, 390, 390], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
              y={interpolate(t, [T.lock, T.reservation, T.reservation + 0.4], [700, 640, 640], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
              click={t >= T.reservation && t <= T.reservation + 0.3}
            />
          </PhoneFrame>
        </div>
      </Scene>

      {/* =========================================================================
          SCENE 7: 100% PROTECTED PAYMENTS & ESCROW (35.7s -> 43.4s)
          "Your deposit stays completely protected in secure escrow, released only after a successful move-in."
      ========================================================================== */}
      <Scene from={S.escrow[0]} to={S.escrow[1]}>
        <div
          style={{
            position: "absolute",
            top: 190,
            left: 50,
            right: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            zIndex: 10,
          }}
        >
          {/* Security Shield Icon with Glowing Aura */}
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: "50%",
              background: "rgba(16, 185, 129, 0.15)",
              border: "3px solid #10b981",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 70px rgba(16, 185, 129, 0.45)",
              marginBottom: 36,
              transform: `scale(${0.9 + 0.1 * ease(t, T.protected - 0.2, T.protected + 0.3)})`,
            }}
          >
            <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </div>

          <Words
            words={[
              ["Your", T.deposit],
              ["deposit", T.deposit + 0.2],
              ["stays", T.deposit + 0.45],
              ["completely", T.completely],
              ["protected", T.protected],
              ["in", T.escrow - 0.25],
              ["secure", T.escrow - 0.1],
              ["escrow,", T.escrow],
            ]}
            size={52}
            weight={800}
            color={C.white}
            style={{ marginBottom: 14 }}
          />

          <Words
            words={[
              ["released", T.released],
              ["only", T.released + 0.3],
              ["after", T.released + 0.5],
              ["a", T.released + 0.65],
              ["successful", T.released + 0.8],
              ["move-in.", T.movein],
            ]}
            size={40}
            weight={600}
            color="#34d399"
            style={{ marginBottom: 50 }}
          />

          {/* Bank Escrow Guarantee Vault Card */}
          <div
            style={{
              width: 760,
              borderRadius: 36,
              background: "rgba(18, 25, 42, 0.85)",
              border: "2px solid rgba(16, 185, 129, 0.35)",
              boxShadow: SHADOW_LG,
              padding: "40px 48px",
              display: "flex",
              flexDirection: "column",
              gap: 30,
              backdropFilter: "blur(20px)",
              transform: `translateY(${(1 - ease(t, T.deposit, T.deposit + 0.4)) * 40}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontFamily: POPPINS, fontSize: 24, fontWeight: 700, color: C.white }}>
                  Wohna Trust Escrow Protection
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 16, color: C.textMuted }}>
                  Regulated account • Zero direct transfer to unknown accounts
                </div>
              </div>
              <div
                style={{
                  fontFamily: JAKARTA,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#10b981",
                  background: "rgba(16, 185, 129, 0.15)",
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                }}
              >
                🔒 SECURE ESCROW
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {/* Step 1 */}
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", color: "#000", fontWeight: 800 }}>
                  ✓
                </div>
                <div style={{ textAlign: "left", flex: 1 }}>
                  <div style={{ fontFamily: POPPINS, fontSize: 18, fontWeight: 700, color: C.white }}>
                    Step 1: Renter Books Online
                  </div>
                  <div style={{ fontFamily: JAKARTA, fontSize: 14, color: C.textMuted }}>
                    Funds locked in trust vault
                  </div>
                </div>
                <span style={{ fontFamily: POPPINS, color: C.green, fontWeight: 700 }}>Held in Vault</span>
              </div>

              {/* Step 2 */}
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: t >= T.movein ? "#10b981" : C.blue, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800 }}>
                  2
                </div>
                <div style={{ textAlign: "left", flex: 1 }}>
                  <div style={{ fontFamily: POPPINS, fontSize: 18, fontWeight: 700, color: C.white }}>
                    Step 2: You Arrive in Vienna & Inspect
                  </div>
                  <div style={{ fontFamily: JAKARTA, fontSize: 14, color: C.textMuted }}>
                    Verify keys and room match exactly
                  </div>
                </div>
                <span style={{ fontFamily: POPPINS, color: C.blueLight, fontWeight: 700 }}>In-Person</span>
              </div>

              {/* Step 3 */}
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: C.textMuted, fontWeight: 800 }}>
                  3
                </div>
                <div style={{ textAlign: "left", flex: 1 }}>
                  <div style={{ fontFamily: POPPINS, fontSize: 18, fontWeight: 700, color: C.white }}>
                    Step 3: Funds Released to Landlord
                  </div>
                  <div style={{ fontFamily: JAKARTA, fontSize: 14, color: C.textMuted }}>
                    Guaranteed payout upon confirmed move-in
                  </div>
                </div>
                <span style={{ fontFamily: POPPINS, color: C.textMuted, fontWeight: 700 }}>Protected</span>
              </div>
            </div>
          </div>
        </div>
      </Scene>

      {/* =========================================================================
          SCENE 8: DIGITAL TENANCY LEASES & ZERO PAPERWORK (43.1s -> 50.0s)
          "Review and e-sign your legal tenancy agreement online. Zero paperwork. Zero stress."
      ========================================================================== */}
      <Scene from={S.lease[0]} to={S.lease[1]}>
        <div
          style={{
            position: "absolute",
            top: 170,
            left: 50,
            right: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            zIndex: 10,
          }}
        >
          <Words
            words={[
              ["Review", T.review],
              ["and", T.review + 0.25],
              ["e-sign", T.esign],
              ["your", T.esign + 0.25],
              ["legal", T.tenancy - 0.2],
              ["tenancy", T.tenancy],
              ["agreement", T.tenancy + 0.3],
              ["online.", T.online],
            ]}
            size={52}
            weight={800}
            color={C.white}
            style={{ marginBottom: 18 }}
          />

          <div style={{ display: "flex", gap: 30, marginBottom: 44 }}>
            <div
              style={{
                fontFamily: POPPINS,
                fontSize: 34,
                fontWeight: 700,
                color: C.coral,
                opacity: ease(t, T.zero1, T.zero1 + 0.25),
                transform: `scale(${0.9 + 0.1 * ease(t, T.zero1, T.zero1 + 0.25)})`,
              }}
            >
              Zero Paperwork.
            </div>
            <div
              style={{
                fontFamily: POPPINS,
                fontSize: 34,
                fontWeight: 700,
                color: C.green,
                opacity: ease(t, T.zero2, T.zero2 + 0.25),
                transform: `scale(${0.9 + 0.1 * ease(t, T.zero2, T.zero2 + 0.25)})`,
              }}
            >
              Zero Stress.
            </div>
          </div>

          {/* Digital Tenancy Contract Document Card */}
          <div
            style={{
              width: 740,
              borderRadius: 36,
              background: "#ffffff",
              color: "#1e293b",
              boxShadow: "0 40px 100px rgba(0,0,0,0.7)",
              padding: "44px 50px",
              display: "flex",
              flexDirection: "column",
              gap: 22,
              textAlign: "left",
              position: "relative",
              transform: `scale(${0.95 + 0.05 * ease(t, T.review, T.review + 0.3)})`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid #f1f5f9", paddingBottom: 18 }}>
              <div>
                <div style={{ fontFamily: POPPINS, fontSize: 24, fontWeight: 800, color: "#0f172a" }}>
                  Residential Tenancy Agreement
                </div>
                <div style={{ fontFamily: JAKARTA, fontSize: 16, color: "#64748b" }}>
                  Official Austrian Lease Contract (Mietvertrag)
                </div>
              </div>
              <div
                style={{
                  fontFamily: JAKARTA,
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#1e4fcc",
                  background: "#eff6ff",
                  padding: "6px 14px",
                  borderRadius: 999,
                }}
              >
                EU eIDAS Valid
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, fontFamily: JAKARTA, fontSize: 16 }}>
              <div>
                <span style={{ color: "#64748b" }}>Tenant:</span> <strong>Lucas Weber</strong>
              </div>
              <div>
                <span style={{ color: "#64748b" }}>City:</span> <strong>Vienna, Austria</strong>
              </div>
              <div>
                <span style={{ color: "#64748b" }}>Lease Term:</span> <strong>12 Months</strong>
              </div>
              <div>
                <span style={{ color: "#64748b" }}>Security Deposit:</span> <strong>Protected by Wohna</strong>
              </div>
            </div>

            {/* Write-on Signature Area */}
            <div
              style={{
                marginTop: 10,
                padding: "24px",
                borderRadius: 20,
                background: "#f8fafc",
                border: "2px dashed #cbd5e1",
                position: "relative",
              }}
            >
              <div style={{ fontFamily: JAKARTA, fontSize: 14, color: "#64748b", marginBottom: 10 }}>
                Digital Signature of Tenant:
              </div>

              <div style={{ height: 60, position: "relative" }}>
                <svg width="320" height="60" viewBox="0 0 320 60" fill="none">
                  <path
                    d="M 10 40 Q 40 10 70 35 T 130 30 T 190 20 T 260 40"
                    stroke="#1e4fcc"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={350}
                    strokeDashoffset={interpolate(t, [T.esign, T.esign + 0.8], [350, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })}
                  />
                </svg>
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: "#94a3b8" }} />
              </div>

              {/* Rubber stamp slam VFX */}
              {t >= T.esign + 0.7 && (
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    right: 20,
                    padding: "8px 18px",
                    borderRadius: 12,
                    background: "#ecfdf5",
                    border: "2.5px solid #10b981",
                    color: "#059669",
                    fontFamily: POPPINS,
                    fontSize: 16,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    transform: `scale(${0.8 + 0.2 * ease(t, T.esign + 0.7, T.esign + 0.9)}) rotate(-4deg)`,
                    boxShadow: "0 8px 24px rgba(16, 185, 129, 0.25)",
                  }}
                >
                  <span>✓</span>
                  <span>E-SIGNED & BINDING</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Scene>

      {/* =========================================================================
          SCENE 9: THE GRAND FINALE & CTA (49.7s -> 58.0s)
          "Search. Book. Sign. Welcome home with Wohna."
      ========================================================================== */}
      <Scene from={S.finale[0]} to={S.finale[1]}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 60,
            textAlign: "center",
            zIndex: 10,
          }}
        >
          {/* Kinetic Three-Hit Punch */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 50 }}>
            {t >= T.search && (
              <div
                style={{
                  fontFamily: POPPINS,
                  fontSize: 78,
                  fontWeight: 900,
                  letterSpacing: -2,
                  color: C.blueLight,
                  textShadow: GLOW_BLUE,
                  opacity: ease(t, T.search, T.search + 0.2),
                  transform: `scale(${0.85 + 0.15 * ease(t, T.search, T.search + 0.2)})`,
                }}
              >
                01. SEARCH.
              </div>
            )}

            {t >= T.book && (
              <div
                style={{
                  fontFamily: POPPINS,
                  fontSize: 78,
                  fontWeight: 900,
                  letterSpacing: -2,
                  color: C.coral,
                  textShadow: GLOW_CORAL,
                  opacity: ease(t, T.book, T.book + 0.2),
                  transform: `scale(${0.85 + 0.15 * ease(t, T.book, T.book + 0.2)})`,
                }}
              >
                02. BOOK.
              </div>
            )}

            {t >= T.sign && (
              <div
                style={{
                  fontFamily: POPPINS,
                  fontSize: 78,
                  fontWeight: 900,
                  letterSpacing: -2,
                  color: C.green,
                  textShadow: GLOW_GREEN,
                  opacity: ease(t, T.sign, T.sign + 0.2),
                  transform: `scale(${0.85 + 0.15 * ease(t, T.sign, T.sign + 0.2)})`,
                }}
              >
                03. SIGN.
              </div>
            )}
          </div>

          {/* Grand Welcome Home Reveal (52.4s+) */}
          {t >= T.welcome - 0.2 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity: ease(t, T.welcome, T.welcome + 0.35),
                transform: `translateY(${(1 - ease(t, T.welcome, T.welcome + 0.35)) * 30}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: POPPINS,
                  fontSize: 48,
                  fontWeight: 800,
                  color: C.white,
                  marginBottom: 28,
                }}
              >
                Welcome Home.
              </div>

              <div style={{ marginBottom: 36, transform: "scale(1.2)" }}>
                <WohnaLogo size={80} />
              </div>

              <div
                style={{
                  fontFamily: JAKARTA,
                  fontSize: 26,
                  color: C.textMuted,
                  marginBottom: 44,
                }}
              >
                Rental homes online.
              </div>

              {/* Pulsing Interactive CTA Pill */}
              <div
                style={{
                  fontFamily: POPPINS,
                  fontSize: 32,
                  fontWeight: 800,
                  padding: "22px 64px",
                  borderRadius: 999,
                  background: "linear-gradient(135deg, #1e4fcc 0%, #bb192c 100%)",
                  color: C.white,
                  boxShadow: "0 20px 60px rgba(30, 79, 204, 0.6), 0 0 40px rgba(187, 25, 44, 0.4)",
                  border: "2px solid rgba(255,255,255,0.45)",
                  transform: `scale(${1 + 0.04 * Math.sin(t * 4)})`,
                }}
              >
                Visit wohna.eu →
              </div>
            </div>
          )}
        </div>
      </Scene>

      {/* =========================================================================
          AUDIO & SOUND DESIGN TRACKS (58.0 Seconds)
      ========================================================================== */}
      {/* 1. Voiceover (Azure TTS - Andrew Multilingual) */}
      <Sequence from={0} durationInFrames={PROMO_SECONDS * 30}>
        <Audio src={staticFile(VO_AUDIO)} volume={1.0} />
      </Sequence>

      {/* 2. Custom Background Music (58.5s Electronic SaaS Soundtrack) */}
      <Sequence from={0} durationInFrames={PROMO_SECONDS * 30}>
        <Audio src={staticFile(MUSIC_AUDIO)} volume={musicVolume} />
      </Sequence>

      {/* 3. Synchronized Precision SFX */}
      {/* Drop Hit on "Meet Wohna" */}
      <Sequence from={Math.round(T.meet * 30)} durationInFrames={60}>
        <Audio src={staticFile(SFX_HIT)} volume={0.85} />
      </Sequence>

      {/* Whoosh entering categories */}
      <Sequence from={Math.round(T.explore * 30)} durationInFrames={30}>
        <Audio src={staticFile(SFX_WHOOSH)} volume={0.5} />
      </Sequence>

      {/* Click on student rooms filter */}
      <Sequence from={Math.round(T.student * 30)} durationInFrames={20}>
        <Audio src={staticFile(SFX_CLICK)} volume={0.65} />
      </Sequence>

      {/* Bell on verified student listing */}
      <Sequence from={Math.round(T.rooms * 30)} durationInFrames={30}>
        <Audio src={staticFile(SFX_BELL)} volume={0.55} />
      </Sequence>

      {/* Verification protocol pops */}
      <Sequence from={Math.round((T.every + 0.2) * 30)} durationInFrames={20}>
        <Audio src={staticFile(SFX_POP_SM)} volume={0.6} />
      </Sequence>
      <Sequence from={Math.round(T.transparent * 30)} durationInFrames={20}>
        <Audio src={staticFile(SFX_POP_SM)} volume={0.6} />
      </Sequence>
      <Sequence from={Math.round(T.guaranteed * 30)} durationInFrames={25}>
        <Audio src={staticFile(SFX_SPARKLE)} volume={0.6} />
      </Sequence>

      {/* Message pop in chat */}
      <Sequence from={Math.round(T.chat * 30)} durationInFrames={20}>
        <Audio src={staticFile(SFX_POP)} volume={0.65} />
      </Sequence>

      {/* Click locking reservation */}
      <Sequence from={Math.round(T.reservation * 30)} durationInFrames={25}>
        <Audio src={staticFile(SFX_CLICK)} volume={0.7} />
      </Sequence>

      {/* Sparkle on reservation success */}
      <Sequence from={Math.round((T.reservation + 0.25) * 30)} durationInFrames={40}>
        <Audio src={staticFile(SFX_SPARKLE)} volume={0.65} />
      </Sequence>

      {/* Escrow coins / vault sound on Protected Payments */}
      <Sequence from={Math.round(T.deposit * 30)} durationInFrames={40}>
        <Audio src={staticFile(SFX_COINS)} volume={0.7} />
      </Sequence>

      {/* Signature completion chime */}
      <Sequence from={Math.round((T.esign + 0.7) * 30)} durationInFrames={30}>
        <Audio src={staticFile(SFX_BELL)} volume={0.6} />
      </Sequence>

      {/* Final punch hits on Search, Book, Sign */}
      <Sequence from={Math.round(T.search * 30)} durationInFrames={25}>
        <Audio src={staticFile(SFX_POP)} volume={0.75} />
      </Sequence>
      <Sequence from={Math.round(T.book * 30)} durationInFrames={25}>
        <Audio src={staticFile(SFX_POP)} volume={0.75} />
      </Sequence>
      <Sequence from={Math.round(T.sign * 30)} durationInFrames={25}>
        <Audio src={staticFile(SFX_POP)} volume={0.75} />
      </Sequence>
      <Sequence from={Math.round(T.wohna2 * 30)} durationInFrames={60}>
        <Audio src={staticFile(SFX_HIT)} volume={0.75} />
      </Sequence>
    </AbsoluteFill>
  );
};
