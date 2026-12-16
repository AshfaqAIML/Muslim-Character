# Decision 0002 — PostgreSQL in Every Environment

- **Status:** Accepted
- **Date:** 2026-12-17
- **Decision owner:** Project owner (prompted by the first Vercel import); executed by engineering

## Context

The platform renders all public pages at request time and reads live database
data. The first Vercel import failed at `prisma migrate deploy`: the schema
declared `provider = "sqlite"` while a serverless deployment can never serve a
SQLite file at request time — and the `DATABASE_URL` configured on Vercel is a
PostgreSQL connection string. Until now the development sandbox used SQLite
only because no PostgreSQL server was available in it.

The data model (Phase 3) was deliberately written under portability rules —
no native enums, no scalar lists, no `Json` fields, portable scalar types —
so that this engine switch would require no schema redesign.

## Decision

Use PostgreSQL as the single database engine in every environment:

- `prisma/schema.prisma` declares `provider = "postgresql"`.
- Local development runs PostgreSQL 17 via `website/docker-compose.yml`.
- The development sandbox runs an embedded PostgreSQL binary with the same
  connection semantics.
- Vercel production uses a hosted PostgreSQL (recommended: Neon direct
  connection) through the same `DATABASE_URL` variable.
- The migration history was regenerated as a single PostgreSQL initial
  migration (`20261217000000_init`); the SQLite migration is retired.

The Phase 3 portability rules are kept as schema discipline (simpler
migrations, Zod-validated value domains at the service layer), not as an
engine-portability requirement.

## Consequences

- One engine everywhere: local, sandbox and production observe identical
  behaviour (collation, case sensitivity, constraint semantics).
- A real behavioural difference surfaced and was fixed: PostgreSQL `LIKE` is
  case-sensitive where SQLite was not, so catalogue search now uses
  Prisma `mode: "insensitive"`.
- Local development requires a PostgreSQL instance (Docker or hosted) — the
  "no external services" SQLite convenience is gone.
- Serverless request-time rendering works on Vercel, which SQLite could
  never support.

## Review trigger

Revisit if a future phase needs PostgreSQL-specific schema features that
break the portability rules (native enums, arrays, `Json` columns), or when
evaluating connection pooling (PgBouncer / `directUrl`) for higher traffic.
