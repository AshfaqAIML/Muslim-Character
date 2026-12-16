# DESIGN_GUIDELINES — The Muslim Generation

**Status:** Phase 1 of 15 complete — this document sets the direction; the concrete token
values, fonts and components are finalised and implemented in Phase 4.
**Last updated:** 2026-12-16

---

## 1. Design philosophy

Every screen must feel:

**Elegant · Premium · Intellectual · Peaceful · Modern · Welcoming · Trustworthy ·
Educational · Islamic without being visually overloaded.**

The design language is a sophisticated editorial one: contemporary layouts, generous
whitespace, excellent typography, refined cards, purposeful illustrations and subtle
Islamic geometric patterns used as accents — never as noise.

### Anti-patterns (explicitly banned)

- Generic educational website templates
- Excessive gradients and glassmorphism
- Overloaded dashboards and huge repetitive card grids
- Unnecessary animations and cheap stock-photo aesthetics
- Decorative Islamic symbols used everywhere
- Excessively dense layouts

---

## 2. Typography

The platform is Urdu-first, so typography is the single most important design decision.

| Script | Direction | Candidate families (final choice in Phase 4) | Notes |
| --- | --- | --- | --- |
| Urdu (primary) | RTL | **Noto Nastaliq Urdu** (recommended), Jameel Noori Nastaleeq (licensing review) | Nastaliq needs generous line-height (1.9–2.3×) and larger sizes; never set Urdu in a Naskh-only stack |
| Arabic (original texts) | RTL | Amiri, Scheherazade New | Traditional mushaf-like rendering for Quran/Hadith; distinct from Urdu body type |
| English / Latin | LTR | Geist (current), Inter as alternative | UI labels, metadata, supplementary content |

Rules:

1. Fonts load via `next/font` with `display: swap` and preloaded subsets.
2. Every text block declares its language (`lang` attribute) and direction so mixed-language
   pages render correctly.
3. Urdu and Arabic never inherit a Latin fallback as primary; font stacks are per-script.
4. Numerals: Arabic-Indic vs Western digits decided per locale in Phase 12; never mix
   systems within one component.
5. Type scale: fluid, modular (approx. 1.25 ratio), minimum body size 16px (Urdu body may
   need +1–2px due to Nastaliq descenders).

## 3. Colour direction

Final palette ships in Phase 4. The direction, inspired by classical Islamic manuscripts
and contemporary editorial design, is:

| Role | Direction |
| --- | --- |
| Primary | Deep emerald / green — the colour of knowledge and the khilafah-era manuscript tradition |
| Accent | Muted gold / brass — used sparingly for highlights, active states and illustration linework |
| Neutrals | Warm ivory/cream backgrounds with ink-dark text — paper-like warmth instead of clinical white |
| Semantic | Restrained success/warning/error tones following accessibility contrast rules |

Constraints:

- Background/text pairs must meet WCAG 2.1 AA (4.5:1 body, 3:1 large text).
- Gradients only where they serve meaning (e.g. a single hero wash), never as decoration on
  every card.
- Dark mode is a Phase 4 decision documented then; light-first design is the default.

## 4. Layout principles

1. **Editorial rhythm** — a strong typographic hierarchy with generous margins; content
   breathes; whitespace is a feature, not wasted space.
2. **Refined cards** — cards are quiet: hairline borders or very soft shadows, consistent
   radii, one accent element maximum.
3. **Purposeful imagery** — commissioned-style illustration and geometric pattern details
   over stock photography. Patterns are watermarks and section accents, not backgrounds for
   text blocks.
4. **Grid discipline** — 12-column desktop grid; content column capped for readability
   (~65–75 characters Latin, ~45–55 words Urdu per line target).
5. **Reading-first** — the reading interface is the product's heart: distraction-free,
   single-column, adjustable size, progress-aware.

## 5. RTL / LTR rules

1. Every page and component uses **logical CSS properties** (Tailwind `ms-*`, `me-*`,
   `ps-*`, `pe-*`, `text-start`, `text-end`) — never physical `left/right` utilities.
2. `dir` attribute is set at the nearest container of each script run; the root layout
   defaults per locale.
3. Icons that imply direction (arrows, chevrons) flip in RTL; icons that don't (play,
   external link, geometric marks) never flip.
4. Mixed-direction text (Urdu paragraph containing an English title, or Arabic ayah inside
   Urdu commentary) uses Unicode isolates or explicit `dir` spans to prevent punctuation
   scrambling.
5. Layouts mirror: navigation, breadcrumbs, pagination, progress indicators.
6. Every RTL screen is tested with real Urdu and Arabic passages (Phase 7 and Phase 12
   verification gates).

## 6. Components and states

- Components live in `src/components`; primitives in `src/components/ui`.
- Every interactive component defines: default, hover, focus-visible, active, disabled,
  loading and (where relevant) empty/error states before it is considered done.
- Focus rings are always visible (never `outline: none` without replacement).
- Buttons and links use semantic elements; icon-only controls carry `aria-label`.
- Motion: subtle (150–250ms ease-out), purposeful transitions only; all motion respects
  `prefers-reduced-motion`.

## 7. Accessibility standards

Target: **WCAG 2.1 AA**, verified in Phases 12 and 14.

- Contrast ratios per §3; text never inside images.
- Full keyboard operability: logical tab order, skip links, no keyboard traps; modals and
  menus manage focus and close on `Escape`.
- Semantic HTML first (`nav`, `main`, `article`, `figure`); ARIA only where semantics fall
  short.
- Touch targets ≥ 44×44px — critical for the 7–10 Young Explorers audience.
- Children's UI: simpler navigation, larger type, no dark patterns, no attention-capture
  animations.

## 8. Responsive strategy

| Breakpoint | Target |
| --- | --- |
| `< 640px` | Mobile — single column, bottom-priority actions |
| `640–1024px` | Tablet — two-column content, collapsible navigation |
| `≥ 1024px` | Desktop — full editorial grid |
| `≥ 1440px` | Wide — capped content width, expanded navigation |

Fluid type and spacing between breakpoints; no layout jumps; RTL and LTR verified at every
breakpoint (Phase 14 audit).

## 9. Assets and imagery

- Geometric pattern assets are SVG, colourable via `currentColor`, and stored in
  `public/patterns/` (Phase 4).
- Illustrations follow a single commissioned line style; photographs are avoided unless
  editorially justified.
- All non-text contrast ≥ 3:1; decorative assets are `aria-hidden`.
