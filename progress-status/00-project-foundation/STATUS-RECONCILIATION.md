# Status and Authority Reconciliation

This note preserves unresolved differences found during the repository
reorganisation. It does not choose a religious, curriculum, or course-ID
interpretation where the source documents do not establish an authoritative
decision. The dashboard is the current navigation and status index; the cited
source documents remain available for the relevant workstream.

## Unresolved conflicts

| Topic | Conflicting evidence | Interim handling |
|---|---|---|
| Website implementation phase | `platform/DEVELOPMENT_ROADMAP.md` (updated 17 December 2026) records Phases 1–8 complete. `platform/PROJECT_OVERVIEW.md` describes an earlier Phase 5 state; `platform/TECHNICAL_ARCHITECTURE.md` has older Phase 4 metadata; the archived project-management dashboard says foundation/planning; the archived web-platform status says Phase 6. | Use the latest detailed roadmap for the current software status. Keep older snapshots archived as historical records; verify against the maintained roadmap before changing the status. |
| Product architecture | `ARCHITECTURE.md` describes a content-first workspace and a future digital platform. The current platform documents and `website/` show an active full-stack application. | Treat the former as the content repository's conceptual architecture and the platform documents as the implemented web application architecture. Their original statements about whether a platform exists are historically inconsistent; neither document is deleted. |
| A01/A02 course-to-book mapping | `01-curriculum-architecture/catalogue/book-catalogue.md` proposes A01 “Why Am I Here?” and A02 “Knowing Allah.” The master curriculum catalogue and implementation records use overlapping but different course labels; the active A02 book is “Foundations of Iman,” while YE-01 is described as A01/Knowing Allah. | Do not reassign or rename course IDs in this migration. Curriculum-owner decision and synchronized catalogue/CMS update are required. |
| YE-03 parent course | `YE-03-COMPLETION-STATUS_v1.0.md` records A07 in the Master Curriculum Catalogue and A05 in a separate Book Catalogue. | Keep both source records; course mapping requires curriculum-owner confirmation. |
| Core-volume count | The Books & Manuscript Catalogue states 50 core volumes, while the sum of its 36-course volume column is 57. The discrepancy is also tracked as CAT-01 in `09-progress-tracking/PENDING-WORK.md`. | Do not adjust catalogue totals or website entries during this migration. Curriculum-owner reconciliation is required. |
| Roadmap scope distinction (not an unresolved conflict) | `08-project-management/roadmap.md` covers the content programme; `platform/DEVELOPMENT_ROADMAP.md` covers the website implementation. They have similar names but different scopes. | Preserve both as separate roadmaps; use the explicit workstream labels in the dashboard. |
| Project charter versions | `MASTER_PROJECT_CHARTER_v1.0.md` and `PROJECT_CHARTER.md` both describe project intent, but differ in scope and detail. | Retain both. No merge or authority decision was made without a documented approval history. |

## Exact duplicate found

`02-books-and-learning-content/textbooks/YE-01-MY-FIRST-JOURNEY-TO-KNOWING-ALLAH/MASTER_TEXTBOOK_GENERATION_PROMPT_v1.0.md`
was byte-identical to
`04-teaching-and-generation-toolkit/prompts/PROMPT-05-MASTER-TEXTBOOK-GENERATION.md`.
The shared toolkit prompt is retained as canonical; the course-folder duplicate
was removed. Existing references to the course-local copy are redirected to the
shared prompt.

Two pairs of JPG files were byte-identical. Both copies of each image remain in
the repository because image preservation was prioritized and the copies have
separate intended paths. Their attribution record is preserved.

The two `website/` `.gitkeep` marker files are also byte-identical. Both remain
because they preserve separate empty application directories (`src/components/ui/`
and `src/types/`).

## Consolidation decisions

- The course catalogue, curriculum master catalogue, learning outcomes,
  dependency map, and age-based pathways remain distinct resources: they serve
  different functions and are not byte-identical duplicates.
- Templates remain separate from prompts because reusable document structures
  and task instructions are different resources.
- The content-project roadmap remains separate from the software roadmap.
- No educational manuscript, source register, assessment, or unique reference
  was merged or removed.
- Two superseded status snapshots are retained in
  `../09-progress-tracking/historical/`; they are historical evidence, not active
  status instructions.

These are migration findings, not approvals of curriculum content or scholarly
claims.
