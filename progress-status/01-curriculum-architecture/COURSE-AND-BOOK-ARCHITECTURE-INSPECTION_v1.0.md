# Course-and-Book Architecture Inspection — v1.0

**Stage:** A of the comprehensive course-and-book architecture development
**Date:** 18 December 2026
**Inspector:** Development agent (architecture preparation pass; no religious approvals implied)
**Purpose:** Record what exists in the repository before creating any course architecture, book specification or chapter blueprint. This report states findings only. It does not approve, verify or settle any curriculum, religious or editorial question.

---

## 1. Documents inspected

### Project foundation

- `progress-status/README.md` — section index for the reorganised repository.
- `progress-status/00-project-foundation/MASTER_PROJECT_CHARTER_v1.0.md` and `PROJECT_CHARTER.md` (both retained; authority reconciliation open).
- `progress-status/00-project-foundation/STATUS-RECONCILIATION.md` — migration findings, unresolved conflicts and interim handling rules.
- `progress-status/00-project-foundation/platform/` — web-platform charter, architecture, roadmap (Phases 1–8 complete), sitemap, user journeys.

### Curriculum architecture (primary working references)

- `progress-status/01-curriculum-architecture/catalogue/MASTER_CURRICULUM_CATALOGUE_v1.0.md` — the controlling parent-course index (36 courses, five schools, complete chapter lists, source mapping, assessment design, learner progression, Part XI supplementary resources, Part XII academic standards, Part XIII approval checklist).
- `progress-status/01-curriculum-architecture/catalogue/book-catalogue.md` — legacy 40-title proposal with conflicting ID allocations (see §7).
- `progress-status/01-curriculum-architecture/catalogue/dependency-map.md` — draft mermaid dependency map (legacy-ID based; see §7).
- `progress-status/01-curriculum-architecture/catalogue/learning-outcomes.md` — programme-level outcomes in seven domains.
- `progress-status/01-curriculum-architecture/CURRICULUM_ARCHITECTURE.md` — five schools and spiral-learning principles.
- `progress-status/01-curriculum-architecture/LEARNER_PATHWAYS.md` — developmental aims and methods per pathway.
- `progress-status/01-curriculum-architecture/pathways/AGE_BASED_ISLAMIC_LEARNING_PATHWAYS_v1.0.md` — Prompt 4: five pathways, 59 pathway-specific titles (YE-01–08, GM-01–09, MT-01–13, YA-01–15, AF-01–14), learning sequences, outcomes, methodology. No chapter lists for pathway books (except where manuscripts already exist).

### Books and learning content

- `progress-status/02-books-and-learning-content/books/README.md` — the Books & Manuscript Catalogue v1.0 (owner-audited 17 December 2026): 36 parent courses, 50 planned core volumes with named multi-volume breakdowns for 15 courses, 59 pathway titles, 15 supplementary resources, current manuscript shelf, catalogue-conflict register (§6), editorial and publication gates.

### Courses (manuscript workspaces)

- `courses/README.md` — course directory: all 36 parent courses with planned volume counts and current manuscript status; Young Explorers pathway editions table; content-status definitions.
- `courses/A02-FOUNDATIONS-OF-IMAN/` — README, 12 chapter manuscripts, 12 answer keys, final assessment + key, source/reference policy, reviews (consolidated reference register), completion status, whole-course editorial audit.
- `courses/YE-01-MY-FIRST-JOURNEY-TO-KNOWING-ALLAH/` — book specification + proposed TOC, edition-drafts (12 chapters, separate answer keys), 12-chapter alignment and transfer plan, completion status, editorial review.
- `courses/YE-03-MY-BELOVED-PROPHET-MUHAMMAD/` — book specification + proposed TOC, 12 chapter manuscripts + 12 answer keys, assets (SVG visuals + register), reviews, completion status (paused with saved handover).
- `courses/YE-04-DISCOVERING-ISLAM-MY-FIRST-ISLAMIC-BELIEFS/` — book specification + proposed TOC, 12 chapter manuscripts + 12 answer keys, original SVG visuals per chapter, scope-and-source plan, completion status; all twelve first-draft chapters complete.

