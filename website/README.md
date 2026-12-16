# The Muslim Generation — Web Platform

The complete, self-contained Next.js application of the Muslim Character project:
a premium, Urdu-first Islamic educational platform (full-stack LMS).

This folder is the deployable web application. The repository root holds the
project's content archive (charter, curriculum architecture, scholarly
frameworks, prompt library, publishing templates) — see the root `README.md`.

> **Status:** Phase 6 of 15 — public website, schools, pathways, the full
> 36-course catalogue (honest "planned" states only; no invented content) and
> learning resources. CMS, authentication and learner features arrive in
> later phases (see `DEVELOPMENT_ROADMAP.md` in the repository root).

## Tech stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript (strict) ·
Tailwind CSS v4 · Prisma 6 · SQLite (development) / PostgreSQL (production)

## Requirements

- Node.js 20 or later
- npm

## Local development

```bash
cp .env.example .env        # SQLite database — no external services needed
npm install                 # also generates the Prisma client (postinstall)
npx prisma migrate deploy   # create / update the local SQLite database
npx prisma db seed          # seed blueprint structure (idempotent)
npm run dev                 # http://localhost:3000
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Apply migrations, seed, then production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |
| `npx prisma studio` | Browse the database |
| `npx tsx scripts/verify-phase3.ts` | Data-layer smoke test (27 checks) |
| `npx tsx scripts/verify-phase4.ts` | Design-system verifier (tokens + WCAG AA) |
| `npx tsx scripts/verify-phase5.ts` | Public-website smoke test (52 checks) |
| `npx tsx scripts/verify-phase6.ts` | Catalogue + course pages verifier (dev server on :3000) |

## Deploying to Vercel

1. Open <https://vercel.com/new> and import this repository from GitHub.
2. Framework preset: **Next.js** (detected automatically).
3. **Root Directory: `website`** — this is the important setting.
4. Environment variables: add `DATABASE_URL` (see *Database* below).
5. Leave Build Command and Install Command on their defaults:
   `npm install` runs `prisma generate` (postinstall) and
   `npm run build` applies migrations, seeds and builds in one step.

### Database on Vercel (read this before deploying)

The Prisma schema is deliberately portable between SQLite (development) and
PostgreSQL (production) — no enums, no scalar lists, no JSON fields — so no
schema changes are needed to move engines.

All public pages currently render at **request time** (`instant = false`) and
read live database data. A serverless function cannot serve a SQLite file at
request time, so:

- With a SQLite `DATABASE_URL` (e.g. `file:./vercel.db`) the **build
  succeeds** — migrations, seed and static generation all run — but pages
  **error at request time**.
- To serve real traffic on Vercel, point `DATABASE_URL` at a hosted
  PostgreSQL database (for example Vercel Postgres or Neon), then run
  `npx prisma migrate deploy` once against it. This is the production path
  the project has always planned (`DATABASE_DESIGN.md`, root repository).

## Project documentation

Architecture, database design, information architecture, design guidelines and
the development roadmap live in the repository root — see the root
`README.md` for the full index.
