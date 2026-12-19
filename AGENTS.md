<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:project-agent-rules -->

## The Muslim Generation — project rules

1. Read the foundation documents before making changes:
   `progress-status/00-project-foundation/platform/PROJECT_OVERVIEW.md`,
   `TECHNICAL_ARCHITECTURE.md`, `INFORMATION_ARCHITECTURE.md`,
   `DATABASE_DESIGN.md`, `DEVELOPMENT_ROADMAP.md`, `DESIGN_GUIDELINES.md`,
   and `CONTENT_ARCHITECTURE.md` (all under
   `progress-status/00-project-foundation/platform/`).
2. Never hardcode the course catalogue; content is database-driven via the CMS.
3. Never invent course titles, book names, lessons or religious content.
4. The database engine is PostgreSQL in every environment
   (`progress-status/00-project-foundation/decisions/0002-postgresql-everywhere.md`); keep the schema
   discipline — no native enums, no scalar lists, no Json fields
   (see TECHNICAL_ARCHITECTURE.md §4).
5. Routes never query Prisma directly — data access goes through `src/lib` services.
6. Use logical CSS properties (`ms-*`, `me-*`, `text-start`, …) for RTL/LTR safety.
7. Update
   `progress-status/00-project-foundation/platform/DEVELOPMENT_ROADMAP.md`
   (status + verification log) at the end of every phase.
8. Build pages from the design-system primitives in `src/components` and semantic tokens
   only — never hardcode colours or restyle components ad hoc; consult
   `DESIGN_GUIDELINES.md` and `/design-system`.
9. The web platform lives in `website/` — run all `npm`, `prisma` and
   `npx tsx scripts/...` commands from that folder; the repository root holds
   repository-level files and `progress-status/` holds the content archive,
   status system and engineering documents. Deployment targets the
   `website/` folder as the Vercel Root Directory.

<!-- END:project-agent-rules -->
