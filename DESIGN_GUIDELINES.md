# DESIGN_GUIDELINES — The Muslim Generation

**Status:** Phase 4 of 15 complete — tokens, fonts and the component library are
implemented and verified. This document is the binding brand reference for every
future phase. The living style guide lives at `/design-system`.
**Last updated:** 2026-12-16

---

## 1. Brand personality

Every screen must feel:

**Elegant · Premium · Intellectual · Peaceful · Modern · Welcoming · Trustworthy ·
Educational · Islamic without being visually overloaded.**

The brand communicates: **knowledge, wisdom, faith, trust, growth, character,
excellence, reflection, hope and intellectual curiosity.** The design language is
a sophisticated contemporary Islamic editorial one: an internationally recognised
educational institution, not a generic LMS template.

### Anti-patterns (explicitly banned)

- Generic educational website templates and dashboard aesthetics
- Excessive gradients and glassmorphism
- Overloaded layouts and huge repetitive card grids
- Unnecessary animations and cheap stock-photo aesthetics
- Clichéd mosque imagery and decorative Islamic symbols used everywhere
- Excessively dense layouts and pattern noise behind body text

## 2. Logo and wordmark

- **Mark:** an eight-pointed *khatam* star (two rotated squares with a centre
  dot), drawn as a 1.5px stroke in `currentColor` (`LogoMark`,
  `src/components/site/logo.tsx`; raw asset `public/patterns/tmg-star.svg`).
- **Wordmark:** "The Muslim Generation" in Source Serif 4 semibold, paired with
  the mark in brand emerald (gold on dark surfaces).
- The mark never carries religious meaning by itself; it is geometry, not
  ornament. It may animate only by rotation-free, opacity-based transitions.

## 3. Colour system

Implemented as CSS custom properties in `src/app/globals.css`, mirrored in
`src/config/design-tokens.ts` and verified by `scripts/verify-phase4.ts`
(WCAG 2.1 AA: 4.5:1 body text, 3:1 UI boundaries). Raw scales are for tints
and illustration; components use **semantic tokens only**.

### Brand scale — deep emerald

| Step | Hex | Primary use |
| --- | --- | --- |
| 50 | `#f3f7f4` | faintest tints |
| 100 | `#e4ede7` | subtle surfaces |
| 200 | `#c9dbd1` | selection, borders on dark |
| 300 | `#a1c1b1` | dark-mode accents |
| 400 | `#75a18c` | dark-mode primary/ring |
| 500 | `#538471` | mid accent |
| 600 | `#3f6b59` | ring (light) |
| 700 | `#335748` | deep accent |
| 800 | `#2b483c` | primary hover (light) |
| 900 | `#1f3a30` | fixed dark surfaces (covers, hero panels) |
| 950 | `#12241d` | darkest ground |

### Accent scale — muted brass gold (decorative only)

100 `#f7efdd` · 200 `#ecdcae` · 300 `#ddc488` · 400 `#caa757` · 500 `#b08a3e` ·
600 `#94702f` · 700 `#6f5724` · 800 `#57441f`

**Gold rule:** gold-500 on ivory is ~3:1 — sufficient for hairlines, large
ornament and illustration, **never for body text**. Gold signals scholarly
celebration: dividers, active reader progress, certificates, cover frames.

### Semantic tokens — light (default)

`background #faf8f2` (warm ivory) · `foreground #1d2a23` (ink) ·
`primary #205c46` / `primary-foreground #f7f5ef` · `card #ffffff` ·
`secondary #e9efe7` / `secondary-foreground #2a3b31` · `muted #f0ede3` /
`muted-foreground #55614f` · `accent #f5edd9` / `accent-foreground #5c4718` ·
`border #e5e0d2` (decorative hairline) · `input #878c7a` (form boundary, 3.4:1) ·
`ring #3f6b59` · `destructive #a32c22` · `success #2e6b4f` · `warning #8a6217` ·
`reader-surface #fffdf7`

### Semantic tokens — dark

