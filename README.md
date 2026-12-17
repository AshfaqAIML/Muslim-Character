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

## Course and manuscript progress

Use these two indexes to see the planned curriculum and the actual progress of its textbooks:

- [Course directory — all 36 parent courses](./curriculum/courses/README.md)
- [Live course progress dashboard](./progress/COURSE-STATUS.md)
- [Books & Manuscript Catalogue — 50 core volumes, five pathway series and 15 supplementary resources](./books/README.md)

The dashboard lists drafted chapters and answer keys for active workspaces, and tracks source collation, scholarly review, educational review and publication separately. Planned course titles are not counted as completed manuscripts.

## Curriculum work tracker

The central [PENDING-WORK.md](./PENDING-WORK.md) records outstanding tasks by course, including source editions, manuscript rewrites, scholarly review and publication gates. The current active content-production focus is YE-03 (Young Explorers). YE-01 and A02 remain in progress with their own review requirements.

## What is in this repository

| Path | Contents |
| --- | --- |
| [`website/`](./website) | **The web platform** — the complete, self-contained Next.js 16 application (source, Prisma schema, migrations, seed, public assets, phase verifiers). Deploy this folder on Vercel. |
| `curriculum/`, `prompts/`, `docs/`, `templates/` | **Content project archive** — charter, curriculum and book catalogues, scholarly reference framework, production prompts, publishing templates |
| `assets/` | Visual references and image attributions |
| `project-management/` | Milestones, roadmap and status dashboards for the content programme |
| Root `*.md` files | Platform engineering documentation (architecture, database, design, IA, roadmap) |

## Web platform quick start

```bash
cd website
cp .env.example .env
npm install
npx prisma migrate deploy
npx prisma db seed
npm run dev          # http://localhost:3000
```

Full commands, phase verifiers and the Vercel deployment guide:
[`website/README.md`](./website/README.md).

## Deploying to Vercel

1. Import this repository at <https://vercel.com/new> (Framework preset:
   **Next.js**).
2. Set **Root Directory** to `website`.
3. Add the `DATABASE_URL` environment variable — see the *Database on Vercel*
   section in [`website/README.md`](./website/README.md) before serving
   traffic.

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

## Status

Phase 6 of 15 (schools, pathways and course catalogue) is complete — the public
site, all five schools and pathways, the full 36-course catalogue with honest
"planned" states, and learning resources are live on the dev server.
See `DEVELOPMENT_ROADMAP.md` for what comes next.
