# DEVELOPMENT_ROADMAP — The Muslim Generation

**Status:** Phase 8 of 15 complete
**Last updated:** 2026-12-17

Development runs in 15 controlled phases, executed in order. Each phase builds on the
previous one; nothing is skipped and no phase is marked complete until its definition of
done is verified.

---

## Phase overview

| Phase | Title | Status | Primary deliverables |
| --- | --- | --- | --- |
| 1 | Repository inspection and technical planning | **Complete** | Stack initialised; five foundation documents; verified build and preview |
| 2 | Information architecture and complete sitemap | **Complete** | Route tree, URL design, page content models, navigation, user journeys, route skeletons |
| 3 | Database design and application architecture | **Complete** | 40-model Prisma schema, migrations, seed, Zod validation, service layer |
| 4 | Brand identity and premium design system | **Complete** | Colour palette, typography (Urdu/Arabic/Latin), shadcn/ui setup, primitives, patterns |
| 5 | Homepage and complete public website | **Complete** | Homepage (nine sections), about, contact, FAQ, legal pages, header/footer, public layout |
| 6 | Schools, pathways and course catalogue | **Complete** | 36-course DB catalogue, course detail pages, catalogue search/filtering, learning resources page, planned states |
| 7 | Digital library and reading experience | **Complete** | Library listing, book/volume/unit/chapter pages, immersive reader, RTL reading |
| 8 | Content management system and book authoring | **Complete** | Admin dashboard, content CRUD, structured block editor, media management, drafts |
| 9 | Scholarly review and content verification | Not started | Review workflow states, reviewer roles, source citation enforcement, audit trail |
| 10 | Authentication, accounts and dashboards | Not started | Auth flows, roles, student/guardian/teacher dashboards, guardian linking |
| 11 | Learning progress and assessments | Not started | Progress tracking, bookmarks, quizzes, assignments, grading |
| 12 | Multilingual and accessibility | Not started | Full RTL/LTR polish, language switching, Arabic shaping, accessibility audit |
| 13 | Search and platform services | Not started | Search across courses/books/lessons, saved lessons, notifications |
| 14 | UI/UX refinement and responsive audit | Not started | Responsive audit (mobile/tablet/desktop), interaction polish, performance |
| 15 | Security, QA, testing and deployment | Not started | Security hardening, Vitest/Playwright suites, production build, deployment config |

## Dependencies at a glance

```
1 foundation
└─ 2 sitemap
   └─ 3 database + services
      ├─ 4 design system ──► 5 public website ──► 6 catalogue ──► 7 library + reader
      │                                            │                  │
      │                                            ▼                  ▼
      │                                        8 CMS + admin ◄─────────┘
      │                                            │
      │                                            ├─ 9 scholarly review
      │                                            └─ 10 auth + dashboards
      │                                                  │
      │                                                  └─ 11 progress + assessments
      │                                                        │
      └──────────────────────────────────────────────► 12 multilingual + a11y
                                                             │
                                              13 search and services
                                                             │
                                              14 UI/UX refinement
                                                             │
                                              15 security, QA, deployment
```

Design (4) needs the database constants only; CMS (8) needs both the design system and the
data model; everything after 8 assumes published content structures exist.

---

## Definition of done per phase

- **Phase 1 — Foundation (this phase)**
  - [x] Repository inspected; greenfield confirmed and documented
  - [x] Framework, package manager and dependencies chosen and pinned
  - [x] Prisma configured with documented portability rules
  - [x] `PROJECT_OVERVIEW.md`, `TECHNICAL_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`,
        `DESIGN_GUIDELINES.md`, `CONTENT_ARCHITECTURE.md` written
  - [x] `tsc`, `eslint` and production build pass; dev server serves on port 3000

