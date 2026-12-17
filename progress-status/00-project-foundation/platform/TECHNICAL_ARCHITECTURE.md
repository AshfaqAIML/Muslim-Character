# TECHNICAL_ARCHITECTURE — The Muslim Generation

**Status snapshot:** Phase 4 of 15 complete (historical; see the current roadmap)
**Last updated:** 2026-12-16

> This architecture baseline predates later implementation phases. Its stack,
> module boundaries, and schema guidance remain reference material; use the
> [maintained development roadmap](DEVELOPMENT_ROADMAP.md) for current delivery
> status.

---

## 1. Stack decisions and rationale

The repository was inspected first: it contained no framework, no dependencies and no
application code (greenfield). Per the project blueprint, the recommended stack was adopted
and each version decision is documented below.

| Layer | Choice | Version (pinned) | Rationale |
| --- | --- | --- | --- |
| Framework | Next.js (App Router) | 16.5.2 | Blueprint recommendation; server components, route handlers, server actions and layouts map directly onto an LMS with public pages, reading interface, dashboards and admin. |
| UI runtime | React | 19.3.1 | Required by Next.js 16. |
| Language | TypeScript (strict) | ^5 | Blueprint requirement; strict mode enabled from day one. |
| Styling | Tailwind CSS | 4.3.3 | Blueprint recommendation; v4 CSS-first configuration with `@theme`. |
| UI components | shadcn/ui + Radix UI | vendored (Phase 4) | Blueprint recommendation. See §7 for the fallback executed in Phase 4. |
| ORM | Prisma | 6.19.3 | Blueprint recommendation. Version decision documented in §3. |
| Database | PostgreSQL | 15+ | Single engine for local, sandbox and Vercel production (decision `progress-status/00-project-foundation/decisions/0002-postgresql-everywhere.md`). |
| Validation | Zod | 4.6.7 | Chosen for request/field validation at service boundaries; 20 block-type schemas and status/slug rules in `src/lib/validation`. |
| Authentication | Auth library | — (Phase 10) | Decision (Auth.js v5 vs better-auth) deferred to Phase 10; requirements listed in §8. |
| Rich content editor | Tiptap or Lexical | — (Phase 8) | Decision deferred to Phase 8 when the CMS authoring experience is built. |
| File/media storage | S3-compatible object storage | — (Phase 8/13) | Local filesystem in sandbox; abstracted behind a storage service. |
| Testing | Vitest + Playwright | — (Phase 15) | Blueprint recommendation; type-check/build/lint gates run every phase. |
| Package manager | npm | 11.x | Available in the sandbox; lockfile committed. |
| Runtime | Node.js | 24.x | Sandbox runtime; Next.js 16 supports it. |

## 2. Module map

Fourteen modules were identified in this design baseline. The table describes
the original boundaries and dependencies; implementation state is tracked in
the maintained development roadmap, not by the phase labels in this table.

| # | Module | Route area (planned) | Phase | Depends on |
| --- | --- | --- | --- | --- |
| 1 | Public website | `src/app/(public)` | 5 | Design system (4) |
| 2 | Educational catalogue (schools, pathways, courses) | `src/app/(public)/schools`, `/courses` | 6 | Database (3), public shell (5) |
| 3 | Course management (admin) | `src/app/admin/courses` | 8 | CMS core (8), catalogue (6) |
| 4 | Digital library | `src/app/(public)/library` | 7 | Catalogue (6) |
| 5 | Reading interface | `src/app/(public)/read/[...]` | 7 | Library (7), design system (4) |
| 6 | User authentication | `src/lib/auth` + route handlers | 10 | Database (3) |
| 7 | Student dashboard | `src/app/(app)/dashboard` | 10 | Auth (10) |
| 8 | Teacher and guardian features | `src/app/(app)/guardian` | 10–11 | Auth (10), progress (11) |
| 9 | Administration dashboard | `src/app/admin` | 8 | Auth (10) — gated |
| 10 | Content management system | `src/app/admin/content` | 8 | Database (3) |
| 11 | Assessment system | `src/app/admin/assessments`, quiz runtime | 11 | CMS (8), progress (11) |
| 12 | Progress tracking | `src/lib/progress` + dashboards | 11 | Auth (10) |
| 13 | Search system | `src/lib/search`, `src/app/api/search` | 13 | Database (3), published content |
| 14 | Media management | `src/app/admin/media` | 8/13 | CMS (8), storage service |

