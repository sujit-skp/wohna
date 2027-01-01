import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  HEAD,
  UI,
  C,
  W,
  WE,
  TOTAL,
  OUT,
  IN,
  lerp,
  pop,
  Shake,
  Glitch,
  ColorFilters,
  Flash,
  Grain,
  Blobs,
  Rise,
  Cursor,
  Ripple,
  Burst,
  Ring,
  Mark,
  Wordmark,
  Phone,
  Check,
  Chip,
  Eyebrow,
} from "./kit";

// ==========================================
// SCENE 1: THE DEPOSIT WARNING / HOOK (0 - 192)
// ==========================================
const Scene1Hook: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [0, 8, 178, 192], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardPop = pop(f, 8, { damping: 14, stiffness: 180 });
  const pulseWarning = Math.sin(f * 0.2) * 0.08 + 1;
  const shakeHits = [10, 45, 99, 137];

  // Moving to Vienna stage (f >= 95)
  const viennaProgress = lerp(f, 95, 115, 0, 1);

  return (
    <Shake hits={shakeHits} amp={18} len={12}>
      <AbsoluteFill
        style={{
          opacity,
          backgroundColor: C.night,
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        {/* Urgent red/dark blue ambient radial gradients */}
        <div
          style={{
            position: "absolute",
            width: 1200,
            height: 1200,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(239, 68, 68, 0.28) 0%, rgba(15, 27, 77, 0.4) 60%, transparent 80%)`,
            transform: `scale(${pulseWarning})`,
            filter: "blur(90px)",
          }}
        />

        {/* Top Tag */}
        <div
          style={{
            position: "absolute",
            top: 140,
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "16px 36px",
            background: "rgba(239, 68, 68, 0.18)",
            border: "1.5px solid rgba(239, 68, 68, 0.45)",
            borderRadius: 999,
            transform: `scale(${cardPop})`,
          }}
        >
          <span
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              backgroundColor: C.red,
              boxShadow: "0 0 16px #ef4444",
            }}
          />
          <span
            style={{
              fontFamily: UI,
              fontWeight: 700,
              fontSize: 28,
              letterSpacing: "0.15em",
              color: "#fca5a5",
              textTransform: "uppercase",
            }}
          >
            Vienna Rental Alert
          </span>
        </div>

        {/* Center Warning Card */}
        {viennaProgress < 0.95 && (
          <div
            style={{
              position: "absolute",
              width: 880,
              padding: "60px 48px",
              borderRadius: 48,
              background:
                "linear-gradient(180deg, rgba(30, 27, 75, 0.8) 0%, rgba(15, 23, 42, 0.95) 100%)",
              border: "2px solid rgba(239, 68, 68, 0.4)",
              boxShadow: "0 40px 100px rgba(0,0,0,0.7), 0 0 60px rgba(239,68,68,0.2)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `scale(${cardPop})`,
              opacity: 1 - viennaProgress,
            }}
          >
            {/* Caution Icon */}
            <div
              style={{
                width: 110,
                height: 110,
                borderRadius: "50%",
                background: "rgba(239, 68, 68, 0.2)",
                border: "2px solid #ef4444",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 32,
              }}
            >
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Euro Amount High Risk */}
            <div
              style={{
                fontFamily: HEAD,
                fontWeight: 900,
                fontSize: 92,
                color: "#ffffff",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                marginBottom: 16,
              }}
            >
              €2,000 DEPOSIT
            </div>

            <div
              style={{
                fontFamily: UI,
                fontWeight: 600,
                fontSize: 34,
                color: "#f87171",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 36,
              }}
            >
              ⚠️ WIRE TRANSFER RISK
            </div>

            {/* Simulated Scam Wire transfer row */}
            <div
              style={{
                width: "100%",
                padding: "24px 32px",
                background: "rgba(0, 0, 0, 0.4)",
                borderRadius: 24,
                border: "1px dashed rgba(239, 68, 68, 0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ textAlign: "left" }}>
                <div style={{ fontFamily: UI, fontSize: 22, color: "#94a3b8" }}>Recipient</div>
                <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: "#f1f5f9" }}>
                  Unknown Landlord IBAN
                </div>
              </div>
              <div
                style={{
                  padding: "10px 20px",
                  borderRadius: 12,
                  background: C.red,
                  color: "#fff",
                  fontFamily: UI,
                  fontWeight: 800,
                  fontSize: 22,
                }}
              >
                UNVERIFIED
              </div>
            </div>
          </div>
        )}

        {/* Vienna Transition Card (f >= 95) */}
        {viennaProgress > 0.05 && (
          <div
            style={{
              position: "absolute",
              width: 900,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `scale(${pop(f, 98)}) translateY(${lerp(viennaProgress, 0, 1, 80, 0)}px)`,
              opacity: viennaProgress,
            }}
          >
            <div
              style={{
                fontFamily: UI,
                fontWeight: 700,
                fontSize: 38,
                color: "#60a5fa",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              🇦🇹 Moving to Vienna?
            </div>
            <div
              style={{
                fontFamily: HEAD,
                fontWeight: 900,
                fontSize: 78,
                color: "#ffffff",
                textAlign: "center",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              How do you stop <br />
              <span style={{ color: C.coral }}>losing money?</span>
            </div>
          </div>
        )}

        {/* Spoken Kinetic Subtitle Bar */}
        <div
          style={{
            position: "absolute",
            bottom: 120,
            width: 920,
            textAlign: "center",
            padding: "24px 32px",
            background: "rgba(15, 23, 42, 0.75)",
            backdropFilter: "blur(20px)",
            borderRadius: 30,
            border: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          {f < 95 ? (
            <Rise
              text="Never wire your 2,000 euro deposit before you see this."
              at={[W(0), W(1), W(2), W(3), W(4), W(5), W(6), W(7), W(8)]}
              size={36}
              color="#ffffff"
              highlight={{ "2,000": C.coral, deposit: C.coral, Never: "#ef4444" }}
            />
          ) : (
            <Rise
              text="Moving to Vienna? How do you stop losing money?"
              at={[W(9), W(10), W(11), W(12), W(13), W(14), W(15), W(16), W(17)]}
              size={36}
              color="#ffffff"
              highlight={{ Vienna: "#60a5fa", losing: C.coral, money: C.coral }}
            />
          )}
        </div>
      </AbsoluteFill>
    </Shake>
  );
};

// ==========================================
// SCENE 2: THE RENTAL NIGHTMARE (185 - 364)
// ==========================================
const Scene2Nightmare: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [185, 195, 354, 364], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const card1Pop = pop(f, W(18), { damping: 14, stiffness: 190 });
  const card2Pop = pop(f, W(20), { damping: 14, stiffness: 190 });
  const card3Pop = pop(f, W(24), { damping: 14, stiffness: 190 });

  const glitchHits = [W(18), W(20), W(24), 335, 350];
  const shakeHits = [W(18), W(20), W(24), 340, 358];

  return (
    <Glitch at={glitchHits} len={6}>
      <Shake hits={shakeHits} amp={22} len={10}>
        <AbsoluteFill
          style={{
            opacity,
            backgroundColor: "#070a18",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {/* Pulsing red danger glow */}
          <div
            style={{
              position: "absolute",
              width: 1100,
              height: 1100,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(239, 68, 68, 0.22) 0%, transparent 70%)",
              filter: "blur(100px)",
            }}
          />

          {/* Section Eyebrow */}
          <div
            style={{
              position: "absolute",
              top: 140,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span style={{ fontSize: 32 }}>❌</span>
            <span
              style={{
                fontFamily: UI,
                fontWeight: 700,
                fontSize: 32,
                color: "#f87171",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              The Austrian Rental Traps
            </span>
          </div>

          {/* Card 1: Sketchy Listings */}
          <div
            style={{
              position: "absolute",
              top: 290,
              width: 860,
              padding: "32px 40px",
              background: "rgba(24, 24, 38, 0.95)",
              border: "2px solid rgba(239, 68, 68, 0.6)",
              borderRadius: 36,
              boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
              display: "flex",
              alignItems: "center",
              gap: 32,
              transform: `scale(${card1Pop}) translateX(${lerp(f, W(18), W(18) + 12, -40, 0)}px)`,
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: 24,
                background: "rgba(239, 68, 68, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 44,
              }}
            >
              🏚️
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: HEAD,
                  fontWeight: 800,
                  fontSize: 40,
                  color: "#ffffff",
                  marginBottom: 8,
                }}
              >
                Sketchy Listings
              </div>
              <div style={{ fontFamily: UI, fontSize: 24, color: "#fca5a5" }}>
                Fake addresses, stolen photos & ghost flats
              </div>
            </div>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 14,
                backgroundColor: C.red,
                color: "#fff",
                fontFamily: UI,
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: "0.08em",
              }}
            >
              FAKE
            </div>
          </div>

          {/* Card 2: Strangers Asking for Money */}
          <div
            style={{
              position: "absolute",
              top: 520,
              width: 860,
              padding: "32px 40px",
              background: "rgba(24, 24, 38, 0.95)",
              border: "2px solid rgba(255, 90, 87, 0.6)",
              borderRadius: 36,
              boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
              display: "flex",
              alignItems: "center",
              gap: 32,
              transform: `scale(${card2Pop}) translateX(${lerp(f, W(20), W(20) + 12, 40, 0)}px)`,
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: 24,
                background: "rgba(255, 90, 87, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 44,
              }}
            >
              💸
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: HEAD,
                  fontWeight: 800,
                  fontSize: 40,
                  color: "#ffffff",
                  marginBottom: 8,
                }}
              >
                Strangers Demanding Cash
              </div>
              <div style={{ fontFamily: UI, fontSize: 24, color: "#fed7aa" }}>
                "Wire deposit via Western Union before viewing"
              </div>
            </div>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 14,
                backgroundColor: C.coral,
                color: "#fff",
                fontFamily: UI,
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: "0.08em",
              }}
            >
              DANGER
            </div>
          </div>

          {/* Card 3: Contracts You Can't Even Read */}
          <div
            style={{
              position: "absolute",
              top: 750,
              width: 860,
              padding: "32px 40px",
              background: "rgba(24, 24, 38, 0.95)",
              border: "2px solid rgba(250, 204, 21, 0.6)",
              borderRadius: 36,
              boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
              display: "flex",
              alignItems: "center",
              gap: 32,
              transform: `scale(${card3Pop}) translateY(${lerp(f, W(24), W(24) + 12, 30, 0)}px)`,
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: 24,
                background: "rgba(250, 204, 21, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 44,
              }}
            >
              📄
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: HEAD,
                  fontWeight: 800,
                  fontSize: 40,
                  color: "#ffffff",
                  marginBottom: 8,
                }}
              >
                Unreadable Contracts
              </div>
              <div style={{ fontFamily: UI, fontSize: 24, color: "#fef08a" }}>
                Complex 20-page legal German fine print
              </div>
            </div>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 14,
                backgroundColor: "#ca8a04",
                color: "#fff",
                fontFamily: UI,
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: "0.08em",
              }}
            >
              TRAP
            </div>
          </div>

          {/* Spoken Kinetic Subtitle Bar */}
          <div
            style={{
              position: "absolute",
              bottom: 120,
              width: 920,
              textAlign: "center",
              padding: "24px 32px",
              background: "rgba(15, 23, 42, 0.8)",
              backdropFilter: "blur(20px)",
              borderRadius: 30,
              border: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            <Rise
              text="Sketchy listings. Strangers asking for money. Contracts you can't even read."
              at={[
                W(18),
                W(19),
                W(20),
                W(21),
                W(22),
                W(23),
                W(24),
                W(25),
                W(26),
                W(27),
                W(28),
              ]}
              size={34}
              color="#ffffff"
              highlight={{ Sketchy: C.red, money: C.coral, read: "#facc15" }}
            />
          </div>
        </AbsoluteFill>
      </Shake>
    </Glitch>
  );
};

// ==========================================
// SCENE 3: THE BEAT DROP & "MEET WOHNA" (360 - 505)
// ==========================================
const Scene3Drop: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [360, 366, 492, 505], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dropFrame = W(29); // 364
  const markPop = pop(f, dropFrame, { damping: 11, stiffness: 210, mass: 0.6 });
  const textPop = pop(f, dropFrame + 6, { damping: 13, stiffness: 180 });
  const pill1Pop = pop(f, W(31), { damping: 13, stiffness: 180 });
  const pill2Pop = pop(f, W(32), { damping: 13, stiffness: 180 });
  const pill3Pop = pop(f, W(34), { damping: 13, stiffness: 180 });

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#f8fafd",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Flash & Particle Ring Burst on the beat drop */}
      <Flash at={dropFrame} len={10} color="#ffffff" peak={1} />
      <Burst x={540} y={700} at={dropFrame} dist={500} len={32} />
      <Ring x={540} y={700} at={dropFrame} color={C.blue} size={1100} len={28} width={20} />
      <Blobs colors={[C.blue, C.coral, "#38bdf8"]} opacity={0.25} />

      {/* Eyebrow */}
      <div
        style={{
          position: "absolute",
          top: 170,
          transform: `scale(${textPop})`,
        }}
      >
        <Eyebrow color={C.blue} size={32}>
          The New Standard For Living in Vienna
        </Eyebrow>
      </div>

      {/* Hero Logo Mark & Brand Wordmark */}
      <div
        style={{
          position: "absolute",
          top: 260,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${markPop})`,
        }}
      >
        <div
          style={{
            width: 240,
            height: 240,
            borderRadius: 60,
            background: "#ffffff",
            boxShadow: "0 30px 80px rgba(51, 78, 172, 0.22), 0 0 0 1px rgba(51, 78, 172, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 30,
          }}
        >
          <Mark size={175} />
        </div>

        <Wordmark size={104} color={C.navy} />

        <div
          style={{
            fontFamily: HEAD,
            fontWeight: 800,
            fontSize: 52,
            color: C.coral,
            letterSpacing: "-0.01em",
            marginTop: 12,
          }}
        >
          Meet Wohna.
        </div>
      </div>

      {/* The 3 Core Pillars: Search • Book • Sign */}
      <div
        style={{
          position: "absolute",
          top: 860,
          display: "flex",
          gap: 22,
          justifyContent: "center",
          width: 940,
        }}
      >
        <div style={{ transform: `scale(${pill1Pop})` }}>
          <Chip bg="#ffffff" color={C.navy} size={34}>
            <span style={{ fontSize: 32 }}>🔍</span> Search
          </Chip>
        </div>
        <div style={{ transform: `scale(${pill2Pop})` }}>
          <Chip bg="#ffffff" color={C.navy} size={34}>
            <span style={{ fontSize: 32 }}>📅</span> Book
          </Chip>
        </div>
        <div style={{ transform: `scale(${pill3Pop})` }}>
          <Chip bg="#ffffff" color={C.navy} size={34}>
            <span style={{ fontSize: 32 }}>✍️</span> Sign
          </Chip>
        </div>
      </div>

      {/* Punchline Card */}
      <div
        style={{
          position: "absolute",
          top: 1000,
          width: 860,
          padding: "36px 40px",
          background: "linear-gradient(135deg, rgba(30, 79, 204, 0.08) 0%, rgba(255, 90, 87, 0.08) 100%)",
          borderRadius: 36,
          border: "2px solid rgba(30, 79, 204, 0.18)",
          textAlign: "center",
          transform: `scale(${pop(f, W(36))})`,
        }}
      >
        <div
          style={{
            fontFamily: HEAD,
            fontWeight: 800,
            fontSize: 44,
            color: C.navy,
            letterSpacing: "-0.02em",
          }}
        >
          Rental homes online.
        </div>
        <div
          style={{
            fontFamily: UI,
            fontWeight: 600,
            fontSize: 26,
            color: C.blue,
            marginTop: 8,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          100% Digital • Fast & Transparent
        </div>
      </div>

      {/* Spoken Kinetic Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: 920,
          textAlign: "center",
          padding: "24px 32px",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          borderRadius: 30,
          boxShadow: "0 20px 50px rgba(15, 27, 77, 0.08)",
          border: "1px solid rgba(51, 78, 172, 0.12)",
        }}
      >
        <Rise
          text="Search, book and sign rental homes, entirely online."
          at={[W(31), W(32), W(33), W(34), W(35), W(36), W(37), W(38)]}
          size={36}
          color={C.ink}
          highlight={{ Search: C.blue, book: C.coral, sign: C.green, online: C.blue }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 4: VIENNA SEARCH & MAP (495 - 590)
// ==========================================
const Scene4ViennaSearch: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [495, 505, 578, 590], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const searchPop = pop(f, W(39), { damping: 14, stiffness: 180 });
  const mapPop = pop(f, W(40), { damping: 14, stiffness: 170 });
  const pin1 = pop(f, W(41));
  const pin2 = pop(f, W(42));
  const pin3 = pop(f, W(43));

  // Cursor movement
  const cursorX = lerp(f, 515, 550, 800, 540);
  const cursorY = lerp(f, 515, 550, 750, 390);
  const isClick = f >= 548 && f <= 560;

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#f5f7fc",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <Blobs colors={["#93c5fd", "#fed7aa", "#a7f3d0"]} opacity={0.3} />

      {/* Eyebrow */}
      <div style={{ position: "absolute", top: 160 }}>
        <Eyebrow color={C.blue} size={30}>
          EXPLORE THE CITY OF VIENNA
        </Eyebrow>
      </div>

      <div
        style={{
          position: "absolute",
          top: 220,
          fontFamily: HEAD,
          fontWeight: 900,
          fontSize: 64,
          color: C.navy,
          textAlign: "center",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        Search Verified Homes <br />
        <span style={{ color: C.blue }}>Across Vienna</span>
      </div>

      {/* Interactive Search Bar Mock */}
      <div
        style={{
          position: "absolute",
          top: 390,
          width: 860,
          height: 94,
          borderRadius: 47,
          background: "#ffffff",
          boxShadow: "0 24px 60px rgba(15, 27, 77, 0.12)",
          border: isClick ? `3px solid ${C.blue}` : "1.5px solid rgba(30, 79, 204, 0.15)",
          display: "flex",
          alignItems: "center",
          padding: "0 36px",
          gap: 20,
          transform: `scale(${searchPop})`,
        }}
      >
        <span style={{ fontSize: 36 }}>🔍</span>
        <div style={{ flex: 1, fontFamily: UI, fontSize: 32, fontWeight: 600, color: C.ink }}>
          Vienna, Austria
        </div>
        <div
          style={{
            padding: "14px 28px",
            background: C.blue,
            borderRadius: 30,
            color: "#fff",
            fontFamily: UI,
            fontWeight: 700,
            fontSize: 24,
          }}
        >
          240+ STAYS
        </div>
      </div>

      {/* Map Card Mockup with Official Hero/How-find Image */}
      <div
        style={{
          position: "absolute",
          top: 540,
          width: 880,
          height: 680,
          borderRadius: 44,
          overflow: "hidden",
          boxShadow: "0 35px 80px rgba(15, 27, 77, 0.16)",
          border: "2px solid #ffffff",
          transform: `scale(${mapPop})`,
        }}
      >
        <Img
          src={staticFile("img/how-find.webp")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.92)",
          }}
        />

        {/* Vienna District Pins Floating Over Image */}
        <div
          style={{
            position: "absolute",
            top: 140,
            left: 120,
            transform: `scale(${pin1})`,
          }}
        >
          <Chip bg={C.blue} color="#ffffff" size={26}>
            📍 1010 Innere Stadt • €950
          </Chip>
        </div>

        <div
          style={{
            position: "absolute",
            top: 280,
            right: 90,
            transform: `scale(${pin2})`,
          }}
        >
          <Chip bg="#ffffff" color={C.navy} size={26}>
            📍 1020 Leopoldstadt • €650
          </Chip>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 120,
            left: 200,
            transform: `scale(${pin3})`,
          }}
        >
          <Chip bg={C.coral} color="#ffffff" size={26}>
            📍 1090 Alsergrund • €780
          </Chip>
        </div>
      </div>

      {/* Cursor & Click Ripple */}
      {f >= 515 && f <= 570 && (
        <>
          <Cursor x={cursorX} y={cursorY} press={isClick ? 1 : 0} />
          {f >= 550 && <Ripple x={cursorX} y={cursorY} at={550} color={C.blue} size={200} />}
        </>
      )}

      {/* Spoken Kinetic Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: 920,
          textAlign: "center",
          padding: "24px 32px",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          borderRadius: 30,
          boxShadow: "0 20px 50px rgba(15, 27, 77, 0.08)",
          border: "1px solid rgba(51, 78, 172, 0.12)",
        }}
      >
        <Rise
          text="Search verified homes across Vienna."
          at={[W(39), W(40), W(41), W(42), W(43)]}
          size={38}
          color={C.ink}
          highlight={{ verified: C.green, Vienna: C.blue }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 5: 3 WAYS TO STAY (585 - 760)
// ==========================================
const Scene5ThreeWays: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [585, 592, 748, 760], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const currentCategory = f < 628 ? 0 : f < 675 ? 1 : 2;

  const cardPop = pop(
    f,
    currentCategory === 0 ? W(44) : currentCategory === 1 ? W(46) : W(48),
    { damping: 14, stiffness: 180 }
  );

  const categories = [
    {
      title: "Student Rooms",
      price: "From €420 / month",
      perks: "Furnished • High-Speed Wi-Fi • Close to Campus",
      img: "img/stay-student.webp",
      tagColor: C.coral,
      tagText: "STUDENT SPECIAL",
    },
    {
      title: "Furnished Studios",
      price: "From €850 / month",
      perks: "Modern Kitchen • Washer • Private Balcony",
      img: "img/stay-homes.webp",
      tagColor: C.blue,
      tagText: "MOST POPULAR",
    },
    {
      title: "Business Stays",
      price: "From €1,200 / month",
      perks: "Serviced • Desk Setup • Flexible Monthly Terms",
      img: "img/stay-business.webp",
      tagColor: C.navy,
      tagText: "PREMIUM BUSINESS",
    },
  ];

  const cat = categories[currentCategory];

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#f7f9fd",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <Blobs colors={[C.blue, C.coral, "#fed7aa"]} opacity={0.2} />

      {/* Eyebrow */}
      <div style={{ position: "absolute", top: 150 }}>
        <Eyebrow color={C.coral} size={30}>
          WAYS TO STAY
        </Eyebrow>
      </div>

      <div
        style={{
          position: "absolute",
          top: 210,
          fontFamily: HEAD,
          fontWeight: 900,
          fontSize: 64,
          color: C.navy,
          textAlign: "center",
          letterSpacing: "-0.02em",
        }}
      >
        Every Lifestyle Covered
      </div>

      {/* 3 Step Pill Tracker */}
      <div
        style={{
          position: "absolute",
          top: 310,
          display: "flex",
          gap: 16,
        }}
      >
        {categories.map((c, idx) => (
          <div
            key={idx}
            style={{
              padding: "12px 28px",
              borderRadius: 24,
              background: idx === currentCategory ? C.blue : "#e2e8f0",
              color: idx === currentCategory ? "#ffffff" : "#64748b",
              fontFamily: UI,
              fontWeight: 700,
              fontSize: 22,
            }}
          >
            {c.title}
          </div>
        ))}
      </div>

      {/* Hero Category Card */}
      <div
        style={{
          position: "absolute",
          top: 400,
          width: 880,
          height: 840,
          borderRadius: 48,
          overflow: "hidden",
          background: "#ffffff",
          boxShadow: "0 40px 90px rgba(15, 27, 77, 0.16)",
          border: "2px solid rgba(51, 78, 172, 0.1)",
          display: "flex",
          flexDirection: "column",
          transform: `scale(${cardPop})`,
        }}
      >
        {/* Real Wohna Webp Image */}
        <div style={{ width: "100%", height: 530, position: "relative", overflow: "hidden" }}>
          <Img
            src={staticFile(cat.img)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Badge */}
          <div style={{ position: "absolute", top: 32, left: 32 }}>
            <div
              style={{
                padding: "12px 26px",
                borderRadius: 20,
                background: cat.tagColor,
                color: "#ffffff",
                fontFamily: UI,
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: "0.1em",
                boxShadow: "0 10px 24px rgba(0,0,0,0.25)",
              }}
            >
              {cat.tagText}
            </div>
          </div>
          {/* Verified Stamp */}
          <div style={{ position: "absolute", top: 32, right: 32 }}>
            <Chip bg="#ffffff" color={C.green} size={22}>
              <Check size={26} color="#ffffff" bg={C.green} /> Wohna Verified
            </Chip>
          </div>
        </div>

        {/* Info Footer */}
        <div
          style={{
            flex: 1,
            padding: "36px 44px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#ffffff",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: HEAD,
                fontWeight: 800,
                fontSize: 46,
                color: C.navy,
                marginBottom: 10,
              }}
            >
              {cat.title}
            </div>
            <div style={{ fontFamily: UI, fontSize: 26, color: "#64748b", fontWeight: 500 }}>
              {cat.perks}
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontFamily: HEAD,
                fontWeight: 900,
                fontSize: 42,
                color: C.coral,
                lineHeight: 1,
              }}
            >
              {cat.price}
            </div>
            <div
              style={{
                fontFamily: UI,
                fontSize: 20,
                color: "#94a3b8",
                fontWeight: 600,
                marginTop: 6,
              }}
            >
              All Utilities Included
            </div>
          </div>
        </div>
      </div>

      {/* Spoken Kinetic Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: 920,
          textAlign: "center",
          padding: "24px 32px",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          borderRadius: 30,
          boxShadow: "0 20px 50px rgba(15, 27, 77, 0.08)",
          border: "1px solid rgba(51, 78, 172, 0.12)",
        }}
      >
        <Rise
          text="Student rooms. Furnished studios. Business stays with flexible terms."
          at={[
            W(44),
            W(45),
            W(46),
            W(47),
            W(48),
            W(49),
            W(50),
            W(51),
            W(52),
          ]}
          size={34}
          color={C.ink}
          highlight={{ Student: C.coral, studios: C.blue, Business: C.navy, flexible: C.green }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 6: VERIFIED LISTINGS & EXTRA CHECKS (755 - 900)
// ==========================================
const Scene6VerifiedChecks: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [755, 764, 888, 900], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePop = pop(f, W(53), { damping: 12, stiffness: 190 });
  const check1Pop = pop(f, W(53) + 12);
  const check2Pop = pop(f, W(57));
  const check3Pop = pop(f, W(61));

  // Laser scanner beam animation
  const scanY = lerp(f, 765, 830, 420, 920);

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#f4f7fd",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <Blobs colors={[C.green, C.blue, "#a7f3d0"]} opacity={0.25} />

      {/* Eyebrow */}
      <div style={{ position: "absolute", top: 150 }}>
        <Eyebrow color={C.green} size={30}>
          ZERO FRAUD • 100% PEACE OF MIND
        </Eyebrow>
      </div>

      <div
        style={{
          position: "absolute",
          top: 210,
          fontFamily: HEAD,
          fontWeight: 900,
          fontSize: 66,
          color: C.navy,
          textAlign: "center",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        Verified Listings Get <br />
        <span style={{ color: C.green }}>Extra Checks</span>
      </div>

      {/* Main Apartment Card being scanned */}
      <div
        style={{
          position: "absolute",
          top: 390,
          width: 880,
          height: 520,
          borderRadius: 44,
          overflow: "hidden",
          boxShadow: "0 35px 80px rgba(15, 27, 77, 0.16)",
          border: "2px solid #ffffff",
          transform: `scale(${badgePop})`,
        }}
      >
        <Img
          src={staticFile("img/interior.webp")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        {/* Laser Scanning Grid Line */}
        {f >= 765 && f <= 840 && (
          <div
            style={{
              position: "absolute",
              top: scanY - 390,
              left: 0,
              right: 0,
              height: 4,
              backgroundColor: C.green,
              boxShadow: "0 0 25px 8px #10b981",
            }}
          />
        )}

        {/* Top Verified Shield */}
        <div style={{ position: "absolute", top: 28, left: 28 }}>
          <Chip bg="#ffffff" color={C.green} size={28}>
            <Check size={36} color="#ffffff" bg={C.green} /> Wohna Verified Partner
          </Chip>
        </div>
      </div>

      {/* 3 Verification Check Pills Stacking Below */}
      <div
        style={{
          position: "absolute",
          top: 950,
          width: 880,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {/* Check 1 */}
        <div
          style={{
            padding: "24px 32px",
            background: "#ffffff",
            borderRadius: 28,
            boxShadow: "0 15px 40px rgba(15, 27, 77, 0.08)",
            border: "1.5px solid rgba(16, 185, 129, 0.2)",
            display: "flex",
            alignItems: "center",
            gap: 24,
            transform: `scale(${check1Pop})`,
          }}
        >
          <Check size={48} color="#ffffff" bg={C.green} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, color: C.navy }}>
              Landlord Identity & Ownership Vetted
            </div>
            <div style={{ fontFamily: UI, fontSize: 22, color: "#64748b" }}>
              Austrian Land Registry (Grundbuch) confirmation
            </div>
          </div>
        </div>

        {/* Check 2 */}
        <div
          style={{
            padding: "24px 32px",
            background: "#ffffff",
            borderRadius: 28,
            boxShadow: "0 15px 40px rgba(15, 27, 77, 0.08)",
            border: "1.5px solid rgba(16, 185, 129, 0.2)",
            display: "flex",
            alignItems: "center",
            gap: 24,
            transform: `scale(${check2Pop})`,
          }}
        >
          <Check size={48} color="#ffffff" bg={C.green} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, color: C.navy }}>
              Physical Inspection & Real Photos
            </div>
            <div style={{ fontFamily: UI, fontSize: 22, color: "#64748b" }}>
              100% matched to current condition
            </div>
          </div>
        </div>

        {/* Check 3 */}
        <div
          style={{
            padding: "24px 32px",
            background: "#ffffff",
            borderRadius: 28,
            boxShadow: "0 15px 40px rgba(15, 27, 77, 0.08)",
            border: "1.5px solid rgba(16, 185, 129, 0.2)",
            display: "flex",
            alignItems: "center",
            gap: 24,
            transform: `scale(${check3Pop})`,
          }}
        >
          <Check size={48} color="#ffffff" bg={C.green} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, color: C.navy }}>
              Transparent Pricing & Fees
            </div>
            <div style={{ fontFamily: UI, fontSize: 22, color: "#64748b" }}>
              Zero surprise hidden broker commissions
            </div>
          </div>
        </div>
      </div>

      {/* Spoken Kinetic Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: 920,
          textAlign: "center",
          padding: "24px 32px",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          borderRadius: 30,
          boxShadow: "0 20px 50px rgba(15, 27, 77, 0.08)",
          border: "1px solid rgba(51, 78, 172, 0.12)",
        }}
      >
        <Rise
          text="Verified listings get extra checks, so you can trust what you see."
          at={[
            W(53),
            W(54),
            W(55),
            W(56),
            W(57),
            W(58),
            W(59),
            W(60),
            W(61),
            W(62),
            W(63),
            W(64),
          ]}
          size={32}
          color={C.ink}
          highlight={{ Verified: C.green, checks: C.green, trust: C.blue }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 7: DIRECT PROVIDER CHAT & SAFE BOOKING (895 - 1070)
// ==========================================
const Scene7ChatAndBook: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [895, 902, 1058, 1070], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const chatPop = pop(f, W(65), { damping: 14, stiffness: 180 });
  const msg1Pop = pop(f, W(68), { damping: 14, stiffness: 190 });
  const msg2Pop = pop(f, W(72), { damping: 14, stiffness: 190 });
  const bookCardPop = pop(f, W(76), { damping: 13, stiffness: 180 });

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#f6f8fc",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <Blobs colors={[C.blue, "#60a5fa", C.green]} opacity={0.2} />

      {/* Eyebrow */}
      <div style={{ position: "absolute", top: 150 }}>
        <Eyebrow color={C.blue} size={30}>
          DIRECT COMMUNICATION
        </Eyebrow>
      </div>

      <div
        style={{
          position: "absolute",
          top: 210,
          fontFamily: HEAD,
          fontWeight: 900,
          fontSize: 64,
          color: C.navy,
          textAlign: "center",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        Chat With The Provider <br />
        <span style={{ color: C.blue }}>Securely In-App</span>
      </div>

      {/* Phone Mockup with Interactive Chat UI */}
      <div
        style={{
          position: "absolute",
          top: 360,
          transform: `scale(${chatPop})`,
        }}
      >
        <Phone style={{ position: "relative" }}>
          {/* In-Phone Header */}
          <div
            style={{
              padding: "70px 24px 20px",
              background: "#ffffff",
              borderBottom: "1px solid #e2e8f0",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: C.blue,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: UI,
                fontWeight: 700,
                fontSize: 24,
              }}
            >
              AM
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 24, color: C.navy }}>
                Anna Müller (Host)
              </div>
              <div style={{ fontFamily: UI, fontSize: 18, color: C.green, fontWeight: 600 }}>
                ● Active now • Verified Owner
              </div>
            </div>
          </div>

          {/* Chat Messages Body */}
          <div style={{ padding: "30px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Outgoing Message */}
            <div
              style={{
                alignSelf: "flex-end",
                maxWidth: "80%",
                padding: "20px 26px",
                borderRadius: "26px 26px 4px 26px",
                background: C.blue,
                color: "#ffffff",
                fontFamily: UI,
                fontSize: 22,
                lineHeight: 1.3,
                transform: `scale(${msg1Pop})`,
                boxShadow: "0 10px 24px rgba(30, 79, 204, 0.2)",
              }}
            >
              Hi Anna! I'm moving to Vienna on Sept 1st. Is your 1020 studio available?
            </div>

            {/* Incoming Message */}
            <div
              style={{
                alignSelf: "flex-start",
                maxWidth: "82%",
                padding: "20px 26px",
                borderRadius: "26px 26px 26px 4px",
                background: "#f1f5f9",
                color: C.navy,
                fontFamily: UI,
                fontSize: 22,
                lineHeight: 1.3,
                transform: `scale(${msg2Pop})`,
              }}
            >
              Servus! Yes, it is fully cleaned and ready. I just sent you the official Wohna booking
              invite!
            </div>

            {/* In-Chat Protected Booking Card */}
            <div
              style={{
                marginTop: 20,
                padding: "24px",
                borderRadius: 24,
                background: "#ffffff",
                border: "2px solid rgba(16, 185, 129, 0.4)",
                boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
                transform: `scale(${bookCardPop})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                <span style={{ fontSize: 28 }}>🛡️</span>
                <span style={{ fontFamily: UI, fontWeight: 700, fontSize: 20, color: C.green }}>
                  Protected Booking Request
                </span>
              </div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 26, color: C.navy }}>
                Studio Taborstraße, 1020 Wien
              </div>
              <div style={{ fontFamily: UI, fontSize: 18, color: "#64748b", margin: "6px 0 16px" }}>
                €780 / month • Move-in Sept 1st
              </div>
              <div
                style={{
                  width: "100%",
                  padding: "16px 0",
                  borderRadius: 16,
                  background: C.green,
                  color: "#ffffff",
                  fontFamily: UI,
                  fontWeight: 800,
                  fontSize: 22,
                  textAlign: "center",
                  boxShadow: "0 8px 20px rgba(16, 185, 129, 0.3)",
                }}
              >
                ACCEPT & RESERVE SECURELY
              </div>
            </div>
          </div>
        </Phone>
      </div>

      {/* Spoken Kinetic Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: 920,
          textAlign: "center",
          padding: "24px 32px",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          borderRadius: 30,
          boxShadow: "0 20px 50px rgba(15, 27, 77, 0.08)",
          border: "1px solid rgba(51, 78, 172, 0.12)",
        }}
      >
        <Rise
          text="Found the one? Chat with the provider directly, and secure your booking through a protected process."
          at={[
            W(65),
            W(66),
            W(67),
            W(68),
            W(69),
            W(70),
            W(71),
            W(72),
            W(73),
            W(74),
            W(75),
            W(76),
            W(77),
            W(78),
            W(79),
            W(80),
          ]}
          size={30}
          color={C.ink}
          highlight={{ Chat: C.blue, provider: C.navy, secure: C.green, protected: C.green }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 8: ESCROW PAYMENT MOVE-IN GUARANTEE (1065 - 1170)
// ==========================================
const Scene8Escrow: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [1065, 1074, 1158, 1170], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const vaultPop = pop(f, W(81), { damping: 13, stiffness: 180 });
  const checkPop = pop(f, W(86));
  const unlockProgress = lerp(f, W(86), W(86) + 20, 0, 1);

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#0d1329",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Particle bursts on payment release */}
      <Burst x={540} y={750} at={W(86)} dist={450} colors={["#fbbf24", "#34d399", "#60a5fa"]} />
      <Ring x={540} y={750} at={W(86)} color="#fbbf24" size={900} len={24} width={14} />

      {/* Ambient Gold Glow */}
      <div
        style={{
          position: "absolute",
          width: 1000,
          height: 1000,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251, 191, 36, 0.2) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      {/* Eyebrow */}
      <div style={{ position: "absolute", top: 160 }}>
        <Eyebrow color="#fbbf24" size={30}>
          100% ESCROW PROTECTION
        </Eyebrow>
      </div>

      <div
        style={{
          position: "absolute",
          top: 220,
          fontFamily: HEAD,
          fontWeight: 900,
          fontSize: 66,
          color: "#ffffff",
          textAlign: "center",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        Your Payment Is Only Released <br />
        <span style={{ color: "#34d399" }}>After Move-In</span>
      </div>

      {/* Escrow Vault Card */}
      <div
        style={{
          position: "absolute",
          top: 420,
          width: 860,
          padding: "60px 48px",
          borderRadius: 48,
          background: "linear-gradient(180deg, rgba(23, 37, 84, 0.8) 0%, rgba(15, 23, 42, 0.95) 100%)",
          border: "2px solid rgba(251, 191, 36, 0.4)",
          boxShadow: "0 40px 100px rgba(0,0,0,0.7), 0 0 50px rgba(251, 191, 36, 0.15)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${vaultPop})`,
        }}
      >
        {/* Animated Vault Shield Icon */}
        <div
          style={{
            width: 130,
            height: 130,
            borderRadius: "50%",
            background: "rgba(251, 191, 36, 0.18)",
            border: "3px solid #fbbf24",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 64,
            marginBottom: 32,
            boxShadow: "0 0 40px rgba(251, 191, 36, 0.4)",
          }}
        >
          {unlockProgress > 0.5 ? "🔓" : "🔒"}
        </div>

        <div
          style={{
            fontFamily: HEAD,
            fontWeight: 800,
            fontSize: 48,
            color: "#ffffff",
            marginBottom: 12,
            textAlign: "center",
          }}
        >
          Wohna Escrow Safeguard
        </div>

        <div
          style={{
            fontFamily: UI,
            fontSize: 26,
            color: "#94a3b8",
            textAlign: "center",
            maxWidth: 680,
            lineHeight: 1.4,
            marginBottom: 44,
          }}
        >
          Your deposit and 1st month rent remain safely held in Austrian bank escrow until you enter
          the apartment and confirm it matches.
        </div>

        {/* 3 Step Visual Progress */}
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 32px",
            background: "rgba(0, 0, 0, 0.45)",
            borderRadius: 24,
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 32 }}>💳</div>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 20, color: "#cbd5e1" }}>
              1. Booked
            </div>
          </div>
          <div style={{ width: 60, height: 2, background: "#475569" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 32 }}>🛡️</div>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 20, color: "#fbbf24" }}>
              2. Held in Escrow
            </div>
          </div>
          <div style={{ width: 60, height: 2, background: "#475569" }} />
          <div style={{ textAlign: "center", transform: `scale(${checkPop})` }}>
            <div style={{ fontSize: 32 }}>🔑</div>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 20, color: "#34d399" }}>
              3. Keys Handover
            </div>
          </div>
        </div>
      </div>

      {/* Spoken Kinetic Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: 920,
          textAlign: "center",
          padding: "24px 32px",
          background: "rgba(15, 23, 42, 0.85)",
          backdropFilter: "blur(20px)",
          borderRadius: 30,
          border: "1px solid rgba(255, 255, 255, 0.12)",
        }}
      >
        <Rise
          text="Your payment is only released after a successful move-in."
          at={[W(81), W(82), W(83), W(84), W(85), W(86), W(87), W(88), W(89)]}
          size={36}
          color="#ffffff"
          highlight={{ payment: "#fbbf24", released: "#34d399", "move-in": "#34d399" }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 9: DIGITAL CONTRACT - NO PRINTER NO PAPERWORK (1165 - 1345)
// ==========================================
const Scene9DigitalSign: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [1165, 1174, 1334, 1345], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const docPop = pop(f, W(90), { damping: 14, stiffness: 180 });
  const signProgress = lerp(f, W(93), W(93) + 24, 0, 1);
  const stampPop = pop(f, W(93) + 22, { damping: 12, stiffness: 200 });

  const noPrinterPop = pop(f, W(98), { damping: 12, stiffness: 210 });
  const noPaperworkPop = pop(f, W(100), { damping: 12, stiffness: 210 });

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#f7f9fd",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <Blobs colors={[C.blue, C.green, "#93c5fd"]} opacity={0.2} />

      {/* Eyebrow */}
      <div style={{ position: "absolute", top: 140 }}>
        <Eyebrow color={C.blue} size={30}>
          LEGAL & 100% ONLINE
        </Eyebrow>
      </div>

      <div
        style={{
          position: "absolute",
          top: 200,
          fontFamily: HEAD,
          fontWeight: 900,
          fontSize: 64,
          color: C.navy,
          textAlign: "center",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        Sign Your Rental Agreement <br />
        <span style={{ color: C.blue }}>Directly On Your Phone</span>
      </div>

      {/* Digital Rental Agreement (Mietvertrag) Mockup */}
      <div
        style={{
          position: "absolute",
          top: 360,
          width: 860,
          padding: "48px 48px 40px",
          background: "#ffffff",
          borderRadius: 40,
          boxShadow: "0 35px 90px rgba(15, 27, 77, 0.14)",
          border: "2px solid rgba(51, 78, 172, 0.12)",
          transform: `scale(${docPop})`,
        }}
      >
        {/* Document Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #f1f5f9",
            paddingBottom: 24,
            marginBottom: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Mark size={48} />
            <span style={{ fontFamily: UI, fontWeight: 800, fontSize: 26, color: C.navy }}>
              WOHNA MIETVERTRAG
            </span>
          </div>
          <div
            style={{
              padding: "8px 18px",
              borderRadius: 12,
              background: "#dcfce7",
              color: "#166534",
              fontFamily: UI,
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            AUSTRIAN LAW COMPLIANT
          </div>
        </div>

        {/* Contract Dummy Lines */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
          <div style={{ height: 16, width: "90%", background: "#e2e8f0", borderRadius: 8 }} />
          <div style={{ height: 16, width: "95%", background: "#e2e8f0", borderRadius: 8 }} />
          <div style={{ height: 16, width: "80%", background: "#e2e8f0", borderRadius: 8 }} />
        </div>

        {/* Signature Box */}
        <div
          style={{
            padding: "24px 32px",
            background: "#f8fafc",
            borderRadius: 24,
            border: "2px dashed #94a3b8",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div>
            <div style={{ fontFamily: UI, fontSize: 20, color: "#64748b" }}>Digital Signature</div>
            <div
              style={{
                fontFamily: "cursive",
                fontSize: 38,
                color: C.blue,
                opacity: signProgress,
                transform: `translateX(${(1 - signProgress) * -20}px)`,
              }}
            >
              Alexander Weber
            </div>
          </div>

          {/* Validated Stamp */}
          <div
            style={{
              padding: "12px 24px",
              borderRadius: 16,
              background: C.green,
              color: "#fff",
              fontFamily: UI,
              fontWeight: 800,
              fontSize: 20,
              transform: `scale(${stampPop})`,
              boxShadow: "0 8px 20px rgba(16, 185, 129, 0.3)",
            }}
          >
            ✓ DIGITALLY SIGNED
          </div>
        </div>
      </div>

      {/* Slap Down Badges: "No Printer." & "No Paperwork." */}
      <div
        style={{
          position: "absolute",
          top: 930,
          display: "flex",
          justifyContent: "center",
          gap: 28,
          width: 860,
        }}
      >
        <div
          style={{
            padding: "20px 36px",
            background: "#fee2e2",
            border: "2px solid #ef4444",
            borderRadius: 28,
            display: "flex",
            alignItems: "center",
            gap: 16,
            transform: `scale(${noPrinterPop})`,
            boxShadow: "0 15px 40px rgba(239, 68, 68, 0.2)",
          }}
        >
          <span style={{ fontSize: 36 }}>🖨️❌</span>
          <span style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 34, color: "#b91c1c" }}>
            No Printer.
          </span>
        </div>

        <div
          style={{
            padding: "20px 36px",
            background: "#fee2e2",
            border: "2px solid #ef4444",
            borderRadius: 28,
            display: "flex",
            alignItems: "center",
            gap: 16,
            transform: `scale(${noPaperworkPop})`,
            boxShadow: "0 15px 40px rgba(239, 68, 68, 0.2)",
          }}
        >
          <span style={{ fontSize: 36 }}>📑❌</span>
          <span style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 34, color: "#b91c1c" }}>
            No Paperwork.
          </span>
        </div>
      </div>

      {/* Spoken Kinetic Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: 920,
          textAlign: "center",
          padding: "24px 32px",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          borderRadius: 30,
          boxShadow: "0 20px 50px rgba(15, 27, 77, 0.08)",
          border: "1px solid rgba(51, 78, 172, 0.12)",
        }}
      >
        {f < W(98) ? (
          <Rise
            text="Then review and sign your rental agreement online."
            at={[W(90), W(91), W(92), W(93), W(94), W(95), W(96), W(97)]}
            size={34}
            color={C.ink}
            highlight={{ sign: C.blue, agreement: C.navy, online: C.green }}
          />
        ) : (
          <Rise
            text="No printer. No paperwork."
            at={[W(98), W(99), W(100), W(101)]}
            size={40}
            color={C.red}
            highlight={{ printer: "#b91c1c", paperwork: "#b91c1c" }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 10: 3 KINETIC STABS: SEARCH. BOOK. SIGN. (1340 - 1440)
// ==========================================
const Scene10Stabs: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [1340, 1344, 1432, 1440], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stab1 = pop(f, W(102), { damping: 10, stiffness: 220, mass: 0.5 });
  const stab2 = pop(f, W(103), { damping: 10, stiffness: 220, mass: 0.5 });
  const stab3 = pop(f, W(104), { damping: 10, stiffness: 220, mass: 0.5 });

  const activeStab = f < W(103) ? 1 : f < W(104) ? 2 : 3;

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor:
          activeStab === 1 ? "#0f172a" : activeStab === 2 ? "#1e1b4b" : "#064e3b",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <Flash at={W(102)} len={6} color="#ffffff" peak={0.7} />
      <Flash at={W(103)} len={6} color="#ffffff" peak={0.7} />
      <Flash at={W(104)} len={6} color="#ffffff" peak={0.7} />

      <Ring x={540} y={960} at={W(102)} color={C.blue} size={1000} len={20} />
      <Ring x={540} y={960} at={W(103)} color={C.coral} size={1000} len={20} />
      <Ring x={540} y={960} at={W(104)} color={C.green} size={1000} len={20} />

      {/* Stab 1: SEARCH */}
      {activeStab === 1 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${stab1})`,
          }}
        >
          <div style={{ fontSize: 120, marginBottom: 20 }}>🔍</div>
          <div
            style={{
              fontFamily: HEAD,
              fontWeight: 900,
              fontSize: 140,
              color: "#38bdf8",
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            SEARCH.
          </div>
          <div
            style={{
              fontFamily: UI,
              fontWeight: 700,
              fontSize: 40,
              color: "#e0f2fe",
              letterSpacing: "0.15em",
              marginTop: 20,
              textTransform: "uppercase",
            }}
          >
            Verified Homes
          </div>
        </div>
      )}

      {/* Stab 2: BOOK */}
      {activeStab === 2 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${stab2})`,
          }}
        >
          <div style={{ fontSize: 120, marginBottom: 20 }}>🛡️</div>
          <div
            style={{
              fontFamily: HEAD,
              fontWeight: 900,
              fontSize: 140,
              color: C.coral,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            BOOK.
          </div>
          <div
            style={{
              fontFamily: UI,
              fontWeight: 700,
              fontSize: 40,
              color: "#fee2e2",
              letterSpacing: "0.15em",
              marginTop: 20,
              textTransform: "uppercase",
            }}
          >
            Protected Escrow
          </div>
        </div>
      )}

      {/* Stab 3: SIGN */}
      {activeStab === 3 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${stab3})`,
          }}
        >
          <div style={{ fontSize: 120, marginBottom: 20 }}>✍️</div>
          <div
            style={{
              fontFamily: HEAD,
              fontWeight: 900,
              fontSize: 140,
              color: "#34d399",
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            SIGN.
          </div>
          <div
            style={{
              fontFamily: UI,
              fontWeight: 700,
              fontSize: 40,
              color: "#d1fae5",
              letterSpacing: "0.15em",
              marginTop: 20,
              textTransform: "uppercase",
            }}
          >
            100% Digital Contract
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 11: GRAND OUTRO & CTA (1435 - 1620)
// ==========================================
const Scene11Outro: React.FC<{ f: number }> = ({ f }) => {
  const opacity = interpolate(f, [1435, 1445, 1600, 1620], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wohnaPop = pop(f, W(105), { damping: 12, stiffness: 200, mass: 0.6 });
  const movePop = pop(f, W(106), { damping: 13, stiffness: 180 });
  const ctaPop = pop(f, W(106) + 12, { damping: 13, stiffness: 180 });

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#f8fafd",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <Flash at={W(105)} len={10} color="#ffffff" peak={0.8} />
      <Burst x={540} y={640} at={W(105)} dist={480} len={30} />
      <Blobs colors={[C.blue, C.coral, "#38bdf8"]} opacity={0.25} />

      {/* Top Section: Brand Hero */}
      <div
        style={{
          position: "absolute",
          top: 320,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${wohnaPop})`,
        }}
      >
        <div
          style={{
            width: 260,
            height: 260,
            borderRadius: 68,
            background: "#ffffff",
            boxShadow: "0 35px 90px rgba(51, 78, 172, 0.25), 0 0 0 2px rgba(51, 78, 172, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 36,
          }}
        >
          <Mark size={195} />
        </div>

        <Wordmark size={116} color={C.navy} />

        {/* Tagline */}
        <div
          style={{
            fontFamily: HEAD,
            fontWeight: 900,
            fontSize: 66,
            color: C.coral,
            letterSpacing: "-0.02em",
            marginTop: 18,
            transform: `scale(${movePop})`,
          }}
        >
          Just move.
        </div>
      </div>

      {/* Website CTA Button (Cleanly Positioned Below Tagline) */}
      <div
        style={{
          position: "absolute",
          top: 1040,
          transform: `scale(${ctaPop})`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "26px 64px",
            background: C.blue,
            borderRadius: 999,
            boxShadow: "0 20px 50px rgba(30, 79, 204, 0.35)",
          }}
        >
          <span style={{ fontSize: 36 }}>🌐</span>
          <span
            style={{
              fontFamily: UI,
              fontWeight: 800,
              fontSize: 44,
              color: "#ffffff",
              letterSpacing: "0.04em",
            }}
          >
            wohna.eu
          </span>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div
        style={{
          position: "absolute",
          bottom: 140,
          display: "flex",
          gap: 16,
        }}
      >
        <Chip bg="#ffffff" color={C.navy} size={28}>
          Vienna • Verified Homes • 100% Online
        </Chip>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SFX TIMING LAYER