- **Phase 2 — Sitemap**
  - [x] Every public, authenticated and admin route documented with URL patterns
  - [x] Navigation model (header, footer, breadcrumbs, mobile, contextual) defined
  - [x] Route group skeletons created (`(public)`, `(app)`, `admin`) with placeholder stubs
  - [x] Information architecture documented in `INFORMATION_ARCHITECTURE.md` (referenced
        from `TECHNICAL_ARCHITECTURE.md`) including eight user journeys and a visual sitemap
  - [x] `tsc`, `eslint` and production build pass; dev server serves on port 3000

- **Phase 3 — Database**
  - [x] Full Prisma schema (40 models) for all 14 modules' data needs, portability rules respected
  - [x] Initial migration applied; idempotent seed for programme, schools, pathways, A01/YE-01
        demonstration entries, languages, roles and permissions (labelled, no fictional content)
  - [x] `src/lib` service layer with typed queries (catalogue, library) and Prisma singleton
  - [x] Zod validation schemas for statuses, transitions, slugs and all 20 block types
  - [x] Schema documented in `DATABASE_DESIGN.md`; smoke test `scripts/verify-phase3.ts` (27 checks) passes

- **Phase 4 — Design system**
  - [x] Final palette, type scale and spacing tokens in `globals.css`
  - [x] Urdu (Nastaliq), Arabic and Latin webfonts loading with `next/font`
  - [x] shadcn/ui initialised (or vendored fallback) with base components
  - [x] Component gallery page in admin or storybook-style route for verification

- **Phase 5 — Public website**
  - [x] Real homepage replaces the Phase 1 placeholder (all nine blueprint sections: hero, mission,
        pathways, schools, featured learning, learning experience, philosophy, final CTA, footer)
  - [x] Header, footer, about (+ mission, philosophy), schools directory and landing pages,
        pathways overview and detail pages, course catalogue listing, contact, FAQ and legal pages
  - [x] Loading, error and not-found states (incl. proxy slug gate for scanner junk and noindexed
        branded 404 under PPR — documented limitation)
  - [x] Responsive and type-checked; smoke-tested against seeded data
        (`scripts/verify-phase5.ts`: 22 routes, 25 internal links; VLM visual audit light/dark/mobile)

- **Phase 6 — Catalogue**
  - [x] Course detail pages (`/courses/[course]`) driven by the database — all 36 planned courses
        render honest overview pages (plan, objectives, pathway mapping) under an "In preparation"
        banner; published courses render the full section set including teaching outline and books
  - [x] Catalogue search/filtering (school, pathway, language, status) and learning resources page
        (`/resources`, type filter, honest empty state — no invented materials)
  - [x] "Planned" states for unpublished courses/books — the 36-course catalogue is seeded from the
        preserved Master Curriculum Catalogue v1.0 (Part VI central index titles) and the Prompt 4
        Part XIII course-to-pathway mapping (145 mappings); never invented content

- **Phase 7 — Library and reader**
  - [x] Library index, book pages, volume/unit/chapter navigation
  - [x] Immersive reading interface with RTL Urdu and Arabic rendering
  - [x] Reading progress position persisted (guest-safe if auth not yet present)

- **Phase 8 — CMS**
  - [x] Admin dashboard with role-gated access
  - [x] CRUD for courses, books, volumes, units, chapters, lessons, content blocks
  - [x] Structured block editor (purpose-built and schema-driven — decision progress-status/00-project-foundation/decisions/0004-cms-block-editor.md)
  - [x] Media library with S3-compatible storage abstraction

- **Phase 9 — Scholarly review**
  - [ ] Draft → in review → approved → published workflow with audit trail
  - [ ] Reviewer role and review UI; citation fields mandatory for religious text blocks

- **Phase 10 — Accounts and dashboards**
  - [ ] Registration, login, password reset; hashed credentials; secure sessions
  - [ ] Roles enforced server-side; guardian linking for minors; child-privacy safeguards

- **Phase 11 — Progress and assessments**
  - [ ] Lesson completion, bookmarks, quiz runtime, assignment submission, grading

- **Phase 12 — Multilingual and accessibility**
  - [ ] Full RTL/LTR layout parity; Arabic shaping verified with real passages
  - [ ] Language switcher behaviour defined; WCAG 2.1 AA audit

