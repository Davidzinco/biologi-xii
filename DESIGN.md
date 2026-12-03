# DESIGN.md — Atlas Biologi XII (ASAS Learning Workspace)

## 1. Discovery Context
- **Artifact Type:** Educational Science Study Reference & Interactive Lab Application (SMA Kelas XII ASAS Biologi).
- **Audience:** Indonesian Grade 12 high school students preparing for ASAS Biologi XII.
- **Primary Outcome:** Master every Kisi-Kisi topic, understand biological components clearly, practice step-by-step Mendelian heredity calculations, memorize high-yield facts, and validate readiness with ASAS questions.
- **Brand Adjectives:** Scientific, Botanical, Tactile, Lucid, Methodical.
- **Aesthetic Essence:** Modern Specimen Atlas.

## 2. Committed Aesthetic & Signature Move
- **Direction:** Contemporary Scientific Monograph / Herbarium Atlas — clean mineral surfaces, structured hairline dividers, editorial optical-serif headings paired with sharp geometric sans body copy and crisp monospace alleles/codons.
- **Signature Move:** **Specimen Plates & Live Biology Calculators** — numbered chapter plates (`BAB 01`–`BAB 05`) paired with interactive SVG laboratory graphs/diagrams, a dedicated 5-step Mendelian Heredity Punnett & Proportion Solver, and an inline "WAJIB HAFAL" amber specimen stamp system synced to a flashcard memorization hub.

## 3. Typography System
- **Display / Headings:** `Fraunces` (optical serif, weights 500–700) — brings scholarly botanical atlas character.
- **Body / UI:** `Plus Jakarta Sans` (weights 400–700) — high clarity for Indonesian academic prose and tables.
- **Formulas / Genotypes / Codons:** `JetBrains Mono` + `KaTeX` — `tabular-nums` alignment for Punnett squares, chromosome formulas, and biochemical equations.
- **Modular Scale:** Base 16px (`1rem`), ratio ~1.25 (Major Third): 12px / 14px / 16px / 20px / 25px / 32px.

## 4. Color System (OKLCH)
- **Light Mode (Daylight Lab Paper):**
  - `--bg-canvas`: `oklch(0.978 0.005 162)` (mineral pale alabaster)
  - `--bg-surface`: `oklch(1 0 0)` (pure elevated specimen sheet)
  - `--bg-surface-subtle`: `oklch(0.955 0.008 162)` (recessed table header / lab panel)
  - `--fg-ink`: `oklch(0.21 0.018 165)` (deep botanical charcoal)
  - `--fg-muted`: `oklch(0.47 0.015 165)` (secondary caption ink)
  - `--border-line`: `oklch(0.88 0.012 162)` (1px crisp specimen rule)
  - `--accent-primary` (Chlorophyll): `oklch(0.43 0.105 158)`
  - `--accent-amber` (Wajib Hafal Specimen Stamp): `oklch(0.58 0.145 68)`
  - `--accent-teal` (Molecular / DNA): `oklch(0.47 0.10 218)`
  - `--accent-danger` (Warning / Error): `oklch(0.53 0.16 26)`
- **Dark Mode (Microscope Dark — Designed, Not Inverted):**
  - `--bg-canvas`: `oklch(0.16 0.014 168)` (near-black deep pine slate)
  - `--bg-surface`: `oklch(0.20 0.016 168)` (elevated via lightness)
  - `--bg-surface-subtle`: `oklch(0.24 0.018 168)`
  - `--fg-ink`: `oklch(0.93 0.008 162)` (off-white, never pure `#FFF`)
  - `--fg-muted`: `oklch(0.71 0.014 165)`
  - `--border-line`: `oklch(0.31 0.018 168)`
  - Desaturated luminous accents tuned for >= 4.5:1 contrast.

## 5. Spacing, Radius & Elevation Rules
- **Base Unit:** 4px (`0.25rem`). Tight intra-group spacing (8–12px), generous inter-section spacing (32–48px).
- **Radius:** Strictly two values — `8px` (`rounded-card`) for panels/cards/inputs and `4px` (`rounded-chip`) for tags/badges/buttons.
- **Elevation:** Defined 1px crisp borders + lightness stepping; no diffuse drop shadows stacked on hairline borders.

## 6. Craft Layer & Accessibility
- **States:** All interactive buttons, tabs, inputs, Punnett cells, and flashcards define default, hover, active, selected, and keyboard `:focus-visible` states.
- **Tables:** Left-aligned prose, right-aligned or centered `tabular-nums` numerals, clean horizontal rules.
- **Motion:** Functional transitions under 200ms ease-out (`transform`/`opacity` only), full `prefers-reduced-motion` support.
- **Accessibility:** WCAG 2.2 AA contrast, semantic landmarks (`<nav>`, `<main>`, `<article>`), `aria-pressed` / `aria-expanded` on interactive controls, >= 36px touch targets, color never used as sole indicator (paired with icons and text badges).

## 7. Self-Audit (Slop Checklist Record)
- **Type:** `Fraunces` (display) + `Plus Jakarta Sans` (body) + `JetBrains Mono` (genotypes/codons) — zero Inter/Roboto/Arial primary defaults.
- **Color:** OKLCH Botanical Herbarium Emerald (`158deg`) + Amber Specimen Stamp (`68deg`) + Cellular Teal (`218deg`) on Alabaster Lab Paper (and designed Microscope Dark mode) — zero indigo/violet gradients, zero neon glow box-shadows.
- **Structure:** Fixed sidebar + specimen plate study workspace, interactive lab benches, 5-step Punnett solver, flashcard hub, and Kisi-Kisi tracker — avoids generic marketing landing boilerplate.
- **Data & Verification:** 18/18 Vitest unit tests passing (including strict KaTeX parsing of every formula across all 5 chapters and 26 quiz questions), clean `tsc --noEmit && vite build`, and HTTP 200 smoke test on `vite preview`.
- **Unverified Visual Check:** No headless browser screenshot was rendered in this pass; responsive layout and live DOM interactions were verified statically via TypeScript, Tailwind build output, and unit tests.

