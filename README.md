# The Muslim Generation

**Muslim Character — Knowing Allah · Living Islam · Building the Future**

> **اردو اوّل اسلامی تعلیمی پلیٹ فارم اور نصابی منصوبہ** — an Urdu-first Islamic educational
> platform and curriculum project: a five-school curriculum architecture, a manuscript
> production line for verified Urdu textbooks, and a premium Next.js reading platform.

[![Platform](https://img.shields.io/badge/platform-phases_8_of_15-2f9e6e)](./progress-status/00-project-foundation/platform/DEVELOPMENT_ROADMAP.md)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](./website/README.md)
[![React](https://img.shields.io/badge/React-19-61dafb)](./website/README.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)](./website/README.md)
[![Prisma](https://img.shields.io/badge/Prisma-6_and_PostgreSQL-2d3748)](./website/README.md)
[![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8)](./website/README.md)
[![Licence](https://img.shields.io/badge/licence-none_granted-d97706)](./LICENSE-STATUS.md)

**[Production deployment](https://muslim-character.vercel.app)** ·
[Progress dashboard](./progress-status/README.md) ·
[Course directory](./courses/README.md) ·
[Web platform](./website/README.md) ·
[Development roadmap](./progress-status/00-project-foundation/platform/DEVELOPMENT_ROADMAP.md)

---

## Contents

1. [About the project](#about-the-project)
2. [The platform at a glance](#the-platform-at-a-glance)
3. [Educational architecture](#educational-architecture)
4. [System architecture](#system-architecture)
5. [Content pipeline and honesty gates](#content-pipeline-and-honesty-gates)
6. [Data model](#data-model)
7. [Progress](#progress)
8. [Repository map](#repository-map)
9. [Running the platform locally](#running-the-platform-locally)
10. [Documentation index](#documentation-index)
11. [Contributing and licence](#contributing-and-licence)

---

## About the project

The Muslim Generation is an Islamic education platform built around one conviction: the
next generation deserves **beautiful, verifiable, Urdu-first Islamic education**. The
repository brings three endeavours together:

- **A curriculum architecture** — five schools and five learner pathways spanning 36
  parent courses, specified down to 493 curated chapter outlines, 57 book
  specifications and 41 consolidated chapter-outline planning documents (A01–E07
  and the Young Explorers editions YE-01–YE-05).
- **A manuscript production line** — 41 course workspaces producing Urdu-first chapter
  manuscripts, separate teacher answer keys, original non-depictive SVG visuals and
  chapter-specific source registers, under a responsible Sunni Hanafi and South Asian
  Ahl-e-Sunnat educational orientation.
- **A web platform** — a self-contained Next.js 16 application (this repository's
  [`website/`](./website/)) offering the public course catalogue, a digital library with
  an immersive RTL reader, and a full admin content-management system.

> **The honesty principle.** No book is presented as published, and no manuscript is
> described as scholar-approved, unless a linked review record documents it. Every
> readable chapter carries an *editorial-draft* banner; courses without manuscripts
> appear as clearly-labelled planned placeholders; religious quotations are carried
> verbatim from recorded source locators — never generated.

---

## The platform at a glance

| Dimension | Current state |
| --- | --- |
| Platform build | Phases 1–8 of 15 complete — `█████▍░░░░ 53%` |
| Curriculum | 5 schools · 5 learner pathways · 36 parent courses |
| Architecture blueprints | 493 chapter outlines · 57 book specifications · 56 pathway-edition specs · 41 consolidated chapter-outline documents (A01–E07 and YE-01–YE-05) |
| Digital library | 95 books · 541 chapters — `48` readable drafted + `493` planned outline rows |
| Readable manuscripts | 4 labelled editorial drafts — YE-01, A02-01, YE-03, YE-04 |
| Seeded content blocks | 6,387 (Urdu, Arabic, English, verses, hadith, references, images) |
| Manuscript drafting | 191 of 207 planned chapters drafted across 16 active workspaces |
| Database | PostgreSQL · 40-model Prisma schema · Zod-validated service layer |

---

## Educational architecture

Content follows one flexible hierarchy, from the whole programme down to a single lesson:

```mermaid
flowchart LR
    P["Programme"] --> S["School<br/>(A–E)"] --> C["Parent course<br/>(36 planned)"] --> PA["Pathway<br/>(5 learner contexts)"] --> B["Book<br/>core textbook or pathway edition"] --> V["Volume"] --> U["Unit"] --> CH["Chapter"] --> L["Lesson"]
    CH --> CB1["Structured content blocks"]
    L --> CB2["Structured content blocks"]
```

### The five schools

| School | Focus | Courses | Manuscript status |
| --- | --- | :---: | --- |
| **A** | Foundations of Islam and Muslim Identity | 8 | In progress — complete first-draft sets in A02, A05, A06, A07 and A08; A03 paused at 10/12; A04 planned |
| **B** | Character, Spirituality and Personal Development | 6 | In progress — B01, B02, B03, B04 and B05 initial first-draft sets complete; B06 at 5/12; YE-05 pathway edition at 5/12 |
| **C** | Muslim Family and Relationships | 7 | Planned |
| **D** | Islam and the Modern World | 8 | In progress — D01/D02 draft sets exist; D03 has 17 chapters authorised for sequential working-draft production; specialist review and approval remain pending |
| **E** | Islamic Civilisation, Leadership and the Future | 7 | Planned |

### The five learner pathways

Every parent course is adapted into age-appropriate editions through the pathway layer:

```mermaid
flowchart LR
    subgraph SCHOOLS["Five schools — 36 parent courses"]
        direction TB
        A["A — Foundations of Islam and Muslim Identity (8)"]
        B["B — Character, Spirituality and Personal Development (6)"]
        C["C — Muslim Family and Relationships (7)"]
        D["D — Islam and the Modern World (8)"]
        E["E — Islamic Civilisation, Leadership and the Future (7)"]
    end
    subgraph PATHWAYS["Five learner pathways — 56 edition specifications"]
        direction TB
        YE["Young Explorers · ages 7–10<br/>familiarity, affection, simple habits"]
        GM["Growing Muslims · ages 11–13<br/>identity and reliable foundations"]
        MT["Muslim Teens · ages 14–17<br/>informed identity and reasoning"]
        YA["Young Adult Muslims · ages 18–24<br/>deeper study, adult responsibilities"]
        AF["Adult and Family Education · 25+<br/>family learning, responsible practice"]
    end
    SCHOOLS <-- "pathway editions" --> PATHWAYS
```

Full definitions: [`LEARNER_PATHWAYS.md`](./progress-status/01-curriculum-architecture/LEARNER_PATHWAYS.md) ·
[Master curriculum catalogue](./progress-status/01-curriculum-architecture/catalogue/MASTER_CURRICULUM_CATALOGUE_v1.0.md) ·
[Master course-and-book architecture](./progress-status/01-curriculum-architecture/MASTER-COURSE-AND-BOOK-ARCHITECTURE_v1.0.md)

---

## System architecture

A single deployable Next.js application serves the public site, the reader and the admin
CMS; an edge proxy gates every administrative route.

```mermaid
flowchart TB
    V["Learners and visitors"] --> PX["Edge proxy — src/proxy.ts"]
    A["Administrators"] --> PX
    PX -->|"/ · /courses · /schools · /pathways · /library"| PUB["Public site<br/>React Server Components"]
    PX -->|"/admin — 307 to login without a valid session"| CMS["Admin CMS<br/>17 dashboard pages"]
    PUB --> RD["Immersive RTL reader<br/>/read/[book]/[chapter]"]
    PUB --> SV["Service layer<br/>Zod-validated repositories"]
    CMS --> SV
    CMS -->|"media library"| ST["S3-compatible storage<br/>(local adapter in development)"]
    SV --> ORM["Prisma 6"]
    ORM --> DB[("PostgreSQL<br/>40-model schema")]
```

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) · React 19 |
| Language | TypeScript (strict) |
| UI | Tailwind CSS v4 · Radix-based primitives · Urdu / Arabic / Latin typography with RTL and LTR layouts |
| Data | PostgreSQL in every environment · Prisma 6 migrations · idempotent seed |
| Validation | Zod schemas around every content block and admin form |
| Admin auth | Access-key login → HMAC-signed, HttpOnly session cookie → edge-proxy enforcement |
| Media | S3-compatible storage abstraction (local adapter refuses to run on Vercel) |
| CI | GitHub Actions — PostgreSQL 17 service, migrate → seed → verify → build |
| Hosting | Vercel (repository Root Directory `website/`) |

### Route map

| Area | Routes | Purpose |
| --- | --- | --- |
| Public site | `/` · `/about` · `/about/mission` · `/about/philosophy` · `/faq` · `/contact` · `/privacy` · `/terms` | Homepage and institutional pages |
| Schools | `/schools` · `/schools/[school]` | The five schools and their course lists |
| Courses | `/courses` · `/courses/[course]` | 36-course catalogue with honest planned states |
| Pathways | `/pathways` · `/pathways/[pathway]` | The five learner pathways and their planned editions |
| Library | `/library` · `/library/[book]` | 95-book catalogue — readable drafts first, planned placeholders after |
| Reader | `/read/[book]/[chapter]` | Immersive RTL reading experience for drafted chapters |
| Resources | `/resources` | Curated learning resources |
| Admin CMS | `/admin/login` + 17 dashboard pages | Courses, books, chapters, content blocks, media, reviews, workflow, reports |
| Learner dashboard | `/dashboard` | Scaffolded for the Phase 10 accounts work |

---

## Content pipeline and honesty gates

Manuscripts never enter the reader by hand. The pipeline below keeps the reader a
byte-faithful mirror of the approved manuscripts, and CI re-proves it on every change:

```mermaid
flowchart LR
    subgraph WS["Course workspaces — courses/"]
        MS["Urdu-first chapter manuscripts"]
        AK["Separate teacher answer keys"]
        SV["Original non-depictive SVG visuals"]
        SR["Chapter source registers"]
    end
    MS --> EX["Extraction scripts<br/>extract-*-seed.py"]
    EX --> SD["Verbatim seed modules<br/>website/prisma/seed-data/"]
    SD --> SEED["prisma migrate deploy · db seed"]
    SEED --> CI["GitHub Actions CI<br/>PostgreSQL 17 · six verifiers"]
    SEED --> READER["Digital library and RTL reader"]
    SR --> RG["Review gates<br/>scholarly · educational · editorial"]
    AK --> RG
    RG -.->|"human approval recorded"| PUB["Published state"]
```

**The honesty gates, enforced in code and CI:**

- Every drafted chapter renders with an *editorial-draft — pending scholarly review* banner.
- A planned chapter **never** opens in the reader; it returns the branded not-found page.
- The library separates *Reading now* from *In preparation*, and always lists readable manuscripts first.
- Religious quotations are seeded verbatim from the manuscripts with recorded locators;
  no AI-generated reference is ever treated as verified.
- Review states (under review, approved, published) exist only where the repository
  records the human evidence.

---

## Data model

Forty Prisma models on PostgreSQL. The diagram shows the content spine; the platform
adds users, roles and permissions, guardian relationships, translations, Qur'an and
Hadith reference registers, assessments and quiz attempts, reading progress, bookmarks,
media assets, content reviews, publication versions, notifications and audit logs.

```mermaid
erDiagram
    PROGRAMME ||--o{ SCHOOL : contains
    SCHOOL ||--o{ COURSE : contains
    COURSE ||--o{ COURSE_PATHWAY : "maps to"
    LEARNING_PATHWAY ||--o{ COURSE_PATHWAY : "maps to"
    COURSE ||--o{ BOOK : "has core textbook"
    LEARNING_PATHWAY ||--o{ BOOK : "has pathway edition"
    BOOK ||--o{ VOLUME : divides
    BOOK ||--o{ UNIT : has
    VOLUME ||--o{ UNIT : groups
    BOOK ||--o{ CHAPTER : has
    UNIT ||--o{ CHAPTER : groups
    CHAPTER ||--o{ LESSON : has
    CHAPTER ||--o{ CONTENT_BLOCK : renders
    LESSON ||--o{ CONTENT_BLOCK : renders
    USER ||--o{ CONTENT_REVIEW : reviews
    USER ||--o{ PUBLICATION_VERSION : publishes
    USER ||--o{ MEDIA_ASSET : uploads
```

Schema: [`website/prisma/schema.prisma`](./website/prisma/schema.prisma) ·
design record: [`DATABASE_DESIGN.md`](./progress-status/00-project-foundation/platform/DATABASE_DESIGN.md)

---

## Progress

### Platform delivery — 8 of 15 phases `█████▍░░░░ 53%`

| Phase | Deliverable | State |
| :---: | --- | --- |
| 1 | Repository inspection and technical planning | **Complete** |
| 2 | Information architecture and complete sitemap | **Complete** |
| 3 | Database design and application architecture | **Complete** |
| 4 | Brand identity and premium design system | **Complete** |
| 5 | Homepage and complete public website | **Complete** |
| 6 | Schools, pathways and course catalogue | **Complete** |
| 7 | Digital library and reading experience | **Complete** |
| 8 | Content management system and book authoring | **Complete** |
| 9 | Scholarly review and content verification | Not started |
| 10 | Authentication, accounts and dashboards | Not started |
| 11 | Learning progress and assessments | Not started |
| 12 | Multilingual and accessibility | Not started |
| 13 | Search and platform services | Not started |
| 14 | UI/UX refinement and responsive audit | Not started |
| 15 | Security, QA, testing and deployment | Not started |

### The digital library today

```mermaid
pie showData
    title Library chapters by status (541 total)
    "Readable drafted chapters" : 48
    "Planned outline rows" : 493
```

### Manuscript workstreams — 191 of 207 first-draft chapters `█████████▏ 92%`

| Book | Course | First drafts | Progress | In the reader |
| --- | --- | :---: | --- | --- |
| ایمان کی بنیادیں — Foundations of Iman | A02 | 12 / 12 | `██████████ 100%` | Readable draft |
| میرا پہلا سفر — My First Journey to Knowing Allah | A01 · YE edition | 12 / 12 | `██████████ 100%` | Readable draft |
| میرے محبوب نبی ﷺ — My Beloved Prophet Muhammad ﷺ | A07 · YE edition | 12 / 12 | `██████████ 100%` | Readable draft |
| Discovering Islam: My First Islamic Beliefs | A02 · YE edition | 12 / 12 | `██████████ 100%` | Readable draft |
| Understanding the Qur'an: Tafsir and Thematic Study | A05 | 13 / 13 | `██████████ 100%` | Planned placeholder |
| Understanding Hadith and the Sunnah | A06 | 14 / 14 | `██████████ 100%` | Planned placeholder |
| Muhammad ﷺ: The Messenger, His Life, His Character and His Mission | A07 | 16 / 16 | `██████████ 100%` | Planned placeholder |
| Living by Islamic Law: A Practical Introduction to Hanafi Fiqh | A08 | 15 / 15 | `██████████ 100%` | Planned placeholder |
| Beautiful Character: Building the Muslim Personality Through Akhlaq | B01 | 14 / 14 | `██████████ 100%` | Planned placeholder |
| The Art of Adab: How a Muslim Lives, Learns and Interacts | B02 | 13 / 13 | `██████████ 100%` | Planned placeholder |
| Purifying the Heart: Tazkiyah, Self-Discipline and Spiritual Growth | B03 | 14 / 14 | `██████████ 100%` | Planned placeholder |
| Beyond Routine: Developing Khushu, Dhikr, Dua and a Meaningful Relationship With Allah | B04 | 12 / 12 | `██████████ 100%` | Planned placeholder |
| Growing as a Muslim: Identity, Purpose, Responsibility and Personal Excellence | B05 | 11 / 12 | `█████████▏░ 92%` | Planned placeholder |
| Understanding Islam | A03 | 10 / 12 | `████████▍░ 83%` | Planned placeholder |
| The Good Muslim: Manners and Beautiful Character | B01/B02 · YE edition | 5 / 12 | `████▏░░░░░ 42%` | Planned placeholder |

> First-draft completion **is not** publication. Every workstream above still owes its
> printed-source collation and its scholarly, educational and safeguarding review gates;
> several also owe Urdu proofreading and age-level review. Book-by-book evidence and
> remaining gates: the [progress dashboard](./progress-status/README.md) and each
> course's completion record under [`courses/`](./courses/README.md).

---

## Repository map

```text
muslim-character/
├─ website/                          # The deployable web platform (Vercel Root Directory)
│  ├─ src/
│  │  ├─ app/                        # App Router — (public) site · admin CMS · api · dashboard
│  │  ├─ components/                 # ui · site · domain · admin component libraries
│  │  ├─ lib/                        # Service layer, repositories, Zod validation
│  │  ├─ config/ · types/
│  │  └─ proxy.ts                    # Edge proxy — admin gating and routing
│  ├─ prisma/
│  │  ├─ schema.prisma               # 40-model PostgreSQL schema
│  │  ├─ migrations/
│  │  └─ seed-data/                  # Verbatim manuscript and catalogue seed modules
│  ├─ scripts/                       # Seed extractors · phase verifiers · live verifiers
│  └─ docker-compose.yml             # Local PostgreSQL 17
├─ courses/                          # 41 course workspaces (36 parent courses + 5 YE editions)
│  └─ <COURSE>/                      # Manuscripts · answer keys · SVG assets · source registers · reviews · consolidated chapters_outline.md (A01–E07 and YE-01–YE-05)
├─ progress-status/                  # Project operations and records
│  ├─ 00-project-foundation/         # Charter · architecture · platform engineering · decisions
│  ├─ 01-curriculum-architecture/    # Master catalogue · pathways · course-and-book architecture
│  ├─ 02-books-and-learning-content/ # Book catalogue · family series · role models
│  ├─ 03-scholarly-research-and-references/
│  ├─ 04-teaching-and-generation-toolkit/
│  ├─ 05-assessment-and-quality-assurance/
│  ├─ 06-publishing-and-production/
│  ├─ 07-governance-and-safeguarding/
│  ├─ 08-project-management/
│  └─ 09-progress-tracking/          # Dashboard records · PENDING-WORK · architecture tracker
├─ .github/workflows/                # CI — reader sync and full verification pipeline
├─ CHANGELOG.md
├─ CONTRIBUTING.md
├─ LICENSE-STATUS.md
└─ README.md
```

---

## Running the platform locally

The web application is self-contained in [`website/`](./website/); run its commands from
that directory.

```bash
cd website
cp .env.example .env        # PostgreSQL URL (matches docker-compose.yml)
docker compose up -d         # start the local PostgreSQL 17 database
npm install                  # also generates the Prisma client
npx prisma migrate deploy   # create / update the database schema
npx prisma db seed          # seed blueprint structure (idempotent)
npm run dev                 # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run build` | Migrate → seed → production build (mirrors the Vercel pipeline) |
| `npm run lint` / `npx tsc --noEmit` | Lint and strict type check |
| `npx prisma studio` | Browse the database |
| `npx tsx scripts/verify-phase3.ts` … `verify-phase8.ts` | Phase verifiers (data, design, site, catalogue, library, CMS) |
| `python3 scripts/verify-planned-live.py` | Live production verification of the catalogue and reader |

Deployment: import the repository into Vercel with **Root Directory `website`**; the
build applies migrations, seeds and builds in one step. Details:
[`website/README.md`](./website/README.md).

---

## Documentation index

| Document | Contents |
| --- | --- |
| [Progress and status dashboard](./progress-status/README.md) | Current status, book-by-book progress, review gates, navigation |
| [Development roadmap](./progress-status/00-project-foundation/platform/DEVELOPMENT_ROADMAP.md) | The 15-phase platform plan (Phases 1–8 complete) |
| [Master curriculum catalogue](./progress-status/01-curriculum-architecture/catalogue/MASTER_CURRICULUM_CATALOGUE_v1.0.md) | The 36-course curriculum definition |
| [Master course-and-book architecture](./progress-status/01-curriculum-architecture/MASTER-COURSE-AND-BOOK-ARCHITECTURE_v1.0.md) | 493 chapter outlines · 57 book specs · 56 pathway editions |
| [Learner pathways](./progress-status/01-curriculum-architecture/LEARNER_PATHWAYS.md) | The five age-specific teaching contexts |
| [Technical architecture](./progress-status/00-project-foundation/platform/TECHNICAL_ARCHITECTURE.md) | Platform engineering design |
| [Database design](./progress-status/00-project-foundation/platform/DATABASE_DESIGN.md) | Data model and storage decisions |
| [Pending work](./progress-status/09-progress-tracking/PENDING-WORK.md) | Open items, blockers and reconciliation ledger |
| [Architecture tracker](./progress-status/09-progress-tracking/ARCHITECTURE-TRACKER.md) | Course-and-book architecture build status |
| [Course directory](./courses/README.md) | Active manuscript workspaces and per-course status |
| Consolidated chapter outlines | 41 `chapters_outline.md` planning documents, one per course A01–E07 and YE-01–YE-05, at each course root under [`courses/`](./courses/README.md) |
| [Changelog](./CHANGELOG.md) | Dated record of every delivery |
| [Contributing](./CONTRIBUTING.md) | Contribution standards and checklist |
| [Licence status](./LICENSE-STATUS.md) | Rights and reuse position |

---

## Contributing and licence

Contributions must protect scholarly accuracy, learner dignity and source traceability.
Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) before opening an issue or pull request:
use stable course and reference IDs, keep every religious or historical claim traceable
to an identifiable source, and never label content approved or published without the
recorded review evidence. Work on a dedicated branch and submit a focused pull request
with the relevant course ID.

**Licence:** no open-source or content-reuse licence has been granted at this stage —
see [`LICENSE-STATUS.md`](./LICENSE-STATUS.md). Public visibility does not grant
permission to reproduce, adapt or commercially publish the manuscripts, translations
or artwork.

---

> **Project status.** The website roadmap records Phases 1–8 of 15 as complete. The
> curriculum and book manuscripts remain drafts unless a linked review record documents
> otherwise. No book is recorded as published, and no manuscript is described as
> scholar-approved without human evidence.
