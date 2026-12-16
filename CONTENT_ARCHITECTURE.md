# CONTENT_ARCHITECTURE — The Muslim Generation

**Status:** Phase 3 of 15 complete — block set and lifecycle finalised in the
Phase 3 data model (see `DATABASE_DESIGN.md`).
**Last updated:** 2026-12-16

---

## 1. Content hierarchy

```
Programme
└─ School (A–E)
   └─ Course (e.g. A01 — Knowing Allah)
      └─ Pathway assignment (Young Explorers … Adult and Family Education)
         └─ Book (e.g. YE-01 — میرا پہلا سفر: اللہ تعالیٰ کی معرفت)
            └─ Volume
               └─ Unit
                  └─ Chapter
                     └─ Lesson
                        ├─ Activities
                        └─ Assessments (quizzes, assignments)
```

- A course may serve multiple pathways with pathway-specific books where planned.
- Ordering fields (`order`/`position`) exist at every level so editors can rearrange
  content without migrations.
- Every level carries: slug, titles (Urdu + optional Arabic/English), status (planned →
  draft → in review → approved → published → archived), and audit timestamps.

## 2. Fixed educational structure (seed data)

| School | Focus |
| --- | --- |
| A | Foundations of Islam and Muslim Identity |
| B | Character, Spirituality and Personal Development |
| C | Muslim Family and Relationships |
| D | Islam and the Modern World |
| E | Islamic Civilisation, Leadership and the Future |

| Pathway | Ages |
| --- | --- |
| Young Explorers | 7–10 |
| Growing Muslims | 11–13 |
| Muslim Teens | 14–17 |
| Young Adult Muslims | 18–24 |
| Adult and Family Education | all ages / families |

**Initial demonstration entry (seed data, from the project blueprint):**

- Course **A01 — Knowing Allah** (School A, Young Explorers, ages 7–10)
- Book **YE-01 — میرا پہلا سفر: اللہ تعالیٰ کی معرفت**
- Primary language: Urdu. Supporting: Arabic with Urdu translations.
- Book content is added progressively through the CMS.

## 3. Planned-catalogue policy (non-negotiable)

- The wider blueprint anticipates ~36 courses, 50 core volumes and 15 supplementary
  resources — **planning figures only**.
- Unfinished courses and books exist as **editable planned entries** with status `planned`.
- **Never invent** missing course titles, book names, lesson titles, religious content or
  curriculum details. Placeholder titles like "Untitled" or "To be added by the editorial
  team" are the only permitted placeholders.
- Nothing is publicly visible unless its status is `published`.

## 4. Language policy

