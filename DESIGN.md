# DESIGN.md — Wraeclast Faction Spirit Trial (Path of Exile 2)

## Identity & Purpose
- **Product:** Path of Exile 2: Conquerors of Wraeclast — Faction Spirit Trial (Bilingual TH / EN)
- **Audience:** Path of Exile 2 players preparing for the 1.0 league launch who want a lore-accurate, satirical roleplay quiz to discover which faction (Karui, Ezomyte, Maraketh) matches their instincts.
- **Visual Language:** Dark-fantasy Wraeclast stone tablet and gilded bronze war-council ledger, anchored by official Grinding Gear Games artwork (`Conquerors of Wraeclast` logo and in-game Stronghold portraits).
- **Theme Decision (R-21):** Fixed dark obsidian theme. Path of Exile 2 is a gothic dark-fantasy action RPG; its official artwork, logo, and stronghold paintings are lit for dark obsidian surfaces, so dark mode is integral to the brand identity rather than a generic tech default.

## Liveliness Dials
Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

- **ENERGY 2 (Balanced Drama):** Strong carved display typography and official dark-fantasy stronghold artwork, held back by disciplined matte stone surfaces and generous negative space.
- **RHYTHM 2 (Consistent with Deliberate Breaks):**
  - Landing: Centered official crest/logo hero transitioning into a 3-column official Stronghold triptych.
  - Quiz: Focused single-column stone tablet with full-width tactile choice rows.
  - Verdict: Asymmetric 2-column split hero (official Stronghold portrait left, verdict narrative right) -> horizontal Soul Alignment ledger -> 2-column Rival Faction Propaganda dispatches -> clean action row.
- **MOTION 2 (Purposeful Transitions Only):**
  - Short entrance fade/slide on screen & question transitions (`prefers-reduced-motion` respected).
  - Tactile hover/active states on choices and buttons.
  - Zero perpetual loops, pulsing dots, or floating elements.

## Color System (R-01, R-25, R-29)
- **Core Neutrals:**
  - Obsidian Canvas: `#080706`
  - Stone Tablet Surface: `#12100e`
  - Elevated Choice Surface: `#1a1612`
  - Bronze Hairline Border: `#3b3023`
- **Core Text (WCAG AA >= 4.5:1 verified):**
  - Primary Bone: `#ece3d5` (15.8:1 on `#080706`)
  - Secondary Ash: `#bdb09d` (9.3:1 on `#080706`)
  - Muted Stone Label: `#a69884` (6.9:1 on `#080706`, 6.4:1 on `#12100e`)
- **One Deliberate Brand Accent:**
  - Forged Antique Gold: `#c9a563` / `#e6c88a` (used for key focal moments: progress bar fill, active selection border, primary CTA rim, and verdict headings).
- **Faction Identity Accents (scoped strictly to each faction's own verdict/progress bar/portrait frame):**
  - Karui: `#c94736` (volcanic crimson)
  - Ezomyte: `#7ea0b3` (iron slate)
  - Maraketh: `#d49635` (desert ochre)

## Typography (R-06)
- **Display:** `Cinzel` (EN) + `Noto Serif Thai` (TH) — carved serif voice that matches Path of Exile's gothic stone inscriptions.
- **Body & Choices:** `IBM Plex Sans Thai` + `Crimson Pro` — crisp readability for Thai roleplay dialogue and English editorial flavor without falling back to generic system sans.
- **Tracking:** Restrained letter-spacing (`0.08em` to `0.14em` max on small uppercase labels, never extreme wide-tracked SaaS headers).

## Identity Motif & Component Rules
- **Motif:** Sharp 0px beveled stone-tablet frames with inner 1px hairline gold/bronze inset rims (echoing PoE 2's in-game UI panels) and Roman numeral choice markers (`I`, `II`, `III`).
- **Radius (R-11):** Consistent 0px–2px architectural stone edges across tablets, buttons, and portraits; zero pill-shaped badges.
- **Elevation & Glow Dose Cap (R-12, R-13):**
  - Primary drop shadow reserved for the focal tablet and primary CTA.
  - Single subtle radial faction glow reserved exclusively for the winning Verdict reveal card.
- **Icons (R-04):** Official GGG artwork for all faction identities. Minimal `lucide-react` icons only where functionally meaningful (language toggle, back arrow, copy/check feedback, retake).