- **Phase 13 — Search and services**
  - [ ] Search across courses, books, lessons; saved items; notification primitives

- **Phase 14 — Refinement**
  - [ ] Responsive audit on real devices/breakpoints; performance budgets; motion polish

- **Phase 15 — Hardening and deployment**
  - [ ] Security review (authz, input validation, headers, rate limiting)
  - [ ] Vitest unit suites and Playwright E2E suites green
  - [ ] Production build, environment matrix and deployment runbook

---

## Verification log

| Phase | Date | Checks |
| --- | --- | --- |
| 1 | 2026-12-16 | `tsc --noEmit` clean · `eslint src` clean · production build succeeds · dev server on port 3000 · preview check `ready` |
| 2 | 2026-12-16 | `tsc --noEmit` clean · `eslint src` clean · production build succeeds · routes `/`, `/dashboard`, `/admin` resolve · preview check `ready` |
| 3 | 2026-12-16 | `prisma validate` clean · migration applied (40 tables) · seed idempotent · `scripts/verify-phase3.ts` 27/27 checks pass · `tsc`/`eslint`/build clean · preview check `ready` |
| 4 | 2026-12-16 | Phase 4 — TypeScript strict pass; ESLint pass (0 problems); production build pass (/, /admin, /dashboard, /design-system prerendered); dev server 200; `scripts/verify-phase4.ts` all checks pass (token drift + WCAG AA contrast for light/dark semantics and fixed surfaces, incl. form-boundary 3:1); agent-browser visual audit of /design-system in light, dark and mobile (390px) — Urdu Nastaliq and Arabic Amiri rendering, patterns, cards verified; two audit defects found and fixed (PatternDivider SVG gradients not painting; dark-mode hero panel fixed-surface contrast) and re-verified to visual PASS. |
| 5 | 2026-12-16 | Phase 5 — TypeScript strict pass; ESLint pass (0 problems); production build pass (19 routes; public tree request-time rendered via `instant = false`); dev server 200; `scripts/verify-phase5.ts` all 52 checks pass (22 routes resolve, bot-junk 404 via `src/proxy.ts`, branded noindexed not-found on param routes, seeded content + Urdu RTL markup present, per-page titles, 25 internal links resolve); behaviour confirmed on a clean `next start` production server; VLM visual audit (homepage light/dark/mobile, schools light+dark, pathway, about, FAQ, privacy, 404) — audit defects found and fixed (dev-facing seed copy leaking into public cards, BookCover dark-mode title using semantic token, hero Urdu size/brightness, footer dim text, eyebrow wrap) and re-verified to PASS. Known documented limitation: notFound() on dynamic-param routes under Cache Components/PPR cannot change the committed 200 status (see TECHNICAL_ARCHITECTURE.md §11). |
| 6 | 2026-12-17 | Phase 6 — TypeScript strict pass; ESLint pass (0 problems); production build pass (`/courses/[course]` and `/resources` added to the route tree); dev server 200; `scripts/verify-phase6.ts` all checks pass (36 seeded courses, 8/6/7/8/7 school split, 145 course-pathway mappings, 50 routes crawled incl. every filter combination and all 36 course pages, bot-junk 404 on `/courses/.env` via proxy gate, branded noindexed not-found for unknown slugs, honest planned states, Prophetic honorific rendered with the Arabic typeface, 61 internal links resolve); Phase 5 verifier re-run green (22 routes); VLM visual audit (catalogue light+dark, school-filtered view, A01/A07 course pages light, course page dark + mobile 390px, resources page) — audit defects found and fixed (E01/E02 duplicate short titles resolved by adopting the Part VI central-index canonical titles; ﷺ tofu in Latin text fixed with a font-arabic span; BookCover sm clipping long Nastaliq titles; pathway-chip noise removed from catalogue/homepage/pathway cards; resources filter dead-space; empty-state card widths; Next dev-tools button disabled) and re-verified to PASS. Seed policy hardened: status is set on create only, so reseeding can never revert CMS publishing decisions. |