**Dependency rule:** no module may import across another module's internals; shared code goes
to `src/lib` services or `src/components`.

## 3. Prisma version decision

- Prisma 8 is currently published only as a **release candidate** and removes the classic
  client-generation step (`prisma generate`), moving connection configuration into
  `prisma.config.ts` with driver adapters.
- Prisma 7 (stable) already requires the new config model and driver adapters.
- **Decision:** pin the mature stable line **Prisma 6.19.3**, which keeps `env("DATABASE_URL")`
  in `schema.prisma` and works against PostgreSQL in every environment. This minimises
  migration risk across the 15 development phases. Revisit an upgrade to Prisma 7/8 as a
  deliberate maintenance task after Phase 15, not mid-project.

## 4. Database strategy and schema discipline

- **Every environment uses PostgreSQL** (`progress-status/00-project-foundation/decisions/0002-postgresql-everywhere.md`):
  local development via `website/docker-compose.yml` (PostgreSQL 17), the
  development sandbox via an embedded PostgreSQL binary, Vercel production via
  a hosted PostgreSQL (e.g. Neon) — all through the same `DATABASE_URL`
  connection string. Schema and migrations are managed with `prisma migrate`;
  the migration history is a single PostgreSQL initial migration
  (`20261217000000_init`).
- The data model (Phase 3) was designed under portability rules so the engine
  switch needed no schema redesign. The rules are kept as schema discipline:
  1. **No native Prisma enums** — `String` fields with Zod-validated allowed
     values at the service layer.
  2. **No scalar lists / arrays** — model repeating data as relation tables.
  3. **No `Json` fields** — store serialised JSON in `String` columns with
     application-layer (de)serialisation helpers in `src/lib`.
  4. Standard portable types only (`String`, `Int`, `BigInt`, `Boolean`, `Float`,
     `DateTime`).
  5. Explicit `@id`/`@unique` naming and `onDelete` behaviour on every relation.
- One engine difference found during the switch and fixed in code: PostgreSQL
  `LIKE` is case-sensitive where SQLite was not, so catalogue search uses
  Prisma `mode: "insensitive"` (`src/lib/catalogue.ts`).
- Connections are split by role (Phase 7 deployment fix): the schema's
  `url` reads `DATABASE_URL_POOLED` (application traffic, seed and
  prerendering) while `directUrl` reads `DATABASE_URL` (migration engine
  only). Concurrent Vercel builds had exhausted the direct role's
  connection limit ("too many connections for role prisma_migration");
  after the split only `prisma migrate deploy` uses the direct connection.
- The CMS service layer (Phase 8) lives in `src/lib/cms/*` — every
  mutation checks permissions (`requirePermissionAs`), validates input
  with Zod, writes the change and records an `AuditLog` row. Publishing
  follows the shared status-transition matrix and writes an immutable
  `PublicationVersion` snapshot (decisions 0004–0006).
- Administration access is enforced at three layers (decision 0005):
  the proxy verifies the signed session cookie before routing (PPR
  shells can never leak to anonymous visitors), the `(dash)` layout
  re-checks the session server-side, and every server action re-checks
  permissions. Sign-in is access-key based until Phase 10.
- `prisma/schema.prisma` contains the full 40-model data model (Phase 3),
  designed and documented in `DATABASE_DESIGN.md`, following the rules above.

## 5. Folder structure