`background #0d1712` (green-ink) · `foreground #e9ede8` · `primary #57977a` /
`primary-foreground #08120d` · `card #131f19` · `secondary #1b2b23` /
`secondary-foreground #c6d4cb` · `muted #182521` / `muted-foreground #a2b2a7` ·
`accent #2b2312` / `accent-foreground #e2cd96` · `border #24352c` ·
`input #5a7562` (3.4:1) · `ring #75a18c` · `destructive #e06a5c` ·
`success #6fb390` · `warning #d3a949` · `reader-surface #101b15`

### Rules

1. Components never hardcode hex values; they consume `bg-primary`,
   `text-muted-foreground`, etc.
2. `border` is a decorative hairline and is WCAG-exempt; `input` is a form
   control boundary and must stay ≥ 3:1 (script-enforced).
3. **Fixed surfaces** (book covers, hero panels) use fixed dark grounds
   (`bg-brand-900`) and therefore fixed light text (`text-brand-50` /
   `gold-300`) — never theme tokens, which flip with dark mode.
4. Gradients only where they serve meaning (a single hero wash), never as
   card decoration.

## 4. Typography

Fonts load via `next/font/google` (self-hosted at build) with `display: swap`,
defined in `src/app/layout.tsx` and exposed as utilities (`font-serif`,
`font-sans`, `font-urdu`, `font-arabic`, `font-mono`).

| Script | Family | Tailwind | Role |
| --- | --- | --- | --- |
| Latin display | Source Serif 4 | `font-serif` | headings, editorial voice |
| Latin UI | Geist | `font-sans` (body default) | UI, metadata, forms |
| Mono | Geist Mono | `font-mono` | codes (A01, YE-01), tabular data |
| Urdu (primary) | Noto Nastaliq Urdu | `font-urdu` | all Urdu text |
| Arabic (originals) | Amiri | `font-arabic` | Quran, Hadith, dua Arabic |

### Urdu rules (the most important typography on the platform)

1. Urdu is **always** set in Nastaliq — never in a Naskh stack — with
   `line-height ≥ 2` (reading body uses 2.05–2.3; the reader's spacing control
   lives in `ReaderControls`).
2. Urdu body starts at 18–19px; Nastaliq needs +1–2px over Latin at the same
   optical size.
3. Every Urdu run declares `lang="ur" dir="rtl"` on its nearest container.
4. English words inside Urdu use explicit `dir="ltr"` spans or Unicode isolates.
5. Long chapters must stay comfortable for 20+ minutes of reading — test with
   real passages, not lorem ipsum.

### Arabic rules

1. Amiri for original religious texts (fully diacritised); 1.9+ line-height.
2. Arabic text is never paraphrased or "restyled"; it is quoted from reviewed
   CMS content with its canonical reference.
3. `lang="ar" dir="rtl"` always.

### Scale

Fluid display tokens (`--text-display`, `--text-display-sm`, clamp-based) plus
the Tailwind default scale. Latin headings use `font-serif` with slight
negative tracking; UI text stays in Geist.

### Numerals

Western digits in Latin contexts, Arabic-Indic digits in Urdu/Arabic contexts;
never both systems in one component (finalised per-locale in Phase 12).

## 5. Layout, spacing and depth

1. **Editorial rhythm** — generous margins; content breathes; content column
   capped (`--container-content` 65rem; `--container-wide` 80rem).
2. **Quiet cards** — hairline borders + `shadow-xs`; one accent element
   maximum; radius scale 0.375–1rem (restrained, editorial).
3. **Reading-first** — the reader is distraction-free, single-column,
   size-adjustable, progress-aware.
4. Section spacing tokens `--spacing-section` (5rem) / `--spacing-section-lg`
   (7.5rem).
5. Shadows are ink-tinted and soft (`--shadow-xs…lg`); never heavy drop
   shadows.

## 6. Motion

- 150–250ms, `--ease-out-expo` / `--ease-in-out-soft`; fades and small rises
  only (`animate-fade-in`, `animate-rise`).
- Global `prefers-reduced-motion` guard in `globals.css` collapses all
  animation.
- Motion never carries information by itself.

## 7. RTL / LTR rules