| Language | Role | Direction |
| --- | --- | --- |
| **Urdu** | Primary language of instruction and body content | RTL |
| **Arabic** | Original Islamic texts (Quran, Hadith, du'a, terminology) | RTL |
| **English** | Supplementary UI language and translations | LTR |

Rules:

1. Every content field is stored per-language; a lesson can be Urdu-only or multilingual —
   never one merged string.
2. Arabic original texts are always paired with at least an Urdu translation before
   publication.
3. Mixed-language rendering uses explicit language/direction markers per block (see §5)
   so RTL and LTR runs never scramble.
4. UI strings are key-based and translatable from Phase 12; UI language defaults to Urdu
   with English available.

## 5. Structured content blocks

Chapters and lessons are stored as **ordered typed blocks**, never unstructured HTML.
The final block set (finalised in Phase 3; Zod schemas in `src/lib/validation/blocks.ts`):

| Block | Purpose | Key fields |
| --- | --- | --- |
| `heading` | Section heading | text, level, anchorId |
| `paragraph` | Body text | text, language, dir |
| `arabic_text` | Arabic passage (not Quran/Hadith) | text, transliteration?, contextNote? |
| `urdu_translation` | Urdu translation of a preceding Arabic block | text |
| `english_translation` | English translation of a preceding Arabic block | text |
| `quran_quotation` | Quranic text | quranReferenceId (QuranReference row), note? |
| `hadith_quotation` | Hadith text | hadithReferenceId (HadithReference row), note? |
| `reference_citation` | Bibliographic note | sourceReferenceId? or citationText |
| `image` | Illustration | mediaAssetId, caption?, align? |
| `video_embed` | Embedded video | mediaAssetId? or url, caption? |
| `audio` | Recitation/recording | mediaAssetId, transcript?, caption? |
| `table` | Tabular data | caption?, headers, rows, dir |
| `vocabulary` | Term list | items[{term, termArabic?, meaning, example?}] |
| `learning_objectives` | Objectives list | items[] |
| `example` | Worked example | title?, text |
| `activity` | Student activity | title, instructions, materials[], expectedOutcome? |
| `reflection` | Reflection prompt | prompt, hint? |
| `quiz` | Embedded assessment | assessmentId, intro? |
| `downloadable_resource` | Download link | learningResourceId, note? |
| `teacher_note` | Teacher/guardian guidance | text, visibleTo |

Rules:

- Blocks are versioned with their parent chapter; block order is explicit.
- Religious text blocks (`quran_quotation`, `hadith_quotation`) reference canonical
  `QuranReference`/`HadithReference` rows that hold the Arabic text, Urdu translation
  and complete citation — the CMS blocks publication when citation fields are empty
  or the reference is unverified (Phase 9 enforcement).
- Block payloads are validated by Zod on write and on read (`parseBlockData`).

## 6. Religious accuracy policy (non-negotiable)

1. **Never fabricate** religious quotations, references, gradings or attributions.
2. Original sources are always visually and structurally distinguished from explanations
   and commentary.
3. Quranic text is typeset with full adab: correct Arabic, clear translation, exact
   reference (surah:ayah) — stored canonically in `QuranReference` rows.
4. Hadith citations include collection, book/number and — where established — grading, with
   the grading source named — stored canonically in `HadithReference` rows.
5. The educational orientation is **Sunni Hanafi, South Asian Ahl-e-Sunnat**; content that
   presents scholarly differences must attribute positions fairly.
6. **Human scholarly verification is required before publication** — the workflow (Phase 9)
   enforces that a `scholar`/`reviewer` role approves every religious text block. The
   system supports verification; it never replaces it.
7. Corrections to published religious content are versioned, never silently overwritten.

## 7. Content lifecycle

```
PLANNED → DRAFT → IN_PROGRESS → PENDING_REVIEW → APPROVED → PUBLISHED → ARCHIVED
```

Seven statuses (values stored as strings, Zod-validated; transition rules in
`src/lib/validation/common.ts`). Reviewer decisions to request changes move the
item back to DRAFT/IN_PROGRESS and are recorded as `ContentReview` rows:

| Transition | Actor |
| --- | --- |
| planned → draft | author |
| draft → in_progress | author |
| in_progress → pending_review | author |
| pending_review → approved | scholar/reviewer |
| pending_review → draft (changes requested) | scholar/reviewer |
| approved → published | editor/admin |
| published → archived | editor/admin |
| archived → draft (restore) | editor/admin |

Every transition writes an audit entry (actor, timestamp, note). Every published
version is snapshotted in `PublicationVersion` so revisions are diffable and
reversible.

## 8. Roles in the content system

| Role | Content powers |
| --- | --- |
| `author` | Create/edit drafts and planned entries |
| `scholar` / `reviewer` | Approve/reject religious content; request changes |
| `editor` | Organise catalogue, publish approved content |
| `admin` | Full platform administration |
| `teacher` | View published content + class-facing tools (Phase 10+) |
| `student` / `guardian` | Consume published content only |

## 9. Media policy

- Media (images, audio, video) is stored via an S3-compatible storage abstraction (Phase 8);
  metadata and captions live in the database.
- Alt text in the content language is mandatory for images.
- Audio for Quran recitation must identify the reciter and source.
- No media depicts content that violates the platform's adab standards.
