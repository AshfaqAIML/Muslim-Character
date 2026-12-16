# PROJECT_OVERVIEW — The Muslim Generation

**Status:** Phase 4 of 15 complete (brand identity and design system)
**Last updated:** 2026-12-16

---

## 1. Vision

The Muslim Generation is a complete digital educational ecosystem dedicated to developing knowledgeable, spiritually aware, morally responsible and confident Muslims. It is **not** a blog, a static educational website or a collection of PDF downloads — it is a scalable, full-stack learning management platform.

The platform brings together:

- Islamic knowledge, faith and Muslim identity
- Quranic and Hadith education
- Seerah and Islamic jurisprudence (fiqh)
- Character (akhlaq) and spirituality
- Muslim family and relationships
- Contemporary issues and Islamic civilisation
- Leadership and personal development

### Brand concept

> A complete digital home for Islamic knowledge, character, learning and leadership.

Key positioning attributes: full-stack platform · Urdu-first · RTL and LTR · future-ready LMS.

---

## 2. Educational architecture

### 2.1 Five schools

| School | Educational focus |
| --- | --- |
| **A** | Foundations of Islam and Muslim Identity |
| **B** | Character, Spirituality and Personal Development |
| **C** | Muslim Family and Relationships |
| **D** | Islam and the Modern World |
| **E** | Islamic Civilisation, Leadership and the Future |

### 2.2 Age-based learning pathways

| Pathway | Ages |
| --- | --- |
| Young Explorers | 7–10 |
| Growing Muslims | 11–13 |
| Muslim Teens | 14–17 |
| Young Adult Muslims | 18–24 |
| Adult and Family Education | all ages / families |

### 2.3 Content hierarchy

```
Programme → School → Course → Pathway → Book → Volume → Unit → Chapter → Lesson
                                                              ├→ Activities
                                                              └→ Assessments
```

The wider planning blueprint anticipates approximately **36 courses, 50 core volumes and 15 supplementary resources**. These are planning figures only — the catalogue must never be hardcoded. Unfinished courses and books are represented as **editable planned entries** in the CMS.

### 2.4 Initial demonstration course

| Field | Value |
| --- | --- |
| Course code | **A01** |
| Course name | **Knowing Allah** |
| Initial book | **YE-01 — میرا پہلا سفر: اللہ تعالیٰ کی معرفت** |
| Educational stage | Young Explorers |
| Target age | 7–10 |
| Primary language | Urdu |
| Supporting language | Arabic, with Urdu translations |

Book content will be added progressively through the platform's content management system.

---

## 3. Core product requirements

The finished platform must support:

1. A premium public-facing website and homepage
2. An educational schools directory
3. Course discovery and enrolment
4. Books, volumes, units, chapters and lessons
5. A beautiful digital reading experience
6. Urdu, Arabic and English content with full RTL/LTR layouts
7. Student registration and learning dashboards
8. Learning progress tracking
9. Quizzes, assignments and assessments
10. Bookmarks and saved lessons
11. An administrator dashboard
12. A complete content management system (CMS)
13. A teacher- and guardian-friendly learning experience
14. Content review and scholarly publication workflows
15. Search across courses, books and lessons
16. Responsive desktop, tablet and mobile experiences

---

## 4. Language and religious orientation

- **Urdu** is the primary language of instruction.
- **Arabic** is used for original Islamic texts (Quran, Hadith, du'a) with Urdu translations.
- **English** is supplementary.
- The educational orientation is responsibly **Sunni Hanafi, South Asian Ahl-e-Sunnat**.
- Religious quotations and references are **never fabricated**. Original sources are distinguished from explanations. Qualified human scholarly verification is required before publication.

---

## 5. Technical snapshot

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) + React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| UI components | shadcn/ui + Radix UI (added in Phase 4) |
| Database | PostgreSQL (production) / SQLite (sandbox development) |
| ORM | Prisma 6 |
| Testing | Vitest + Playwright (introduced from Phase 15, smoke checks earlier) |

Full details and rationale: see `TECHNICAL_ARCHITECTURE.md`.

---

## 6. Documentation map

| Document | Purpose |
| --- | --- |
| `PROJECT_OVERVIEW.md` | This file — vision, structure and status |
| `TECHNICAL_ARCHITECTURE.md` | Stack decisions, modules, folder structure, data flow |
| `INFORMATION_ARCHITECTURE.md` | Complete sitemap, page content models, navigation, user journeys |
| `DATABASE_DESIGN.md` | Data model, block types, lifecycle, indexes, seed policy |
| `DEVELOPMENT_ROADMAP.md` | The 15 implementation phases, dependencies, definition of done |
| `DESIGN_GUIDELINES.md` | Design philosophy, typography, colour, RTL/LTR, accessibility |
| `CONTENT_ARCHITECTURE.md` | Content hierarchy, block types, language policy, review workflow |

---

## 7. Current status (end of Phase 4)

Completed:

- **Phase 1:** repository inspected (greenfield confirmed), stack initialised (Next.js 16 +
  TypeScript strict + Tailwind v4 + Prisma 6), foundation documents written, build verified.
- **Phase 2:** complete information architecture designed and documented; route-group
  skeletons created (`INFORMATION_ARCHITECTURE.md`).
- **Phase 3:** full data model designed, migrated and seeded — 40 Prisma models covering
  catalogue, library, structured content blocks (20 types), religious source references,
  RBAC, progress, assessments, review workflow, versioning and audit; Zod validation layer;
  service layer with typed queries; 27-check smoke test passing (`DATABASE_DESIGN.md`).
- **Phase 4:** premium brand identity and design system implemented and verified —
  Tailwind v4 design tokens (deep emerald, warm ivory, muted gold; light and dark
  semantics), Urdu/Arabic/Latin webfonts, 20 UI primitives on Radix + CVA, site and
  domain components, original khatam geometric patterns, light/dark theming with
  no-flash switching, and the `/design-system` living style guide; token drift and
  WCAG AA contrast verified by `scripts/verify-phase4.ts` (`DESIGN_GUIDELINES.md`).

Next phase: Phase 5 — homepage and complete public website, built from the Phase 4
design-system primitives. Not yet started (by design): public pages (Phase 5),
catalogue pages (Phase 6), library/reader (Phase 7), CMS (Phase 8), review workflow
(Phase 9), auth (Phase 10), assessments (Phase 11), multilingual polish (12),
search (13), refinement (14), hardening/deployment (15). See
`DEVELOPMENT_ROADMAP.md`.
