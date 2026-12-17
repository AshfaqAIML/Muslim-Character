# The Muslim Generation — Web Platform

The complete, self-contained Next.js application of the Muslim Character project:
a premium, Urdu-first Islamic educational platform (full-stack LMS).

This folder is the deployable web application. The repository root holds the
project's content archive (charter, curriculum architecture, scholarly
frameworks, prompt library, publishing templates) — see the root `README.md`.

> **Status:** Phase 7 of 15 — public website, schools, pathways, the full
> 36-course catalogue and the digital library with its reading interface
> (the A02 book's chapters 1–9 are shared as clearly-labelled editorial
> drafts; nothing is presented as scholar-approved before it is). CMS,
> authentication and learner features arrive in later phases (see
> `DEVELOPMENT_ROADMAP.md` in the repository root).

## Tech stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript (strict) ·
Tailwind CSS v4 · Prisma 6 · PostgreSQL (all environments — see
`docs/decisions/0002-postgresql-everywhere.md` in the repository root)

## Requirements

- Node.js 20 or later
- npm
- A PostgreSQL database — locally via Docker (`docker compose up -d`) or any
  hosted instance (e.g. a free Neon project)

## Local development

```bash
cp .env.example .env        # PostgreSQL URL (matches docker-compose.yml)
docker compose up -d         # start the local PostgreSQL 17 database
npm install                  # also generates the Prisma client (postinstall)
npx prisma migrate deploy   # create / update the database schema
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
| `npx tsx scripts/verify-phase7.ts` | Library + reader verifier (server on :3000) |

## Deploying to Vercel

1. Open <https://vercel.com/new> and import this repository from GitHub.
2. Framework preset: **Next.js** (detected automatically).
3. **Root Directory: `website`** — this is the important setting.
4. Environment variables: add `DATABASE_URL` pointing at a hosted PostgreSQL
   database (see below).
5. Leave Build Command and Install Command on their defaults:
   `npm install` runs `prisma generate` (postinstall) and
   `npm run build` applies migrations, seeds and builds in one step.

### Database on Vercel (read this before deploying)

All public pages render at **request time** and read live database data, so
Vercel needs a reachable PostgreSQL database. The engine is PostgreSQL in
every environment (`docs/decisions/0002-postgresql-everywhere.md`), and the
connections are split by role (fixes the "too many connections for role
prisma_migration" build failures seen with concurrent builds):

- `DATABASE_URL_POOLED` — application traffic, seed and build-time
  prerendering (pooled host, e.g. `pooled.db.prisma.io`)
- `DATABASE_URL` — the migration engine only (direct host, `db.prisma.io`)

With the **Prisma Postgres** marketplace integration the Storage tab sets
both variables automatically — no dashboard action is needed. With any other
provider (e.g. Neon), set both environment variables yourself:
`DATABASE_URL_POOLED` to the provider's pooled connection string and
`DATABASE_URL` to its direct connection string.

Each deploy runs `prisma migrate deploy` (creates the schema on the first
deploy) and `prisma db seed` (idempotent upserts), then builds. Rapid
successive pushes start concurrent builds; if one ever fails with a
connection error, redeploy it — the next build succeeds once the role's
connections are released.

## Project documentation

Architecture, database design, information architecture, design guidelines and
the development roadmap live in the repository root — see the root
`README.md` for the full index.