### Scholarly standards, teaching toolkit, assessment, governance

- `progress-status/03-scholarly-research-and-references/` — Islamic source and scholarly reference framework, scholarly framework, source-verification policy, reference register.
- `progress-status/04-teaching-and-generation-toolkit/` — editorial style guide; prompts 01–10 and master project prompt; templates (chapter, textbook, audit, reference record).
- `progress-status/05-assessment-and-quality-assurance/ASSESSMENT_FRAMEWORK.md`.
- `progress-status/06-publishing-and-production/PRODUCTION_WORKFLOW.md` and publishing guide.
- `progress-status/07-governance-and-safeguarding/SAFEGUARDING.md`.

### Progress tracking

- `progress-status/09-progress-tracking/course-status.md` — live dashboard: parent-course status for all 36 IDs, chapter-by-chapter status of active workspaces, quality/publication gates, pathway and supplementary progress.
- `progress-status/09-progress-tracking/PENDING-WORK.md` — central pending-work tracker with per-book gates and catalogue/platform reconciliation items (CAT-01, CAT-02, CAT-03).
- `progress-status/09-progress-tracking/COURSE-CONTENT-MIGRATION.md` / `.tsv`, `MIGRATION-MAP.tsv`, `MIGRATION-REPORT.md`, `historical/` snapshots.

### Website platform (for the placement side of this task)

- `website/prisma/seed-data/` — `a02-book.ts`, `ye01-book.ts`, `ye03-book.ts` (real manuscript books) and `planned-books.ts` (92 planned catalogue placeholders carrying 493 planned chapter rows, generated by `website/scripts/extract-planned-books-seed.py`).
- `website/prisma/seed.ts`, reader routes, verification scripts (`verify-planned-catalogue.ts`, `verify-planned-live.py`, `verify-phase8-live.py`).

---

## 2. Existing curriculum structure (authoritative)

Per the Books & Manuscript Catalogue v1.0 (the owner-audited index) and the courses directory:

| Layer | Count | Source |
|---|---:|---|
| Schools | 5 (A–E) | Master Curriculum Catalogue v1.0 |
| Permanent parent courses | 36 — A01–A08, B01–B06, C01–C07, D01–D08, E01–E07 | Master Curriculum Catalogue v1.0 |
| Planned core textbook volumes | 50 stated; the per-course volume column sums to 57 (CAT-01) | Books & Manuscript Catalogue §2 |
| Age-based pathways | 5 — Young Explorers, Growing Muslims, Muslim Teens, Young Adult Muslims, Adult and Family Education | Age-Based Pathways v1.0 |
| Pathway-specific titles | 59 — YE-01–08, GM-01–09, MT-01–13, YA-01–15, AF-01–14 | Age-Based Pathways v1.0 |
| Supplementary resources | 15 (SUP-01–15) + a separately planned Arabic programme without assigned IDs | Master Curriculum Catalogue Part XI |

School titles (authoritative wording from the repository):

- **School A — Foundations of Islam and Muslim Identity** (8 courses)
- **School B — Character, Spirituality and Personal Development** (6 courses)
- **School C — The Muslim Family and Relationships** (7 courses)
- **School D — Islam and the Modern World** (8 courses)
- **School E — Islamic Civilisation, Leadership and the Future** (7 courses)

Per-course data already present in the Master Curriculum Catalogue for every one of the 36 courses: official course title, planned core-textbook title, academic level, target age, prerequisites, primary discipline, course description, educational objectives, learning outcomes, **complete chapter list**, primary Qur'anic references, primary Hadith references, relevant scholars, supplementary reading, practical assignments and final assessment.

Multi-volume breakdowns are named (not chapter-allocated) for: A05, A06, A07, A08, C03, C06, D02, D03, D04, E01, E02, E03, E04, E05.

---

## 3. Existing manuscript workspaces and current status

