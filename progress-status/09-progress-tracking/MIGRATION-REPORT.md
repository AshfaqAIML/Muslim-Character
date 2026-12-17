# Repository Restructuring Report

**Branch:** `refactor/progress-status-organization`
**Baseline:** `main` at `42555127e561358eb382f4a019fdd922fb71b9f6`
**Destination:** `progress-status/`
**Audit date:** 17 December 2026

## Results

| Metric | Result |
|---|---|
| Original files inspected | **394 tracked files inventoried.** All 201 original Markdown paths were included in automated path/link and exact-hash checks; targeted content and asset review was performed. A full semantic read of every Markdown file was not completed. |
| Files moved | **197** tracked files, using Git moves |
| Documents merged | **0** |
| Exact duplicates removed | **1** Markdown file (byte-identical textbook-generation prompt) |
| Historical documents archived | **2** superseded status snapshots |
| Original assets preserved | **12** image/SVG assets; all original paths' content hashes were checked after migration. Duplicate JPG copies were retained. |
| Broken internal links remaining | **0** across 334 checked local Markdown links in 203 Markdown files |
| Unresolved conflicts | **6** documented in [Status and Authority Reconciliation](../00-project-foundation/STATUS-RECONCILIATION.md) |

The file-by-file old-to-new mapping is in
[`MIGRATION-MAP.tsv`](MIGRATION-MAP.tsv). It includes all 197 moved files and
the removed duplicate's canonical destination.

## Before-and-after directory mapping

| Original location | New location |
|---|---|
| Root project/engineering documents and `docs/` | `00-project-foundation/`, with platform engineering records under `00-project-foundation/platform/` |
| `progress-status/01-curriculum-architecture/catalogue/`, `progress-status/01-curriculum-architecture/courses/`, `progress-status/01-curriculum-architecture/pathways/` | `01-curriculum-architecture/` |
| `books/`, `progress-status/02-books-and-learning-content/textbooks/`, `family-series/`, `role-models/` | `02-books-and-learning-content/` |
| `references/` and scholarly frameworks/policies | `03-scholarly-research-and-references/` |
| `prompts/`, `templates/`, editorial toolkit | `04-teaching-and-generation-toolkit/` |
| `assessments/` and assessment framework | `05-assessment-and-quality-assurance/` |
| `publishing/`, `assets/`, `translations/`, production workflow | `06-publishing-and-production/` |
| Safeguarding and contributor governance material | `07-governance-and-safeguarding/` |
| Content project plans, milestones, risk records | `08-project-management/` |
| `progress/`, `PENDING-WORK.md`, active and archived status records | `09-progress-tracking/` |

The `website/` application, `.github/`, repository instructions, root README,
changelog, contribution guide, license-status file, and `.gitignore` remain at
the root. Empty legacy directories were removed. All moved manuscripts,
references, templates, prompts, and unique content were retained; edits to
existing documents are limited to navigation/path corrections and explicit
status/history notices.

## Duplicates, merges, and archives

- **Removed exact duplicate:** the YE-01 course-folder copy of
  `MASTER_TEXTBOOK_GENERATION_PROMPT_v1.0.md` was byte-identical to the shared
  `PROMPT-05-MASTER-TEXTBOOK-GENERATION.md`. The shared prompt remains
  authoritative; references to the duplicate redirect to it.
- **Identical images retained:** `hero-scholar-library-web.jpg` and
  `reference-previews/homepage-hero.jpg` have identical bytes; likewise
  `project-overview-infographic-web.jpg` and
  `reference-previews/project-overview.jpg`. Both paths in each pair remain
  because they are referenced as distinct resources and image preservation was
  required. Attribution notes remain with the assets.
- **Identical directory markers retained:** `website/src/components/ui/.gitkeep`
  and `website/src/types/.gitkeep` are byte-identical. Both are retained because
  they preserve separate empty application directories.
- **Documents merged:** none. Related curricula, catalogues, prompts, templates,
  roadmaps, manuscripts, and review records serve distinct roles or contain
  unresolved differences; merging them without owner approval could discard
  unique information.
- **Historical archives:** the former project-management status dashboard and
  web-platform status snapshot are retained under
  `09-progress-tracking/historical/`, with archive notices and links to current
  status sources.

## Verification and limitations

- The original tracked tree contained 394 files, including 201 Markdown files.
  Final verification scanned 203 current Markdown files and checked 334 local
  file/directory links: **0 broken links**.
- All 12 image/SVG files remain present. Exact hashes were checked for the
  preserved assets; the two unique JPG artworks and the SVG assets were
  inspected.
- Exact-content hashes were compared across all 394 original tracked files.
  Four duplicate groups were found: the shared prompt, two JPG pairs, and the
  two `.gitkeep` markers. Only the redundant prompt copy was removed.
- No manuscript chapters, Qur'anic/Hadith reference data, source records,
  assessments, or book outlines were intentionally removed. The only removed
  file is the byte-identical prompt duplicate listed above.
- The repository was not subjected to a full semantic read of every Markdown
  body. The migration is preservation-first, and the course/curriculum
  authority conflicts remain explicitly open rather than being silently
  resolved.
