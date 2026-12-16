# The Muslim Generation

A complete digital home for Islamic knowledge, character, learning and leadership —
a premium, Urdu-first Islamic educational platform (full-stack LMS).

## Documentation

| Document | Purpose |
| --- | --- |
| [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) | Vision, educational structure, current status |
| [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) | Stack decisions, module map, folder structure, data flow |
| [INFORMATION_ARCHITECTURE.md](./INFORMATION_ARCHITECTURE.md) | Complete sitemap, page models, navigation, user journeys |
| [DATABASE_DESIGN.md](./DATABASE_DESIGN.md) | Data model, block types, lifecycle, indexes, seed policy |
| [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) | The 15 implementation phases and verification log |
| [DESIGN_GUIDELINES.md](./DESIGN_GUIDELINES.md) | Design philosophy, typography, RTL/LTR, accessibility |
| [CONTENT_ARCHITECTURE.md](./CONTENT_ARCHITECTURE.md) | Content hierarchy, block types, religious accuracy policy |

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

## Status

Phase 3 of 15 (database design and application architecture) is complete.
See `DEVELOPMENT_ROADMAP.md` for what comes next.