## Change log

| Date | Change |
| --- | --- |
| 2026-12-16 | Phase 1 completed: greenfield repository initialised with Next.js 16.5.2, React 19.3.1, TypeScript 5, Tailwind 4.3.3, Prisma 6.19.3; foundation documents created; placeholder homepage live. |
| 2026-12-16 | Phase 2 completed: complete information architecture designed and documented (route tree, URL rules, page content models, navigation model, route protection map, eight user journeys, visual sitemap); route-group skeletons `(public)`, `(app)`, `admin` created with stub pages. |
| 2026-12-16 | Phase 3 completed: 40-model Prisma schema designed and migrated (catalogue, library, content blocks, references, RBAC, progress, assessments, workflow, audit); Zod validation layer with 20 block schemas and status transitions; service layer (db singleton, catalogue, library); labelled seed (blueprint structure only); DATABASE_DESIGN.md; 27-check smoke test passing. |
| 2026-12-16 | Phase 4 completed: Tailwind v4 token system (emerald/ivory/gold, light+dark); webfonts (Source Serif 4, Geist, Noto Nastaliq Urdu, Amiri); 20 UI primitives on Radix + CVA (shadcn-CLI fallback executed); site + domain components (header, theme toggle, course card, typographic book cover, lesson list, reader controls, search, stat card, khatam patterns); no-flash theme controller; /design-system living style guide; scripts/verify-phase4.ts verifier; brand guidelines in DESIGN_GUIDELINES.md. |
| 2026-12-16 | Phase 5 completed: full public website — nine-section homepage, about/mission/philosophy, schools directory + five landing pages, pathways overview + five detail pages, course catalogue listing, contact, FAQ, privacy and terms; site header/footer wired to DB navigation with skip link; structured content configs (home, about, faq, policies) keeping copy out of layouts; new domain components (school, pathway and book cards, section/page headers, policy renderer); loading/error/not-found states incl. root 404; `src/proxy.ts` slug syntax gate (404 for scanner junk) with noindexed branded not-found for plausible unknown slugs (PPR limitation documented); seed extended with structural school/pathway descriptions and user-facing demonstration copy; `scripts/verify-phase5.ts` route/content/link verifier. |
| 2026-12-17 | Phase 6 completed: the full 36-course catalogue seeded as PLANNED entries from the preserved curriculum documents (titles from Part VI central course index of the Master Curriculum Catalogue v1.0; course-to-pathway mapping from Part XIII of the age-based pathways response; descriptions, objectives, target ages and academic levels verbatim; difficulty derived by the documented entry-level rule; Urdu-primary per the catalogue's publication-language policy) via `scripts/extract-catalogue-seed.py` → `prisma/seed-data/catalogue.ts`; course detail pages `/courses/[course]` with honest planned states, teaching-outline assembly (volumes → units → chapters → lessons) ready for CMS data, and pathway/school cross-links; catalogue search and filtering (school, pathway, language, status) as a no-JS GET form with server-side filtering and validated filter values; learning resources page `/resources` with type filter and honest empty state; `src/lib/resources.ts` service; Prophetic honorific (ﷺ) rendered in the Arabic typeface via `TextWithHonorific`; proxy slug gate extended to `/courses/:path*`; `scripts/verify-phase6.ts` verifier. Planned courses now link to their overview pages from all cards; the A01/A02 mapping discrepancy remains visible and unresolved for the curriculum owner. |
| 2026-12-17 | Repository restructure (between phases, at the owner's request): the complete web platform moved into `website/` (git-history-preserving `git mv`) to make the repository Vercel-importable with Root Directory `website`; the content archive and engineering documents stay at the root. Build pipeline made deployment-ready (`postinstall: prisma generate`; `build = prisma migrate deploy && prisma db seed && next build`); SQLite location normalised to `website/prisma/custom.db` with a committed `.env.example`. Re-verified after the move: strict TypeScript + production build pass from `website/`, seed idempotent (36 courses / 145 mappings unchanged), fresh-database build (Vercel simulation) succeeds, production server smoke test 200/404 as expected. Vercel runtime requirement documented: request-time rendering needs the planned PostgreSQL `DATABASE_URL` (portable schema, no changes required). |
| 2026-12-17 | Phase 7 completed: digital library and reading interface. `/library` index (honest per-book states), `/library/[book]` book pages with typographic cover, editorial-status banner, contents list (readable chapters linked, planned chapters shown unlinked) and a "continue reading" affordance; immersive reader `/read/[book]/[chapter]` with Nastaliq-first typography (adjustable font size 16–28px and three leading modes), Arabic quotations in Amiri with ornamental brackets, gold-accented chapter headings, block renderer for all 20 content-block types (content-bearing types render verbatim; media/quiz/reference-row types render honest "arrives with the CMS" placeholders), sticky reading toolbar with live scroll progress, guest-safe reading-position persistence and bookmarks via localStorage (`useSyncExternalStore` on storage keys — no accounts needed, server-side progress arrives with Phase 10), and prev/next chapter navigation within the readable sequence. The A02 book enters the library as `A02-01` (course-scoped book code, decision progress-status/00-project-foundation/decisions/0003-public-draft-reading.md): all twelve chapters seeded as DRAFT content blocks converted verbatim from the preserved A02 editorial manuscripts by `scripts/extract-book-seed.py` → `prisma/seed-data/a02-book.ts` (1,722 blocks: paragraphs, headings, Arabic quotations, reference citations, tables, vocabulary, objectives, activities — reading time derived from Urdu word count); chapters 10–12 were drafted by the owner while Phase 7 was being built and entered through the placeholder-upgrade rule. Pre-CMS the seed synchronises content to the canonical manuscripts (owner source corrections reach the database), never writes status on existing rows, and freezes any chapter that has entered review or publication. Public-draft reading rule: an IN_PROGRESS book shares its DRAFT chapters publicly, every chapter page carrying the honest bilingual "editorial draft — pending scholarly review" banner; all other books serve PUBLISHED chapters only (`readableChapterStatuses` in `src/lib/library.ts`; catalogue book filters extended with `BOOK_STATUSES`). YE-01 remains PLANNED with an honest in-preparation state. Proxy slug gate extended to `/library/:path*` and `/read/:path*`; "Library" added to the primary navigation; A02 course page now links readable chapters into the reader and offers "Read draft chapters". Verified by `scripts/verify-phase7.ts` (data + block-parse + route + verbatim-content + link checks — all pass), phase 3/5/6 verifiers re-run clean, ESLint 0 errors, and a browser audit: Nastaliq rendering, RTL flow, column centering, toolbar/progress behaviour, font-size/bookmark controls and position restore all confirmed; line-heights tuned for Nastaliq after the audit. |
| 2026-12-17 | YE-01 library integration (Phase 7 extension) — `tsc --noEmit` clean; ESLint 0 errors (one pre-existing warning in verify-phase6.ts); production build pass; seed idempotent (YE-01 PLANNED→IN_PROGRESS one-way upgrade; 12 chapters × DRAFT; 2,469 blocks; A02-01 untouched at 1,722); `scripts/verify-phase7.ts` extended and all checks pass (both books verbatim-vs-seed, 24 drafted chapters, YE-01 reader/book/course/homepage routes, quiz multi-line paragraphs, all internal links resolve); phase 3/5/6/8 verifiers re-run clean (phase 3/6 assertions updated for the new honest states: book IN_PROGRESS, A01 outline from real drafted chapters, A01 CTA "Read draft chapters" with "In preparation" banner); browser audit (book page, TOC, reader chapter 1 with objectives/Arabic/toolbar, chapter 11 quiz options on separate lines via `whitespace-pre-line`, chapter 12, mobile 390px, dark mode) — Amiri 25.65px Arabic vs Nastaliq body confirmed by computed styles, dark-mode contrast computed 4.96:1 / 8.59:1 (WCAG AA), homepage hero caption containment confirmed programmatically. |
| 2026-12-17 | Phase 8 — TypeScript strict pass; ESLint 0 problems; production build pass (17 admin routes + /api/media; admin tree request-time rendered via `instant = false`); `scripts/verify-phase8.ts` all checks pass (13 anonymous admin paths 307-redirected by the proxy with a 12-byte body and zero admin bytes; forged-valid-session cookie renders all 16 admin pages + deep course/book/content pages with noindex; access key accepts/rejects correctly; CRUD round-trips for course/book/chapter/block; duplicate code and slug clashes refused; invalid block payload refused by the Zod schemas; PLANNED→PUBLISHED refused, full lifecycle reaches PUBLISHED with a PublicationVersion snapshot; audit rows written; media register-by-URL, upload through the local adapter, alt-text enforcement and in-use deletion refusal; public routes regress-checked); phase 3/5/6/7 verifiers re-run clean; browser audit with real sign-in (proxy redirect, access-key login, dashboard, courses, structure, content editor with Urdu Nastaliq and Arabic previews through the production renderer, media, settings, mobile 390px, dark mode) — defects found and fixed (admin grid items needed `min-width: 0` for tables/selects to scroll instead of stretching the page on mobile; long-option selects constrained; preview containers scroll wide reader tables; local storage path masked in the admin UI; dark-mode Draft badge contrast; bidi-isolated book codes) and re-verified to PASS. **Live deployment verified** (`website/scripts/verify-phase8-live.py`, 46/46 checks against the production deployment): public route regressions; 17 anonymous admin paths 307-redirect to `/admin/login` with no admin bytes; login page shows the configured access-key state and is noindexed; a wrong key is refused with the safe error and no cookie; the deployed server action signs in with the real key (303 → `/admin`, HMAC session cookie HttpOnly + Secure + SameSite=Lax); a tampered cookie is rejected by the proxy; eight authenticated admin pages render with correct headings, noindex, and the seeded A02-01 book visible. |
| 2026-12-17 | YE-01 entered the digital library (Phase 7 extension, owner's first drafting pass complete): all twelve Young Explorers chapters seeded as DRAFT content blocks converted verbatim from the owner's Urdu-first editorial rewrites by `scripts/extract-ye01-book-seed.py` → `prisma/seed-data/ye01-book.ts` (2,469 blocks: paragraphs, objectives, headings, Arabic quotations, folded locator citations, vocabulary for chapters 1–5, activities including the chapters 11–12 practical-activity pattern, tables, quiz items as multi-line paragraphs). The YE-01 manuscript dialect rules are documented in the extractor: objectives-heading variants, front-matter notes kept verbatim as leading paragraphs, `[link](url)` locators folded into citations the A02 way, references sections entering citation mode while گھر میں گفتگو discussion prompts stay paragraphs, and numbered quiz items opening their own paragraph with options folded in. The book follows the public-draft reading rule (decision 0003): a one-way PLANNED→IN_PROGRESS upgrade in the seed, chapters DRAFT, every chapter page carrying the honest bilingual editorial-draft banner; answer keys remain teacher material outside the reader. Paragraph blocks now render with `whitespace-pre-line` so quiz questions and options keep their manuscript line structure (no change for A02-01, whose paragraphs contain no newlines). The A01 course page now assembles its teaching outline from the real drafted chapters and offers "Read draft chapters" under the honest "In preparation" banner; the homepage hero badge became an "Editorial drafts — read now" link to `/library/ye-01` with an updated honest caption. Phase 3/6/7 verifiers updated for the new states. |
| 2026-12-17 | Planned-catalogue placeholders (library extension): the full approved planning scope of `progress-status/02-books-and-learning-content/books/README.md` v1.0 (Books & Manuscript Catalogue) now exists on the website as honest PLANNED entries — 35 core-textbook placeholders (every parent course except A02, whose real book exists; single-volume courses as `<COURSE>-01`, the code a future manuscript sync upgrades in place, multi-volume courses as course-level `<COURSE>` rows because the catalogue assigns no chapters to volumes) and 58 pathway editions (every title except YE-01), plus 505 planned chapter rows wherever an approved outline exists: the Master Curriculum Catalogue's per-course complete chapter lists and YE-03's approved twelve-chapter TOC (Urdu titles, linked to A07 under the documented working crosswalk, honestly noting that chapters 1–3 exist as first editorial drafts in the workspace). Generated verbatim by `website/scripts/extract-planned-books-seed.py` → `website/prisma/seed-data/planned-books.ts`; seeded through the same freeze rules as the manuscript syncs (fields sync only while PLANNED, chapters create-only with by-order slug adoption, anything beyond PLANNED belongs to the editorial workflow). No lessons, blocks or religious content — "a planned title is not a manuscript". Library UX: `/library` splits "Reading now" (readable manuscripts) from "In preparation — the planned catalogue" (93 dashed, clearly-labelled entries); planned books link to honest book pages carrying an "In preparation" banner and the approved outline with per-chapter Planned badges; course pages assemble teaching outlines from the placeholders; pathway pages list their full book lists; homepage features readable titles first. Script-aware title rendering (`titleLangFor`) keeps Urdu titles in Nastaliq/RTL while planned English outline titles render serif/LTR. `bookCodeSchema` widened to the documented real conventions (YE-01 / A02-01 / A05). Responsive defects found in the audit and fixed: BookCard/CourseCard content columns needed `min-w-0` + badge-row `flex-wrap` (nowrap badges with the fixed cover inflated grid tracks, causing a pre-existing 20px homepage overflow at 390px and a 1px overflow on the new library list). Verified: `scripts/verify-planned-catalogue.ts` 14/14 checks (structure, placeholder purity, seed fidelity, linkage, uniqueness); seed idempotent across reruns (second run creates nothing); phase 3/5/6/7 verifiers re-run clean (phase 7's library-count assertion updated for the new state); tsc/eslint clean; production build pass; browser audit at 390px and 1440px across 14 routes (no horizontal overflow; YE-03 page shows 12 planned Urdu chapters; A07 course page shows 16-chapter outline + 4 linked books; Young Explorers pathway lists all 8 titles; planned chapters 404 in the reader with the branded not-found body; admin books page renders the 95-book catalogue). |
| 2026-12-17 | Database engine switched to PostgreSQL everywhere (first Vercel import failed at `prisma migrate deploy`: `provider = "sqlite"` cannot serve request-time rendering in serverless, and the Vercel `DATABASE_URL` is a PostgreSQL connection string). `prisma/schema.prisma` provider changed to `postgresql`; migration history regenerated as a single PostgreSQL initial migration `20261217000000_init` (SQLite migration retired, no schema redesign needed — the Phase 3 portability rules held); `website/docker-compose.yml` (PostgreSQL 17) added for local development; `.env.example` and `website/README.md` updated with Neon/Vercel `DATABASE_URL` instructions; decision record `progress-status/00-project-foundation/decisions/0002-postgresql-everywhere.md`. One real engine difference found and fixed: PostgreSQL `LIKE` is case-sensitive, so catalogue search now uses Prisma `mode: "insensitive"` (`src/lib/catalogue.ts`). Verified against a real PostgreSQL 19 server in the sandbox: full `npm run build` (migrate deploy → seed → next build) succeeds, `verify-phase3.ts` 27/27 and `verify-phase6.ts` all pass (50 routes, 36 course pages, 61 internal links), seed idempotent across repeated runs (36 courses / 145 mappings / 5 schools / 5 pathways). |
| 2026-12-17 | YE-03 manuscript sync into the digital library (CAT-03): the Young Explorers Seerah book upgraded from its planned placeholder to an IN_PROGRESS public draft — chapters 1–6 seeded verbatim as DRAFT content blocks (479 blocks: paragraphs, objectives with the verbatim lead-in line, headings, Arabic Qur'an/Hadith quotations, reference citations including the ماخذی نوٹ and online-locator sections, vocabulary, activities) by the new `website/scripts/extract-ye03-book-seed.py` → `website/prisma/seed-data/ye03-book.ts`; chapters 7–12 carried as PLANNED outline rows from the approved twelve-chapter TOC; answer keys excluded as teacher material. (The owner drafted Chapters 5–6 while the sync was being built; the dynamic extractor picked them up — chapters 5 and 6 upgraded from their placeholder rows in place.) The extractor documents the YE-03 manuscript dialect, including a diacritic-density check that distinguishes densely-vocalised Qur'anic/Hadith Arabic from Urdu prose sharing the Arabic script (both the whole-line-bold rule and the multi-line verse collection rely on it), and the whole-line-bold lead-in label form „عربی متن: …“ whose following verse sequence (Surah Al-'Alaq 1–5) enters as one line-preserving arabic_text block (the renderer now keeps line breaks). The planned-books placeholder retired (92 remain; the retired row's order slot is consumed so later pathway editions keep their catalogue order; totals unchanged at 95 books / 529 chapters / now 3 readable manuscripts). Seed freeze rules match YE-01/A02-01 (one-way PLANNED→IN_PROGRESS / PLANNED→DRAFT upgrades; chapter 3's provisional TOC slug yielded to the manuscript's own; review/publication states frozen; re-seed idempotent). Visual-audit fixes: Urdu book-page h1 bottom padding (the ﷺ ligature paints below its line box and collided with the summary paragraph) and a BookCover honorific step-down (titles containing ﷺ render one type size smaller with tighter padding/leading so the stacked descender clears the code label — measured 15px clearance, exact-crop audit confirms; existing covers unchanged). Verified: `verify-planned-catalogue.ts` all checks (structure, purity, seed fidelity, linkage, uniqueness, YE-03 mixed state); `verify-phase7.ts` all checks extended with YE-03 (verbatim block fidelity, Zod parse, library/reader routes); phase verifiers; seed idempotent; tsc clean; production build pass; browser audit incl. mobile 390px and programmatic confirmation of the Arabic blockquote brackets/lang/ordering. |
| 2026-12-18 | Planned-catalogue live-verification coverage and the YE-04-era delivery: `website/scripts/verify-planned-live.py` extended for the four-readable catalogue (95 books / 541 chapters / "4 titles readable now", YE-04 linked from the index) with a full YE-04 section (book-page badge and scholarly-review banner, all twelve drafted chapter routes, chapter 1 Urdu title and editorial-draft banner, A02 course crosswalk) and a catalogue-totals sanity script (`check-catalogue-totals.ts`); the complete architecture + placeholder + YE-04 work pushed to GitHub `main` through `7fb5caf`. Delivery caveats recorded honestly: the new CI workflow file was rejected by the push credential (PAT without `workflow` scope) and awaits an owner push, and the production deployment failed during the build because the production database is unreachable — the live site currently serves cached error shells on all public routes while DB-free routes respond, and Vercel build rate limits blocked the day's earlier pushes (tracked as PLAT-01 in PENDING-WORK.md). 386 file-mode changes clobbered by sandbox tooling were restored before the push (one-off `website/scripts/restore-file-modes.sh`). Local checks: YE-04 seed verifier 9/9, lint 0 errors, tsc clean (pre-existing LayoutProps local-env quirk only), catalogue totals confirmed from the seed data. Local re-verification against a real PostgreSQL 17 (embedded binaries, the CI engine): the exact Vercel pipeline (`prisma migrate deploy` → `prisma db seed` → `next build`) passes and all six DB-backed verifiers are green (phase 3, 5, 6 — 50 routes/205 links, phase 7 — 4 manuscripts/48 drafted chapters/6,388 blocks/163 links, phase 8 — admin CRUD round-trips, and the planned-catalogue suite) after refreshing three stale YE-03-era assertions the run exposed (91 planned books / four manuscripts / 541 chapters; the phase-7 summary line; phase-6's E07 no-books check, now asserting the linked placeholder). Production failure therefore confirmed environmental: the unreachable database, not the code or the seed. |