```
/home/z/my-project/            # repository root (content project archive)
├── website/                   # THE WEB PLATFORM — self-contained Next.js app
│   ├── prisma/
│   │   ├── schema.prisma      # data model — 40 models (DATABASE_DESIGN.md)
│   │   ├── migrations/        # PostgreSQL migration history
│   │   ├── seed.ts            # idempotent seed — blueprint structure only
│   │   └── seed-data/         # catalogue seed extracted from the preserved docs
│   ├── docker-compose.yml     # local development PostgreSQL 17
│   ├── public/                # static assets
│   ├── scripts/               # phase verifiers (verify-phase3…6.ts)
│   ├── src/
│   │   ├── app/               # App Router routes (see INFORMATION_ARCHITECTURE.md)
│   │   │   ├── (public)/      # public website, catalogue, library, reading (Phases 5–7)
│   │   │   ├── (app)/         # authenticated student/guardian/teacher area (Phase 10+)
│   │   │   ├── admin/         # CMS and administration (Phase 8+)
│   │   │   ├── (auth)/        # login, register, password reset (Phase 10)
│   │   │   ├── api/           # route handlers
│   │   │   ├── layout.tsx     # root layout (fonts, metadata, global providers)
│   │   │   └── globals.css    # Tailwind v4 theme tokens (extended in Phase 4)
│   │   ├── components/
│   │   │   ├── ui/            # shadcn/ui primitives (Phase 4)
│   │   │   └── [module]/      # feature components per module
│   │   ├── config/
│   │   │   └── site.ts        # brand + educational structure constants
│   │   ├── lib/               # framework-agnostic services (the ONLY layer touching Prisma)
│   │   │   ├── db.ts          # Prisma client singleton
│   │   │   ├── catalogue.ts   # schools, pathways, courses queries
│   │   │   ├── library.ts     # books, TOC, chapters, block parsing
│   │   │   └── validation/    # Zod schemas (common, 20 block types)
│   │   └── types/             # shared TypeScript types
│   ├── .env / .env.example    # environment (git-ignored / committed template)
│   └── package.json           # build = prisma migrate deploy → seed → next build
├── progress-status/           # project documentation, curriculum, content, and status
│   ├── 00-project-foundation/ # decisions, governance, and platform documentation
│   ├── 01-curriculum-architecture/
│   ├── 02-books-and-learning-content/
│   ├── 03-scholarly-research-and-references/
│   ├── 04-teaching-and-generation-toolkit/
│   ├── 05-assessment-and-quality-assurance/
│   ├── 06-publishing-and-production/
│   ├── 07-governance-and-safeguarding/
│   ├── 08-project-management/
│   └── 09-progress-tracking/
├── AGENTS.md                  # repository contribution and engineering rules
└── README.md                  # concise introduction and central status navigation
```

The web platform is deployed from the `website/` folder (Vercel Root Directory —
see `website/README.md`); all `npm`/`prisma` commands run from `website/`. The
application build is self-sufficient: `npm run build` runs
`prisma migrate deploy` and the idempotent seed before `next build`.

## 6. Layering and data flow

```
Route layer          src/app/**            Server Components, layouts, server actions
Service layer        src/lib/**            Business logic; the ONLY layer touching Prisma
Data layer           prisma/schema.prisma  Single source of truth for data
```

Rules:

1. **Routes never query Prisma directly** — always through `src/lib` service functions
   (`src/lib/courses.ts`, `src/lib/library.ts`, …). This keeps data access testable and
   swappable.
2. **No hardcoded catalogue** — schools, courses, books and lessons always come from the
   database or `src/config/site.ts` constants, never inline in page components.
3. **Structured content blocks** — chapters are stored as ordered, typed content blocks
   (see `CONTENT_ARCHITECTURE.md`), never as unstructured HTML blobs.
4. **Validation at boundaries** — every server action and route handler validates input
   with Zod schemas (from Phase 3 onward).