1. Logical properties only (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`,
   `text-end`) — never physical `left/right`.
2. `dir` is set at the nearest container of each script run; root layout
   defaults per locale.
3. Directional icons (chevrons, arrows) flip in RTL (`rtl:rotate-180`);
   geometric marks and playback icons never flip.
4. Mixed-direction text uses explicit `dir` spans or Unicode isolates.
5. Navigation, breadcrumbs, pagination and progress mirror.
6. Every RTL screen is tested with real Urdu and Arabic passages.

## 8. Components and states

Component library lives in `src/components`:

- **`ui/` (20 primitives):** button, badge, card, input, textarea, select,
  label, checkbox, radio-group, switch, alert, tabs, dialog, dropdown-menu,
  table, breadcrumb, progress, separator, skeleton, tooltip.
- **`site/`:** logo, site-header, mobile-nav, theme-toggle.
- **`domain/`:** course-card, book-cover, lesson-list, search-input,
  reader-controls, stat-card, pattern (khatam lattice / divider / corner /
  star).

Rules:

1. **Phases 5+ build pages exclusively from these primitives** — no parallel
   one-off styling; extend the library instead.
2. Every interactive component defines default, hover, focus-visible, active,
   disabled and (where relevant) loading/empty/error states.
3. Focus rings are always visible (`outline`-based, `--ring`).
4. Buttons use semantic elements; icon-only controls carry `aria-label`.
5. Publishing honesty is a design rule: planned content is dashed, muted,
   labelled, never linked.

## 9. Dark mode

1. Class strategy (`<html class="dark">`), applied before first paint by the
   inline script in `src/app/layout.tsx` (no flash).
2. `ThemeToggle` flips the class and persists `tmg-theme` in localStorage;
   system preference is the default when nothing is saved.
3. Components never branch on theme in code — tokens do the switching.
4. Fixed "printed" surfaces (covers, hero panels) ignore the theme (§3.3).

## 10. Islamic geometric patterns and imagery

- Original khatam-star geometry (`src/components/domain/pattern.tsx`; raw SVGs
  in `public/patterns/`): **lattice** (watermarks at ≤ 20% opacity on deep
  emerald), **divider** (gold hairline + star), **corner** and **star** marks.
- Patterns are supporting elements: section accents, covers, hero panels —
  never behind body text, never on interactive controls.
- Illustrations will follow a single commissioned line style (gold/emerald
  linework). No random stock photography, no mosque clichés.
- Book covers are typographic objects (emerald ground, double gold hairline
  frame, Nastaliq title) — original designs, no fake artwork.
- Decorative assets are `aria-hidden`; non-text contrast ≥ 3:1.

## 11. Accessibility standards

Target: **WCAG 2.1 AA**, machine-checked for tokens by
`scripts/verify-phase4.ts` and audited per phase.

- Body text ≥ 4.5:1; UI boundaries (form `input`) ≥ 3:1; decorative hairlines
  exempt.
- Full keyboard operability; overlays manage focus and close on Escape
  (Radix primitives).
- Semantic HTML first; ARIA only where semantics fall short.
- Touch targets ≥ 44×44px — critical for the 7–10 Young Explorers audience.
- Children's UI: simpler navigation, larger type, no dark patterns, no
  attention-capture animation.

## 12. Responsive strategy

| Breakpoint | Target |
| --- | --- |
| `< 640px` | Mobile — single column, dialog navigation |
| `640–1024px` | Tablet — two-column content, collapsible navigation |
| `≥ 1024px` | Desktop — full editorial grid |
| `≥ 1440px` | Wide — capped content width |

Fluid type and spacing between breakpoints; no layout jumps; RTL and LTR
verified at every breakpoint (Phase 14 audit).

## 13. Verification

1. `npx tsx scripts/verify-phase4.ts` — token drift + contrast, runs in CI
   gates; must pass before every commit that touches styles.
2. `/design-system` living style guide — visual reference and regression
   check for both themes.
3. Visual audits use headless-browser screenshots in light, dark and mobile
   viewports with real Urdu and Arabic specimens (done for Phase 4; repeat
   after major design changes).
