# The Muslim Generation

**Muslim Character — Knowing Allah · Living Islam · Building the Future**

A complete digital home for Islamic knowledge, character, learning and leadership —
a premium, Urdu-first Islamic educational platform (full-stack LMS), together with the
project's content archive: charter, curriculum architecture, scholarly frameworks,
prompt library and publishing templates.

> **Project status:** The web platform is in active development (see the roadmap below).
> The content archive establishes the project charter, curriculum architecture, production
> rules and prompt library. It does not yet contain completed textbooks. No manuscript is
> to be described as religiously verified or scholar-approved until the documented review
> process has been completed by qualified people.

## What is in this repository

| Path | Contents |
| --- | --- |
| `src/`, `prisma/`, `public/` | **The web platform** — Next.js 16 application code, database schema and migrations |
| `docs/`, `curriculum/`, `prompts/`, `templates/` | **Content project archive** — charter, curriculum and book catalogues, scholarly reference framework, production prompts, publishing templates |
| `assets/` | Visual references and image attributions |
| `project-management/` | Milestones, roadmap and status dashboards for the content programme |
| Root `*.md` files | Platform engineering documentation (architecture, database, design, IA, roadmap) |

## Platform documentation

| Document | Purpose |
| --- | --- |
| [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) | Vision, educational structure, current status |
| [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) | Stack decisions, module map, folder structure, data flow |
| [INFORMATION_ARCHITECTURE.md](./INFORMATION_ARCHITECTURE.md) | Complete sitemap, page models, navigation, user journeys |
| [DATABASE_DESIGN.md](./DATABASE_DESIGN.md) | Data model, block types, lifecycle, indexes, seed policy |
| [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) | The 15 implementation phases and verification log |
| [DESIGN_GUIDELINES.md](./DESIGN_GUIDELINES.md) | Design philosophy, typography, RTL/LTR, accessibility |
| [CONTENT_ARCHITECTURE.md](./CONTENT_ARCHITECTURE.md) | Content hierarchy, block types, religious accuracy policy |

Key content-project documents: [Master Project Charter](./docs/MASTER_PROJECT_CHARTER_v1.0.md) ·
[Curriculum catalogue](./curriculum/catalogue/MASTER_CURRICULUM_CATALOGUE_v1.0.md) ·
[Source and scholarly reference framework](./docs/ISLAMIC_SOURCE_AND_SCHOLARLY_REFERENCE_FRAMEWORK_v1.0.md) ·
[Textbook YE-01 specification](./curriculum/textbooks/YE-01-MY-FIRST-JOURNEY-TO-KNOWING-ALLAH/BOOK_SPECIFICATION_AND_PROPOSED_TOC_v1.0.md)

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 ·
Prisma 6 · SQLite (development) / PostgreSQL (production)

## Getting started

```bash
npm install
npx prisma generate        # generate the Prisma client
npx prisma db seed         # seed blueprint structure (idempotent)
npm run dev                # start the dev server on http://localhost:3000
```

Environment: copy `.env.example` to `.env` and set `DATABASE_URL`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |
| `npx prisma db seed` | Seed blueprint structure (idempotent) |
| `npx tsx scripts/verify-phase3.ts` | Data-layer smoke test (27 checks) |
| `npx tsx scripts/verify-phase4.ts` | Design-system verifier (tokens + WCAG AA) |
| `npx tsx scripts/verify-phase5.ts` | Public-website smoke test (52 checks) |

## Status

Phase 5 of 15 (public website and homepage) is complete — the public site, all five
schools and pathways, and the catalogue are live on the dev server.
See `DEVELOPMENT_ROADMAP.md` for what comes next.
