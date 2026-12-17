# The Muslim Generation

**Muslim Character — Knowing Allah · Living Islam · Building the Future**

The Muslim Generation is an Urdu-first Islamic education platform and curriculum
project. The repository contains the active web application, curriculum and book
manuscripts, scholarly research records, teaching resources, and project operations.

> **Project status:** The website roadmap records Phases 1–8 of 15 as complete.
> The curriculum and book manuscripts remain drafts unless a linked review record
> documents otherwise. No book is recorded as published, and no manuscript is
> described as scholar-approved without human evidence.

## Project status and content

Use the **[Progress and Status Dashboard](./progress-status/README.md)** for the
current project status, navigation, book-by-book progress, review gates, and
documented unresolved conflicts.

Project planning, curriculum architecture, references, teaching resources,
publishing guidance, and status records live in `progress-status/`. Active
course manuscripts, chapters, answer keys, assessments, source records, reviews,
and course assets live in [`courses/`](./courses/README.md). The [YE-04 — Discovering Islam course progress](./courses/YE-04-DISCOVERING-ISLAM-MY-FIRST-ISLAMIC-BELIEFS/YE-04-COMPLETION-STATUS_v1.0.md) provides chapter-level status for that course. The original
[repository migration report](./progress-status/09-progress-tracking/MIGRATION-REPORT.md)
records the earlier documentation reorganisation; the
[course relocation record](./progress-status/09-progress-tracking/COURSE-CONTENT-MIGRATION.md)
documents the current manuscript location.

## Web platform

The self-contained Next.js application is in [`website/`](./website/). Deploy
with `website/` as the Vercel Root Directory. Run its commands from that
directory:

```bash
cd website
cp .env.example .env
npm install
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

See [`website/README.md`](./website/README.md) for environment, database,
verification, and deployment instructions.

## Repository-level files

`CONTRIBUTING.md` describes contribution expectations, `CHANGELOG.md` records
changes, and `LICENSE-STATUS.md` records licensing information. Use the
[course directory](./courses/README.md) for manuscripts and the central
dashboard for project planning and status.