// ==========================================
const SFXLayer: React.FC = () => {
  return (
    <>
      {/* Warning pop */}
      <Sequence from={W(0)}>
        <Audio src={staticFile("sfx/pop-small.mp3")} volume={0.7} />
      </Sequence>
      <Sequence from={W(4)}>
        <Audio src={staticFile("sfx/whoosh-soft.mp3")} volume={0.6} />
      </Sequence>

      {/* Nightmare slams */}
      <Sequence from={W(18)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.8} />
      </Sequence>
      <Sequence from={W(20)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.8} />
      </Sequence>
      <Sequence from={W(24)}>
        <Audio src={staticFile("sfx/whoosh-synth.mp3")} volume={0.85} />
      </Sequence>

      {/* BEAT DROP HIT on "Meet Wohna" */}
      <Sequence from={W(29)}>
        <Audio src={staticFile("sfx/divine-hit-synth.mp3")} volume={0.9} />
      </Sequence>
      <Sequence from={W(29)}>
        <Audio src={staticFile("sfx/bell-synth.mp3")} volume={0.7} />
      </Sequence>

      {/* Search Vienna click */}
      <Sequence from={W(39)}>
        <Audio src={staticFile("sfx/whoosh-soft.mp3")} volume={0.6} />
      </Sequence>
      <Sequence from={550}>
        <Audio src={staticFile("sfx/click.mp3")} volume={0.8} />
      </Sequence>

      {/* Category Pops */}
      <Sequence from={W(44)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.75} />
      </Sequence>
      <Sequence from={W(46)}>
        <Audio src={staticFile("sfx/pop-small.mp3")} volume={0.75} />
      </Sequence>
      <Sequence from={W(48)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.75} />
      </Sequence>

      {/* Verified checks sparkles */}
      <Sequence from={W(53)}>
        <Audio src={staticFile("sfx/sparkle-synth.mp3")} volume={0.75} />
      </Sequence>
      <Sequence from={W(57)}>
        <Audio src={staticFile("sfx/pop-small.mp3")} volume={0.6} />
      </Sequence>

      {/* Chat messages */}
      <Sequence from={W(68)}>
        <Audio src={staticFile("sfx/pop-small.mp3")} volume={0.7} />
      </Sequence>
      <Sequence from={W(72)}>
        <Audio src={staticFile("sfx/swipe.mp3")} volume={0.65} />
      </Sequence>

      {/* Escrow coins shower */}
      <Sequence from={W(81)}>
        <Audio src={staticFile("sfx/coins.mp3")} volume={0.85} />
      </Sequence>
      <Sequence from={W(86)}>
        <Audio src={staticFile("sfx/sparkle-synth.mp3")} volume={0.8} />
      </Sequence>

      {/* Digital contract signature */}
      <Sequence from={W(93)}>
        <Audio src={staticFile("sfx/click.mp3")} volume={0.7} />
      </Sequence>
      <Sequence from={W(98)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.8} />
      </Sequence>
      <Sequence from={W(100)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.8} />
      </Sequence>

      {/* Triple Kinetic Stabs */}
      <Sequence from={W(102)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.9} />
      </Sequence>
      <Sequence from={W(103)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.9} />
      </Sequence>
      <Sequence from={W(104)}>
        <Audio src={staticFile("sfx/divine-hit-synth.mp3")} volume={0.9} />
      </Sequence>

      {/* Outro Resolve */}
      <Sequence from={W(105)}>
        <Audio src={staticFile("sfx/bell-synth.mp3")} volume={0.8} />
      </Sequence>
      <Sequence from={W(106)}>
        <Audio src={staticFile("sfx/sparkle-synth.mp3")} volume={0.75} />
      </Sequence>
    </>
  );
};

