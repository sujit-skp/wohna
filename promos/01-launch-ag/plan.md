> ⚠️ First draft, kept for history. Several claims in it (escrow vault, guaranteed availability, "every home is verified", on-site checks) are **not on wohna.eu**. Do not reuse them: see `docs/BRAND.md`.

# 🏢 Wohna.eu — 9:16 SaaS Product Demo Video (1-Minute Master)
**Strategy, Creative Direction, and Production Plan**  
*Created by Business Content Creator & Motion Designer*

---

## 📌 Executive Overview
- **Brand:** **Wohna** ([wohna.eu](https://www.wohna.eu/))
- **Core Value Proposition:** *"Search. Book. Sign. Rental homes online."*
- **Primary Market:** Vienna, Austria (expanding across Europe)
- **Target Audience:**
  1. **Renters:** International students, expats, digital nomads, and young professionals relocating to Vienna who need safe, scam-free remote renting.
  2. **Housing Providers / Landlords:** Student housing operators, co-living companies, serviced apartments, and agencies seeking 100% digital tenant acquisition, digital leasing, and guaranteed payout.
- **Deliverable Format:** **9:16 Vertical Video (1080 × 1920 UHD @ 30 FPS, 58.0 seconds / 1,740 frames)**
- **Output File:** `media/videos/WohnaPromo-1080x1920.mp4`

---

## 🎯 The Strategic Creative Brief

### The Core Problem Solved
Moving to a new city (like Vienna) from abroad has traditionally been fraught with friction:
- **Scams & Fraud:** Unverified Facebook / classified listings asking for wire deposits into anonymous accounts.
- **Physical Barriers:** Landlords demanding in-person viewings before approving applications.
- **Paperwork & Language:** Complicated German lease agreements (*Mietvertrag*) that need printing, signing, scanning, or mailing.
- **Financial Anxiety:** Paying thousands of Euros in deposit without a move-in guarantee.

### Wohna's Complete Value Delivery (9 Distinct Non-Repeating Beats):
1. **The Hook (Remote Renting Reality):** Visualizing the gamble and high uncertainty of relocating.
2. **The Friction (Old Way):** Endless German paperwork, unverified landlords, wiring funds into the void.
3. **The Reveal (Meet Wohna):** Brand introduction with high-impact beat drop and trust badges.
4. **Three Stay Categories:** Student Rooms, Furnished Studios, Flexible Business Stays with interactive phone mockup.
5. **Verified Transparency Protocol:** Floor plan checks, on-site address inspection, guaranteed move-in dates.
6. **Direct Provider Chat:** Real-time in-app conversation with verified property managers and 48-hour reservation hold.
7. **100% Protected Escrow Payments:** Funds held in regulated escrow and only released after confirmed in-person move-in.
8. **Digital Tenancy Lease (*Mietvertrag*):** Paperless EU eIDAS compliant agreement with write-on e-signature and certified rubber stamp slam.
9. **The Grand Finale & Call to Action:** Kinetic three-hit punch (*01. SEARCH. 02. BOOK. 03. SIGN.*), Welcome Home payoff, and pulsing CTA to `wohna.eu`.

---

## 🎬 Narrative Beat Sheet & Keyframes (58.0 Seconds)

| Scene | Timestamp | Voiceover Anchor | Visual Motion & VFX Design | Sound Design |
| :--- | :--- | :--- | :--- | :--- |
| **01. The Hook** | `0.0s – 4.9s` | *"Moving to a new city? Finding a rental remotely used to be a gamble."* | `⚠️ REMOTE RENTING REALITY` badge • Kinetic title reveal • 3D risk card with rolling dice & uncertainty alert • 3D floating light particles | Ambient intro synth pad, subtle tension |
| **02. The Friction** | `4.9s – 10.5s` | *"Shady listings, endless German paperwork, and wiring thousands of Euros into the void."* | Three hazard cards animate in with warning stamps: 📑 German lease (28 pgs) • 👤 Unverified landlord • 💸 Wire transfer danger | Tension riser building up, warning buzzer/clicks |
| **03. The Drop Reveal** | `10.5s – 15.5s` | *"Meet Wohna. The all-in-one platform built for seamless remote renting."* | **THE DROP!** Dramatic silence (10.6s) → Giant glowing Wohna brand logo pops with dual radial blue & coral neon bloom • 3 trust pills pop in | **Epic bass drop (`divine-hit`), punchy kick, snappy claps, synth arpeggios** |
| **04. Stay Categories** | `15.5s – 22.5s` | *"Explore verified student rooms, furnished studios, and flexible business stays across Vienna."* | Sleek vertical smartphone frame with 3D tilt (`-3deg`) • Filter chips toggle • Real Vienna photos (`stay-student`, `stay-homes`) • Emerald `Verified Listing` badge | Whoosh transition, UI click, bell chime |
| **05. Verified Protocol** | `22.5s – 29.8s` | *"Every home is verified with transparent pricing, real photos, and guaranteed availability."* | Verification Audit Checklist Card: *Address & coordinates verified • Transparent pricing • Guaranteed move-in calendar* • Glowing light sweep | Rapid pop checkmarks, sparkle shimmer |
| **06. Direct Chat** | `29.8s – 36.0s` | *"Chat directly with vetted housing providers, and lock in your reservation in minutes."* | In-app messenger UI • Verified provider bubble • Renter instant response • Booking Offer card • Animated cursor clicks *[Lock In Booking Request →]* with ripple wave | Message pop, button click, sparkle shimmer |
| **07. Protected Escrow** | `36.0s – 43.3s` | *"Your deposit stays completely protected in secure escrow, released only after a successful move-in."* | Glowing emerald security shield • Bank escrow vault card • 3-step timeline: *Held in Vault → In-Person Move In → Released to Landlord* | Coin/vault chime, cash lock |
| **08. Digital Tenancy** | `43.3s – 49.8s` | *"Review and e-sign your legal tenancy agreement online. Zero paperwork. Zero stress."* | Official Austrian Tenancy Agreement card • Write-on animated signature curve in real-time • Rubber stamp slam VFX: `✓ E-SIGNED & BINDING` | Pen scribble, stamp slam, success chime |
| **09. Finale & CTA** | `49.8s – 58.0s` | *"Search. Book. Sign. Welcome home with Wohna."* | Heavy 3-beat typographic hits: `01. SEARCH.` `02. BOOK.` `03. SIGN.` • Grand Wohna end card • Glowing CTA pill: `Visit wohna.eu →` | Triple kick/clap impact, final melodic shimmer tail |

---

## 🎵 Sound Design & Audio Architecture
1. **Voiceover:** Generated using Azure Neural Speech (`en-US-AndrewMultilingualNeural`) with prosody tags for emotional inflection. 53.53 s speech with millisecond precision word-level JSON metadata.
2. **Custom Synthesized Music (`scripts/create_music.py`):**
   - 120 BPM uplifting modern electronic SaaS score (58.5s duration).
   - Dynamic ducking: 0.18 under speech, 0.35 during pauses, 0.65 during intro/drop/outro.
   - Built-in silence riser and punchy drop at exact 10.78s anchor.
3. **Synchronized Sound Effects:**
   - Soft swooshes on scene switches
   - Snappy clicks on button presses & filter changes
   - Emerald bell chime on verified badges & lease signing
   - Bank vault / coin register on protected payment escrow
   - Shimmer on booking confirmation
   - Heavy kick/clap punch impacts on Search, Book, Sign

---

## 📂 Asset Manifest
All files are in this folder (the finished video is now in `final/`):
- `src/entry.tsx`: Remotion composition root (1080×1920 @ 30 FPS, 58.0s).
- `src/Promo.tsx`: Main motion graphics timeline with 9 non-repeating scenes, kinetic typography, phone frame, and audio layers.
- `src/ui.tsx`: UI primitives, design tokens, device chassis, cursor physics, particles overlay, and logo components.
- `src/words.ts`: Word-level timeline anchor engine.
- `src/vo.json`: Millisecond-level word timing metadata from Azure TTS.
- `media/audio/vo.wav`: 48 kHz uncompressed voiceover audio (53.53s).
- `media/audio/music.wav`: 48 kHz stereo custom synthesized soundtrack (58.5s).
- `public/images/`: Real high-resolution photography downloaded from wohna.eu.
- `public/sfx/`: Precision sound effects (clicks, pops, whooshes, chimes, drops).
- `media/images/contact_sheet.jpg`: 3×3 grid contact sheet covering all 9 keyframes.
- `media/videos/WohnaPromo-1080x1920.mp4`: Final master 1-minute video render.