5. **Error handling** — services throw typed errors; routes map them to appropriate
   responses; user-facing messages are safe and localisable.

## 7. Component library and design system (Phase 4)

### shadcn/ui CLI fallback — executed

The `shadcn` CLI hangs in the development sandbox (registry connectivity), so the
documented fallback was executed in Phase 4: dependencies were installed manually
(`@radix-ui/react-*` primitives, `class-variance-authority`, `clsx`, `tailwind-merge`,
`lucide-react`) and the 20 base components were vendored under `src/components/ui`
following shadcn conventions — same architecture, same API surface, no design
compromise. Future shadcn additions can be ported manually the same way if needed.

### Design system

- Design tokens live in `src/app/globals.css` — Tailwind v4 `@theme` plus semantic
  custom properties (light and dark).
- The token mirror in `src/config/design-tokens.ts` gives scripts access to the same
  values and enables drift checking.
- `scripts/verify-phase4.ts` verifies token drift and WCAG AA contrast; it runs in the
  phase quality gates (§10).
- Webfonts (Source Serif 4, Geist, Geist Mono, Noto Nastaliq Urdu, Amiri) load via
  `next/font` in the root layout (`src/app/layout.tsx`).
- `DESIGN_GUIDELINES.md` is the binding brand reference; `/design-system` is the living
  style guide.

## 8. Authentication requirements (decided in Phase 10)

- Email/password credentials with hashed passwords (bcrypt/argon2) and secure session
  management; consider a maintained library (Auth.js v5 or better-auth) vs a
  self-hosted credentials implementation — evaluate in Phase 10.
- Roles: `student`, `guardian`, `teacher`, `author`, `scholar` (reviewer), `editor`,
  `admin` — stored in the database, enforced server-side.
- **Children's privacy:** Young Explorers (7–10) and other minors require
  guardian-linked accounts; no public profiles, no child-to-child messaging, minimal data
  collection. These requirements are contractual, not optional.
- Server-side authorisation checks on every admin/teacher route and API.

## 9. Environment and configuration

- `.env` (git-ignored) holds `DATABASE_URL`; `.env.example` is committed as documentation.
- Any future secrets (auth secrets, storage keys) follow the same pattern.
- `next.config.ts` stays minimal; middleware is introduced only when authentication
  requires route protection (Phase 10).

## 10. Quality gates (every phase)

1. `npx tsc --noEmit` — clean.
2. `npx eslint src` — clean.
3. `npm run build` — production build succeeds.
4. Dev server serves on port 3000 and the preview check passes.
5. Documentation updated (`DEVELOPMENT_ROADMAP.md` status column).

## 11. Known limitations (honest status)

- **notFound() status under Cache Components/PPR (Phase 5):** on dynamic-param routes
  (`/schools/[school]`, `/pathways/[pathway]`), Next 16 commits the streaming shell
  (HTTP 200) before the page runs, so `notFound()` cannot change the status code
  (`dynamicParams = false` was removed under Cache Components; framework fix in progress —
  github.com/vercel/next.js/discussions/98310). Mitigations shipped in Phase 5:
  `src/proxy.ts` answers invalid slug syntax with a real 404 before routing, and the
  branded not-found boundary is `noindex`, so unknown URLs are never indexed. Revisit
  when the framework API lands.
- The public website is request-time rendered (`instant = false` on catalogue routes) —
  correct for CMS-driven content, but without static-shell caching. Performance
  optimisation (cached holes, `"use cache"`) is deliberately deferred to Phase 14.
- The `shadcn` CLI does not work in the sandbox; component sources are vendored and
  future additions must be ported manually (see §7).
- No unit/E2E test suites yet; Vitest/Playwright arrive with Phase 15 (phase smoke
  tests exist: `scripts/verify-phase3.ts`, `verify-phase4.ts`, `verify-phase5.ts`).
- The contact email in `src/config/site.ts` is deployment configuration derived from the
  platform name — confirm the real address per environment before launch.