| Book | Workspace | Manuscript state | Honest status |
|---|---|---|---|
| A02 — The Foundations of Iman | `courses/A02-FOUNDATIONS-OF-IMAN/` | 12/12 Urdu-first chapter drafts, 12 answer keys, cumulative assessment, source register, structural audit | First drafts; printed-source collation, scholarly review, copy-edit and publication approval pending |
| YE-01 — My First Journey to Knowing Allah (A01 child edition) | `courses/YE-01-MY-FIRST-JOURNEY-TO-KNOWING-ALLAH/` | 12/12 edition-draft chapters, separate answer keys, alignment/transfer plan | Editorial drafts; whole-book line edit, source collation, reviews pending |
| YE-03 — My Beloved Prophet Muhammad ﷺ (A07 child edition) | `courses/YE-03-MY-BELOVED-PROPHET-MUHAMMAD/` | 12/12 first-pass chapters + answer keys + SVG visuals | Paused with saved handover; proofread 4/12; source collation and qualified review open |
| YE-04 — Discovering Islam: My First Islamic Beliefs (A02 child-level pathway edition) | `courses/YE-04-DISCOVERING-ISLAM-MY-FIRST-ISLAMIC-BELIEFS/` | 12/12 first-draft chapters + answer keys + original SVG visuals + scope/source plan | First-draft set complete; editorial/scholarly review, printed-source collation and reader integration pending |

All other 32 parent courses: **Planned — no manuscript workspace**. Pathway books other than YE-01/YE-03/YE-04: **Planned — no manuscript and no approved chapter outline** (the pathways document supplies focus and placement only).

The digital library currently presents 95 books / 529 chapters: three real manuscript books (A02-01, YE-01, YE-03) plus 92 honest planned placeholders with 493 planned chapter rows taken verbatim from the catalogue's approved chapter lists.

**Placement gap found:** the website's YE-04 placeholder still states that "no specification, manuscript or chapter outline exists yet". That statement is now out of date: the YE-04 specification, twelve-chapter TOC, twelve first-draft manuscripts, answer keys and visuals exist in the repository. The YE-04 library entry must be upgraded from a bare placeholder to an honest editorial-draft book (same treatment as YE-01/YE-03), and its planned placeholder retired. This is tracked as a website task in §9.

---

## 4. Structural strengths found

1. **Stable permanent IDs.** The 36-course structure with permanent IDs is consistently used by the course directory, dashboard, books catalogue, website placeholders and manuscript crosswalks.
2. **Complete course-level chapter lists.** Every parent course already carries a complete, numbered chapter list in the Master Curriculum Catalogue — a sound basis for chapter blueprints without inventing new titles.
3. **Honest status discipline.** The repository distinguishes planned titles, drafts, reviews and publication gates consistently; the website mirrors this with placeholder banners.
4. **Source discipline.** Prompt 2 framework, source-verification policy, reference registers and the "no invented religious content" rule are documented and followed in the existing manuscripts.
5. **Pathway architecture.** The five pathways, 59 titles, sequences and durations are defined with an explicit editorial rule that pathway editions are new books, not shortened adult manuscripts.

---

## 5. Structural weaknesses found

1. **No course-architecture documents.** No parent course has a course-level architecture document (parts/units, progression rationale, volume allocation). The catalogue's flat chapter lists are the only structure.
2. **No book specifications for planned volumes.** Only the four existing manuscript workspaces have specifications. The 46+ planned core volumes and 56 planned pathway editions have no specification documents.
3. **No chapter blueprints.** Chapter lists carry titles only. Topics, subtopics, per-chapter learning objectives, key questions, source requirements and assessment placeholders do not exist for any planned chapter — a future writing agent would have to invent the teaching structure.
4. **Volumes not chapter-allocated.** The 15 multi-volume courses name their volume themes but no document allocates the catalogue's chapters across those volumes.
5. **No cross-course topic-overlap register.** The master catalogue names subject ownership in prose; no course-by-course overlap table with differences in purpose exists.
6. **No architecture progress tracker.** Progress tracking distinguishes manuscript gates well, but has no architecture-stage tracker (course architecture / book spec / TOC / chapter blueprints as separate tracked stages).
7. **Legacy catalogue conflict (CAT-02).** `book-catalogue.md` and the legacy dependency map still carry a superseded ID allocation (e.g. Seerah as A05, B07/B08, C01–C14, D01–D10, E01–E10) that contradicts the 36-course master index.
8. **Volume-count discrepancy (CAT-01).** Stated 50 core volumes vs a 57 sum of the per-course volume column.
9. **Stale website placeholder copy for YE-04** (see §3 placement gap).

