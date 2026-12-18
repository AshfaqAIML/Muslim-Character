# DATABASE_DESIGN — The Muslim Generation

**Status:** Phase 3 of 15 complete
**Last updated:** 2026-12-16

This document describes the Prisma data model (`prisma/schema.prisma`), the
content-block architecture, the publishing lifecycle, indexes and the seed
policy. The schema is the single source of truth; this document explains it.

---

## 1. Design principles

1. **One engine, disciplined schema** — PostgreSQL runs in every
   environment (`progress-status/00-project-foundation/decisions/0002-postgresql-everywhere.md`). The schema
   keeps the original portability rules — no native enums (String + Zod),
   no scalar lists (relation tables), no `Json` fields (serialized JSON
   strings parsed by Zod helpers) — as schema discipline.
2. **Normalization** — the entity list from the project blueprint was
   normalized: quotation texts live once in canonical reference tables and are
   reused by blocks; RBAC is a proper role/permission model; polymorphic
   anchors (bookmarks, reviews, versions) are explicit string-typed relations
   validated at the service layer.
3. **Soft deletion** — `deletedAt DateTime?` on User, School, Course, Book,
   Chapter, Lesson, MediaAsset, LearningResource, Assessment, Assignment and
   the reference tables. Service queries always filter `deletedAt: null`.
4. **Auditability** — `AuditLog` records administrative operations;
   `PublicationVersion` keeps immutable snapshots of published content;
   `ContentReview` records scholarly decisions.
5. **Honest catalogue** — PLANNED entries are stored, visible in listings as
   coming-soon, and never contain invented content. From Phase 7 the A02-01
   book additionally carries its drafted chapters as DRAFT content blocks
   converted verbatim from the preserved manuscripts (create-only seeding —
   see `prisma/seed.ts` and decision `progress-status/00-project-foundation/decisions/0003-public-draft-reading.md`); every draft
   chapter is publicly readable only with its honest editorial-status
   labelling.

## 2. Entity relationship overview

### 2.1 Identity and access

```
User 1─1 UserProfile
User *─* Role           (via UserRole, with granter)
Role *─* Permission     (via RolePermission)
User *─* User           (via GuardianRelationship: guardian → child, consent-tracked)
```

- `User.email` is nullable: child accounts may authenticate by username
  (guardian-created) — at least one identifier is enforced at the service layer.
