# UI/UX Final Pass — "The Manuscript Standard" (2026-12-26)

Final visual refinement of the public website, requested by the owner after a live review of https://muslim-character.vercel.app. Built as an eight-part prompt series, implemented and verified one by one on top of the Phase 4 token system. No content, copy, data-model or route changes — presentation only.

## The prompt series (as implemented)

1. **Atmosphere & depth** — layered emerald/brass radial washes behind the homepage hero and every PageHeader (`hero-atmosphere`), kept under ~14% opacity so the verified WCAG contrast pairs are untouched. Dark-mode variants included.
2. **The golden thread** — a gold hairline across the top of the site header, a short gold rule beside every eyebrow (SectionHeading + PageHeader), gold-warming card borders on hover, and a refined gold button treatment (inner highlight + soft brass glow).
3. **Card choreography** — one hover language across BookCard, CourseCard, SchoolCard and PathwayCard: gentle lift, gold border, deeper shadow, 300 ms ease-out-expo.
4. **Header & footer refinement** — animated gold underline on primary nav items; a masked khatam-lattice watermark fading down the footer.
5. **Typographic polish** — `text-wrap: balance` on display headings and `pretty` on paragraphs; brand-tinted rounded scrollbar.
6. **Motion with restraint** — CSS-only scroll-driven section reveal via `animation-timeline: view()`, progressively enhanced (gated behind `@supports` and `prefers-reduced-motion: no-preference`; print always renders fully).
7. **Library & reader rhythm** — `content-visibility: auto` on library cards for the long catalogue; an ornamental PatternDivider before the planned-catalogue group; a sticky book-page sidebar; reader prev/next cards gain the standard lift.
8. **QA & delivery** — tsc, ESLint and `next build` all green; every new CSS rule verified present in the compiled bundle.

## Files changed

Commits `1af0863a` (foundations), `76bcb0f` (card choreography + this record), `6cecb8cb` (page surfaces) and `a4839ab` (restores the dynamic slug interpolation in the Start-reading link after a transcription slip):

- `website/src/app/globals.css` — new "final UI/UX pass" layers
- `website/src/components/site/site-header.tsx`, `site-footer.tsx`, `section-heading.tsx`, `page-header.tsx`
- `website/src/components/ui/button.tsx`
- `website/src/components/domain/book-card.tsx`, `course-card.tsx`, `school-card.tsx`, `pathway-card.tsx`, `reader-shell.tsx`
- `website/src/app/(public)/page.tsx`, `library/page.tsx`, `library/[book]/page.tsx`

## QA record (2026-12-26)

- `npx next typegen` + `npx tsc --noEmit` — 0 errors
- `npx eslint src` — 0 problems
- `NEXT_TELEMETRY_DISABLED=1 npx next build` — success; all routes compiled
- Compiled CSS bundle inspected: reveal keyframes, hero atmosphere, view-timeline, content-visibility, ease-out-expo (×9), footer mask and text-wrap all present
- Local `next start` visual check was NOT possible from the ops sandbox (no database access from this environment) — the live site must be re-verified after deployment.

## Deployment note (honest)

The Vercel↔GitHub status integration has been silent since 2026-12-18 (`ef13576`, FAILED deployment; see `PLAT-01-RECOVERY-2026-12-25.md` and `PLAT-01-FOLLOWUP-2026-12-26.md`). Whether this push triggers a production build cannot be observed from the repository side. If the integration is still disconnected, the owner should redeploy manually from the Vercel dashboard (project `muslim-character`, team `ai-ml-eng`) and then re-run `website/scripts/verify-planned-live.py` (expect 38 passed, 0 failed).

## Update — deployment retrigger (2026-12-26, later session)

- All four commits verified present on `main`; file set and diffs match the plan, and `a4839ab` correctly restores the dynamic slug interpolation in the book page Start-reading link.
- Production confirmed still serving the pre-pass build: the live homepage HTML contains none of the new markers (`hero-atmosphere`, `reveal`, header gold hairline), the served CSS bundle contains none of the new rules, and the edge response was ~31 hours old — no Vercel build ran for any of the four commits.
- The owner reconnected the GitHub integration on 2026-12-26; this documentation update is pushed to trigger a fresh production build of `main`.
- If production still serves the old CSS bundle after this push, redeploy the latest `main` commit manually from the Vercel dashboard (project `muslim-character`, team `ai-ml-eng`), then re-run `website/scripts/verify-planned-live.py` (expect 38 passed, 0 failed).

## Final — deployment confirmed and verified (2026-12-26, closing session)

The reconnected integration works. Push of `dc90b59` triggered a production build that went live at **14:26:37 UTC**.

**Live bundle verification (served CSS `3fpi9d8es8dm0.css`, 91,180 bytes):**
- `hero-atmosphere` washes present in both light and dark variants; 169 `.dark` selectors in the bundle
- `animation-timeline: view()` scroll reveals (with `@supports` gating), `.reveal` keyframes, `content-visibility`, `--ease-out-expo` (×9), footer `mask-image`, `text-wrap` and the brand-tinted scrollbar all confirmed in the served file

**Live HTML and route verification:**
- Homepage HTML contains `hero-atmosphere`, `reveal` and the nav-underline markers
- The repaired Start-reading link serves the dynamic href `/read/ye-01/allah-taala-kon-hain`
- All public routes return 200: `/`, `/library`, `/library/ye-01`, `/schools`, `/pathways`, `/faq`, `/about`
- Gold header hairline verified at pixel level: gradient arc across the top edge, centre pixel RGB 211, 183, 118

**Visual QA (screenshots + vision review):**
- Urdu Nastaliq and Arabic Naskh render correctly with full diacritics; no bidi or RTL defects anywhere
- Dark-mode hero glow present; library, book and reader pages clean at desktop and mobile widths

**Hover card motion note (not a defect):**
The hover lift does not fire in headless browsers because Tailwind v4 wraps hover variants in `@media (hover: hover)` and headless clients report no hover capability. On real desktop pointers the full choreography (4px lift, `border-gold-300/60`, `shadow-lg`, 300 ms ease-out-expo) is active — confirmed by forced-injection testing and vision review ("subtle but present, clean"). Optional future tuning if the owner wants more perceptible feedback: raise the lift to ~6px or deepen the shadow a step.

**Live verification suite:**
`website/scripts/verify-planned-live.py` run against production — **38 passed, 0 failed**.

The UI/UX final pass is live, verified, and this record completes the documentation trail. No outstanding work items.