---

## 6. Duplicate or overlapping subjects (observations, not decisions)

Overlaps are real but each has a defensible distinct role; the architecture must define the boundary rather than delete a subject:

- **A01/A02 belief content** vs **YE-01/YE-04 child editions** — pathway editions introduce the same subjects at ages 7–10; the parent courses own the complete treatment (already governed by the pathway editorial rule).
- **A03 (Islam/Iman/Ihsan, five pillars)** vs **A08 (Hanafi Fiqh)** vs **B04 (worship and spiritual discipline)** — A03 owns the conceptual map, A08 the legal practice, B04 the spiritual meaning. Chapter blueprints must state these boundaries explicitly.
- **A05 (Tafsir)** vs **A04 (Qur'anic sciences)** — revelation/sciences vs thematic meaning.
- **A07 (Seerah)** vs **E01 (Prophetic era history)** — Prophetic biography and character vs the historical community and caliphate.
- **B01 (Akhlaq)** vs **B02 (Adab)** vs **C05 (tarbiyah of children)** — science of character vs manners in practice vs raising children.
- **C01/C02 (marriage)** vs pathway YA-10/AF-05/AF-06 — parent courses own depth; pathway editions are age-context introductions.
- **D05 (Digital Muslim)** vs **D06 (contemporary ethics)** vs **AF-13 (digital parenting)** — personal digital conduct vs broader ethical questions vs parenting application.
- **E04 (civilisation achievements)** vs **D02 (Islam and science)** — historical survey vs epistemological discussion.

The topic-overlap register to be produced in the architecture will record each pair, the difference in purpose and the recommended treatment, following the master catalogue's "editorial rule against duplication" (central reference record; primary course owns the full explanation; others summarise with cross-references).

---

## 7. Conflicting course or book titles — unresolved (preserved, not silently resolved)

These are pre-existing documented conflicts (STATUS-RECONCILIATION.md; Books & Manuscript Catalogue §6; PENDING-WORK CAT-01/CAT-02). The architecture work keeps them traceable and changes no permanent ID:

| ID | Master Curriculum Catalogue v1.0 (used by this architecture) | Legacy book-catalogue.md proposal | Handling |
|---|---|---|---|
| A01 | Knowing Allah: The Creator, His Greatness and Our Purpose | Why Am I Here? (purpose of life) | Master catalogue title used; legacy retained as documented conflict |
| A02 | The Foundations of Iman | Knowing Allah | Same rule |
| A05 | Understanding the Qur'an: Tafsir and Thematic Study | Meet Muhammad ﷺ (Seerah) | Same rule |
| A07 | The Life of Prophet Muhammad ﷺ: Seerah and Shama'il | The Companions | Same rule; YE-03 → A07 working crosswalk retained |
| B07, B08 | Not present in the 36-course master index | Truthfulness/Trustworthiness; Islamic Knowledge/Source Literacy | Recorded as legacy-only titles; not created as parent courses |
| C08–C14, D09, D10, E08, E09, E10 | Not present in the master index | Various | Same rule |
| — | Core volumes "50" (stated) vs 57 (column sum) | — | CAT-01 stays OPEN; architecture uses per-course volume counts and states no new total |

**Interim authority rule for this architecture work:** the 36-course Master Curriculum Catalogue v1.0 supplies all parent-course IDs, titles, volume themes and chapter lists. The legacy book catalogue and legacy dependency map remain untouched historical proposals. No permanent ID is reassigned, renamed or retired by this work.

---

## 8. Missing educational progression elements

1. Per-course **parts/units** grouping chapters into teaching stages — absent for all courses.
2. **Per-chapter learning objectives** — exist only inside the four drafted manuscripts (as "اس باب میں ہم کیا سیکھیں گے؟").
3. **Prerequisite chaining at book level** — course-level prerequisites exist; volume-level sequencing does not.
4. **Assessment structure per planned book** — course-level final assessments exist; per-book assessment plans do not.
5. **Visual-resource requirements per chapter** — absent for all planned books.
6. **Pathway-edition specifications** for the 56 planned pathway titles (focus exists; no specification document).

---

## 9. Proposed architecture improvements (for this work, within existing authority)

1. Create a **course architecture document for each of the 36 parent courses** (`courses/<COURSE-ID>/COURSE-ARCHITECTURE_v1.0.md`), containing identity, description, outcomes, parts/units, volume allocation, pathway relationships, source requirements and review requirements — sourced from the master catalogue, with proposed structural elements clearly marked as proposals.
2. Create a **book specification and TOC for every planned core volume** (46 volumes across 35 courses; A02's existing manuscript workspace is reconciled instead of duplicated).
3. Create **chapter blueprints (outlines)** for every planned chapter — the master prompt's minimum template: purpose, learning objectives, topics and subtopics, key questions, practical application, source categories, visual resources, assessment placeholders and future-development status. All outlines marked "Planned — Outline Only".
4. For the **four existing manuscript books**, reconcile rather than duplicate: add course architecture and volume specification documents that reference the existing chapters, answer keys and reviews; do not create parallel outline files for chapters that already have manuscripts.
5. For the **56 planned pathway editions**, create honest edition specifications stating focus, placement, source parent courses, and that the TOC awaits commissioning — no invented chapter lists.
6. Produce the **master architecture index** (`MASTER-COURSE-AND-BOOK-ARCHITECTURE_v1.0.md`) with all schools, courses, volumes, links, blueprint status, manuscript status, review requirements and outstanding decisions, plus a **cross-course dependency and topic-overlap register**.
7. Add an **architecture progress tracker** under `09-progress-tracking/` tracking architecture stages separately from manuscript gates.
8. **Website:** upgrade the YE-04 library entry from placeholder to honest editorial-draft book (12 DRAFT chapters, editorial-draft banner, images from the repository's assets) exactly as YE-01/YE-03 were handled; keep all other planned placeholders unchanged (their chapter rows already carry the catalogue's approved outlines verbatim).

Volume-count handling: this architecture documents the per-course volume counts exactly as the books catalogue records them (the 15 named multi-volume breakdowns plus single volumes). It does not state or create a new total; CAT-01 remains open for the curriculum owner.

---

## 10. Decisions requiring human or scholarly approval

| # | Decision | Why it is not the agent's to make |
|---|---|---|
| D-01 | Retire or formally reconcile the legacy `book-catalogue.md` 40-title structure (CAT-02) | Permanent-ID authority belongs to the curriculum owner |
| D-02 | Confirm the authoritative core-volume total (50 stated vs 57 summed) (CAT-01) | Catalogue totals are owner-maintained |
| D-03 | Approve the proposed **chapter-to-volume allocations** this architecture produces for the 15 multi-volume courses | The catalogue names volume themes but allocates no chapters; the allocation is a new editorial proposal |
| D-04 | Approve the proposed **parts/units groupings** per course | New structural proposal on top of the flat chapter lists |
| D-05 | Confirm the YE-03 → A07 and YE-04 → A02 working crosswalks | Documented as editorial working rules, not board approvals |
| D-06 | Qualified scholarly review of Aqeedah/Tafsir/Hadith/Fiqh/Tasawwuf/family-law/history/governance content before it is labelled reviewed/approved or published (per Part XII specialist-review list) | Religious approval authority rests with qualified scholars; a coding agent may never declare religious content approved. D04 has a recorded draft-first exception: owner and specialist review after the 16-chapter first-draft set, before approval/publication. Other courses follow their own production rules. |

---

## 11. Inspection conclusion

The repository is ready for architecture work: the authoritative course list, chapter lists, source framework and honest-status discipline already exist. The architecture pass must add structure (course architectures, volume specifications, chapter blueprints, overlap register, tracker) without inventing religious content, renaming permanent IDs, declaring scholarly approval, or upgrading any planned title to a manuscript. The one website-side correction identified is the stale YE-04 placeholder, to be upgraded to an honest editorial-draft book entry.

**Inspection verdict:** complete for Stages A–B. No blocking obstacles to Stage C (course architectures).