- `UserProfile.dateOfBirth` exists only for minors with guardian consent and is
  never exposed publicly (children's privacy, DESIGN/project rules §7).

### 2.2 Catalogue

```
Programme 1─* School 1─* Course *─* LearningPathway   (via CoursePathway)
Course 1─* Book (optional — books may be standalone library items)
Book 1─* Volume (optional level)
Book 1─* Unit   (optional level; Unit may reference a Volume)
Book 1─* Chapter (Chapter may sit directly under Book or under a Unit)
Chapter 1─* Lesson (optional level)
Chapter 1─* ContentBlock (blocks may attach to a Lesson within the Chapter)
```

### 2.3 Languages and translations

```
Language (ur, ar, en)
Translation: (languageId, entityType, entityId, field) → localized value
Course.primaryLanguageId → Language
UserProfile.preferredLanguageId → Language
```

Primary display fields (`title`, `summary`, `description`) are language-neutral
strings; explicit localized variants live in `Translation`. Block payloads
carry language-tagged fields internally (`text`, `termArabic`, …).

### 2.4 Religious references (reusable, verifiable)

```
QuranReference  ← ContentBlock(type=quran_quotation).data.quranReferenceId
HadithReference ← ContentBlock(type=hadith_quotation).data.hadithReferenceId
SourceReference ← ContentBlock(type=reference_citation).data.sourceReferenceId
```

Each reference row holds the original Arabic text, the Urdu translation, the
full citation, and verification fields (`verifiedById`, `verifiedAt`).
Publication is blocked for religious blocks whose reference is unverified
(enforced in Phase 9 workflow).

### 2.5 Learning and progress

```
User 1─* CourseEnrollment *─1 Course
User 1─* LessonProgress *─1 Lesson
User 1─* ReadingProgress *─1 Chapter (bookId denormalized for quick listing)
User 1─* Bookmark (polymorphic: book | chapter | lesson | resource)
```

### 2.6 Assessment

```
Course 1─* Assessment 1─* Question 1─* AnswerOption
Assessment 1─* QuizAttempt *─1 User
Course 1─* Assignment 1─* AssignmentSubmission *─1 User
Course 1─* Certificate *─1 User (unique serial number, revocable)
```

### 2.7 Workflow and platform services

```
ContentReview      (entityType+entityId, reviewerId, decision, citationsVerified)
PublicationVersion (entityType+entityId, versionNumber, snapshot JSON, publisher)
Notification       (per-user, read tracking)
AuditLog           (actorId, action, entityType+entityId, before/after metadata)
```

## 3. Optional-level rules (flexible hierarchy)

Not every course uses every level. The schema makes Volume and Unit optional
groupings while keeping every level queryable:

| Level | Parent | Optional? | Meaning |
| --- | --- | --- | --- |
| Volume | Book | yes | Books may have no volumes |
| Unit | Book (Volume optional) | yes | A unit may sit directly under the book or inside a volume |
| Chapter | Book (Unit optional) | — | A chapter may sit directly under the book or inside a unit |
| Lesson | Chapter | yes | Chapters may carry blocks directly |
| ContentBlock | Chapter (Lesson optional) | — | Blocks attach to the chapter, optionally grouped under a lesson |

A book with no volume/unit structure is simply `Book → Chapters → Blocks`.

## 4. Model reference

40 models in six domains. Key fields only are listed; every model also has
`id` (cuid), `createdAt`/`updatedAt`, and `deletedAt` where noted.

### Identity and access

| Model | Key fields | Notes |
| --- | --- | --- |
| `User` | email? (unique), username? (unique), passwordHash, isActive, lastLoginAt | Soft-deletable |
| `UserProfile` | fullName, avatarMediaId?, preferredLanguageId?, dateOfBirth? | 1:1 with User; DoB only for minors with consent |
| `Role` | key (unique), name, isSystem, order | 7 system roles seeded |
| `UserRole` | userId, roleId, grantedById?, grantedAt | Unique per user+role |
| `Permission` | key (unique), description, isSystem | 16 starter permissions seeded |
| `RolePermission` | roleId, permissionId | Unique per role+permission |
| `GuardianRelationship` | guardianId, childId, relation, consentGivenAt, revokedAt? | Unique per guardian+child |

### Catalogue

| Model | Key fields | Notes |
| --- | --- | --- |
| `Programme` | slug, title, order | Root of the hierarchy |
| `School` | programmeId, code A–E (unique), slug, title, focus, objectives, outcomes, progression | Soft-deletable; objectives/outcomes are serialized string arrays |
| `LearningPathway` | slug, code (YE/GM/MT/YA/AF), ageMin?, ageMax?, guardianNote? | Soft-deletable |
| `Course` | schoolId, code (unique, e.g. A01), slug, title, difficulty?, primaryLanguageId?, objectives, completionRequirements, publishedAt? | Soft-deletable |
| `CoursePathway` | courseId, pathwayId | Join table |

### Library and content

| Model | Key fields | Notes |
| --- | --- | --- |
| `Book` | code (unique, e.g. YE-01), slug, title, courseId?, pathwayId?, coverMediaId? | Soft-deletable; course optional (standalone books) |
| `Volume` | bookId, title, order | Cascade from Book |
| `Unit` | bookId, volumeId?, title, order | Volume optional |
| `Chapter` | bookId, unitId?, slug (unique per book), readingMinutes? | Soft-deletable |
| `Lesson` | chapterId, title, durationMinutes? | Soft-deletable |
| `ContentBlock` | chapterId, lessonId?, type, order, data (JSON string) | 20 types, §5 |

### Languages and references

| Model | Key fields | Notes |
| --- | --- | --- |
| `Language` | id (code), name, nameNative, direction | Seeded: ur, ar, en |
| `Translation` | languageId, entityType, entityId, field, value | Unique per language+entity+field |
| `QuranReference` | surahNumber, ayahStart/End, arabicText, translationUr, translationSource, citation, verifiedById/At | Unique per surah+ayah range |
| `HadithReference` | collection, hadithNumber, narrator?, grading?, gradingSource?, arabicText, translationUr, citation, verifiedById/At | Unique per collection+number |
| `SourceReference` | citationText, sourceType, url?, year?, isbn? | Generic bibliography |

### Media and resources

| Model | Key fields | Notes |
| --- | --- | --- |
| `MediaAsset` | storageKey (unique), type, mimeType, altText?, caption? | S3-compatible abstraction |
| `LearningResource` | title, type, schoolId?/courseId?/chapterId?/lessonId?, mediaAssetId?, externalUrl?, isDownloadable | At least one anchor (service-validated) |

### Learning and assessment

| Model | Key fields | Notes |
| --- | --- | --- |
| `CourseEnrollment` | userId, courseId, status | Unique per user+course |
| `LessonProgress` | userId, lessonId, status, completedAt? | Unique per user+lesson |
| `ReadingProgress` | userId, chapterId, bookId, positionData | Unique per user+chapter |
| `Bookmark` | userId, entityType, entityId, note? | Unique per user+entity |
| `Assessment` | courseId, chapterId?, lessonId?, type, passingScore?, maxAttempts? | Soft-deletable |
| `Question` | assessmentId, type, prompt, points, order | 5 question types |
| `AnswerOption` | questionId, text, isCorrect, order, feedback? | MCQ options |
| `QuizAttempt` | assessmentId, userId, score?, passed?, answersData | Indexed per assessment+user |
| `Assignment` | courseId?, chapterId?, lessonId?, instructions, dueAt?, points? | Soft-deletable |
| `AssignmentSubmission` | assignmentId, userId, textContent?, mediaAssetId?, grade?, gradedById? | Grading workflow |
| `Certificate` | userId, courseId, serialNumber (unique), score?, revokedAt? | Unique per user+course |

### Workflow and platform

| Model | Key fields | Notes |
| --- | --- | --- |
| `ContentReview` | entityType, entityId, reviewerId, decision, citationsVerified | Review decisions |
| `PublicationVersion` | entityType, entityId, versionNumber, snapshotData | Unique per entity+version |
| `Notification` | userId, type, title?, actionUrl?, readAt? | Indexed per user+read |
| `AuditLog` | actorId?, action, entityType?, entityId?, metadata | Never exposed to non-admins |

## 5. Content block architecture (20 types)

`ContentBlock.data` stores a serialized JSON payload validated by the Zod
schemas in `src/lib/validation/blocks.ts`.

| Type | Key data fields | Notes |
| --- | --- | --- |
| `heading` | text, level (2–4), anchorId? | |
| `paragraph` | text, language (default ur), dir? | Language-tagged body text |
| `arabic_text` | text, transliteration?, contextNote? | Non-Quran/Hadith Arabic |
| `urdu_translation` | text | Pairs with preceding arabic_text |
| `english_translation` | text | Pairs with preceding arabic_text |
| `quran_quotation` | quranReferenceId, note? | Citation lives in QuranReference |
| `hadith_quotation` | hadithReferenceId, note? | Citation lives in HadithReference |
| `reference_citation` | sourceReferenceId? or citationText | Bibliography |
| `image` | mediaAssetId, caption?, align? | Alt text enforced on asset |
| `video_embed` | mediaAssetId? or url, caption? | |
| `audio` | mediaAssetId, transcript?, caption? | |
| `table` | caption?, headers, rows, dir | |
| `vocabulary` | items[{term, termArabic?, meaning, example?}] | |
| `learning_objectives` | items[] | |
| `example` | title?, text | |
| `activity` | title, instructions, materials[], expectedOutcome? | |
| `reflection` | prompt, hint? | |
| `quiz` | assessmentId, intro? | Embeds an Assessment |
| `downloadable_resource` | learningResourceId, note? | |
| `teacher_note` | text, visibleTo (teacher \| teacher_and_guardian) | |

Religious blocks (`quran_quotation`, `hadith_quotation`, `arabic_text` used as
religious text) require their citation/reference data to be complete and
verified before the parent chapter can be published (Phase 9).

## 6. Publishing lifecycle

```
PLANNED → DRAFT → IN_PROGRESS → PENDING_REVIEW → APPROVED → PUBLISHED → ARCHIVED
                        ▲              │                │
                        └──────────────┘  changes        │
                                         requested       │
ARCHIVED → DRAFT (restore) ←─────────────────────────────┘ (unpublish handled via versioning)
```

Transition rules live in `src/lib/validation/common.ts` (`STATUS_TRANSITIONS`).
`ContentReview` rows record reviewer decisions; `PublicationVersion` snapshots
each published version so corrections are reversible.

## 7. Indexes and constraints

- **Unique**: slugs (Programme, School, Pathway, Course, Book), codes (A–E,
  YE-01…), Chapter slug per book, QuranReference per surah+ayah range,
  HadithReference per collection+number, MediaAsset storageKey, Certificate
  serialNumber, and all join-table composites.
- **Lookup indexes**: `@@index` on status filters (Course[status], Course[schoolId,status],
  Book[status], Book[courseId,status], Chapter[status]…), ordering
  (Chapter[bookId,order], ContentBlock[chapterId,order]), progress lookups
  (ReadingProgress[userId,lastReadAt]), audit queries (AuditLog[entityType,entityId],
  AuditLog[createdAt]).
- **Referential actions**: content descendants cascade (Book → Volume → Unit →
  Chapter → Lesson → ContentBlock); catalogue parents restrict (Course.school,
  School.programme); user-owned data cascades; audit/version actors set-null to
  preserve history.

## 8. Migrations

- `prisma/migrations/<timestamp>_init/` — initial schema (40 tables).
- Development flow: `npx prisma migrate dev --name <change>`.
- Production (PostgreSQL): `npx prisma migrate deploy`.
- Seed: `npx prisma db seed` (idempotent upserts).

## 9. Seed policy (Prompt 3 rule)

> "Do not generate fictional educational content to fill the database. Use
> only clearly labelled sample records for initial development."

Seeded (structural or blueprint data only):

| Data | Source |
| --- | --- |
| Languages ur/ar/en | Platform structure |
| Programme | Blueprint |
| Schools A–E (names) | Blueprint |
| Pathways (names, ages, codes) | Blueprint |
| Course A01 — Knowing Allah (PLANNED) | Blueprint demonstration course |
| Book YE-01 with blueprint Urdu title (PLANNED) | Blueprint |
| 7 roles, 16 permissions, 33 role-permission links | Platform structure |

Deliberately NOT seeded: chapters, lessons, content blocks, Quran/Hadith
references, users, media, assessments. Every seeded row carries the label
"Seeded from the project blueprint — replace or extend through the CMS."

## 10. Verification (Phase 3)

`scripts/verify-phase3.ts` runs 27 checks against the seeded database —
schools, pathways, course and book resolution, planned-entry visibility,
block payload round-trips, invalid-block rejection, status transition rules
and JSON list helpers. All checks pass.
