# Decision 0003 — Public Draft Reading and the A02-01 Book

- **Status:** Accepted
- **Date:** 2026-12-17
- **Decision owner:** Project owner (Phase 7 roadmap); executed by engineering

## Context

Phase 7 (library and reader) needs readable content. The only authored book
in the project is the A02 course book — *ایمان کی بنیادیں: مسلمان کیا عقیدہ
رکھتے ہیں؟* — whose chapters 1–9 exist as preserved editorial manuscripts in
the repository
(`progress-status/02-books-and-learning-content/textbooks/A02-FOUNDATIONS-OF-IMAN/chapters/`),
pushed by the curriculum owner with chapter-end references and an explicit
per-chapter status: *editorial draft; references recorded, but final
publication and scholarly review outstanding.* (Chapters 10–12 were drafted
by the owner later the same day, while Phase 7 was being built; the seed
absorbed them through the placeholder-upgrade rule below.)

Serving nothing until Phase 9 (scholarly review) would leave the reading
platform undemonstrable despite real, owner-authored content. Serving the
drafts as if they were publications would be dishonest and religiously
irresponsible.

## Decision

1. **Public draft reading.** A book whose status is `IN_PROGRESS` shares its
   drafted chapters publicly. Every such chapter carries a persistent,
   bilingual "editorial draft — pending scholarly review" banner (book page
   and chapter page), the chapter list labels each entry, and the library
   card badge says "Draft chapters". All other books serve `PUBLISHED`
   chapters only. Rule implemented once, in the service layer
   (`readableChapterStatuses`, `src/lib/library.ts`).
2. **The book record.** Code `A02-01` (course-scoped convention: course code
   + book number; the book serves ages 11–18 across several pathways, so no
   single pathway owns it), slug `a02-01`, status `IN_PROGRESS`, linked to
   course A02. Urdu title from the chapters' own front matter. The YE-01
   demonstration book remains `PLANNED` with an honest in-preparation state.
3. **Content is converted, never written.** `scripts/extract-book-seed.py`
   maps the preserved markdown onto content blocks (paragraphs, headings,
   Arabic quotations, reference citations, tables, vocabulary, objectives,
   activities) with no rewriting: explanatory labels the author wrote (e.g.
   "آسان وضاحتی مفہوم", "not a Kanz-ul-Iman translation") are preserved
   verbatim. Planned chapters 10–12 are seeded from the approved catalogue
   sequence with no content.
4. **Phase-appropriate seeding.** While the CMS does not exist (pre-Phase 8)
   the preserved manuscript is canonical: the seed synchronises content
   (title, slug, summary, reading time, blocks) to the manuscript so the
   owner's source corrections reach the database. Status is never written
   on existing rows except the PLANNED→DRAFT placeholder upgrade, and a
   chapter that has entered review or publication is frozen entirely.
   When the CMS ships, the sync rule is removed and content belongs to the
   CMS; review decisions always survive reseeding.
5. **Guest-safe progress.** Reading position, bookmarks and typography
   preferences persist in localStorage (observed through
   `useSyncExternalStore`); no accounts are required and nothing is tracked
   server-side. Authenticated progress arrives in Phase 10.

## Consequences

- The platform demonstrates its full reading experience with real content
  while the scholarly workflow remains visibly in progress — consistent with
  the project's founding honesty rule (never present unreviewed material as
  approved).
- Qur'an/Hadith *reference rows* (with verification fields) are still Phase 9
  work; the drafts quote texts inline with their recorded citations, so no
  unverified reference rows are created.
- Answer keys are not surfaced in the reader (they are teacher materials);
  they enter through the assessment system in Phase 11.
- The A01/A02 catalogue mapping discrepancy remains open for the curriculum
  owner; this book follows the course catalogue (A02 = Foundations of Iman),
  which the owner's own textbook directory follows.

## Review trigger

When scholarly review completes for any chapter, the CMS moves that chapter
toward `PUBLISHED` and the banners disappear for it; the create-only seed
rule guarantees the review decision survives reseeding.