// ==========================================
// MAIN PROMO COMPOSITION
// ==========================================
export const Promo: React.FC = () => {
  const f = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0e1e" }}>
      <ColorFilters />

      {/* Scene 1: The Deposit Warning / Hook (0 to 195) */}
      {f >= 0 && f < 195 && <Scene1Hook f={f} />}

      {/* Scene 2: The Rental Nightmare (185 to 365) */}
      {f >= 185 && f < 365 && <Scene2Nightmare f={f} />}

      {/* Scene 3: Beat Drop & "Meet Wohna" (360 to 505) */}
      {f >= 360 && f < 505 && <Scene3Drop f={f} />}

      {/* Scene 4: Vienna Search & Map (495 to 590) */}
      {f >= 495 && f < 590 && <Scene4ViennaSearch f={f} />}

      {/* Scene 5: 3 Ways To Stay (585 to 760) */}
      {f >= 585 && f < 760 && <Scene5ThreeWays f={f} />}

      {/* Scene 6: Verified Listings & Extra Checks (755 to 900) */}
      {f >= 755 && f < 900 && <Scene6VerifiedChecks f={f} />}

      {/* Scene 7: Direct Provider Chat & Safe Booking (895 to 1070) */}
      {f >= 895 && f < 1070 && <Scene7ChatAndBook f={f} />}

      {/* Scene 8: Escrow Payment Move-In Guarantee (1065 to 1170) */}
      {f >= 1065 && f < 1170 && <Scene8Escrow f={f} />}

      {/* Scene 9: Digital Contract - No Printer No Paperwork (1165 to 1345) */}
      {f >= 1165 && f < 1345 && <Scene9DigitalSign f={f} />}

      {/* Scene 10: 3 Kinetic Stabs (Search. Book. Sign.) (1340 to 1440) */}
      {f >= 1340 && f < 1440 && <Scene10Stabs f={f} />}

      {/* Scene 11: Grand Outro & CTA (1435 to 1620) */}
      {f >= 1435 && <Scene11Outro f={f} />}

      {/* Film grain overlay */}
      <Grain opacity={0.04} />

      {/* MASTER AUDIO TRACKS */}
      {/* Procedural Music generated by music.py */}
      <Audio src={staticFile("audio/music.wav")} volume={0.82} />

      {/* Timed Azure Voiceover */}
      <Audio src={staticFile("audio/vo-timed.wav")} volume={1.0} />

      {/* SFX Timing Layer */}
      <SFXLayer />
    </AbsoluteFill>
  );
};
