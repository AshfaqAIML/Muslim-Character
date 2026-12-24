# SVG Asset and Chapter-Embedding Audit — A01 to E04

**Repository:** `AshfaqAIML/Muslim-Character`  
**Branch:** `main`  
**Audit date:** 24 December 2026  
**Scope:** Parent courses A01–E04 (33 courses)  
**Related standard:** [SVG embedding and accessibility standard](SVG-EMBEDDING-AND-ACCESSIBILITY-STANDARD.md)

## Outcome

The existing SVG artwork was retained in its course, volume, or chapter asset folders. The source SVG files were not pasted into Markdown as XML, moved, or duplicated. Where an existing SVG was not displayed by its learner-facing chapter manuscript, a relative Markdown image reference, descriptive alt text, and a short Urdu caption were added. Where a manuscript already displayed its matching SVG, it was left unchanged.

The repository inventory contains **821 SVG files** in the 33 parent-course folders in this scope. Two D02 files are course-wide diagrams without chapter numbers; the other inventory entries are chapter-associated files. The course table below records the current file inventory and whether the existing artwork is now displayed in the corresponding learner manuscripts.

| Course | SVG files | Chapter coverage / audit result |
|---|---:|---|
| A01 | 18 | Chapters 02–10 linked; Chapter 01 has no matching SVG. |
| A02 | 0 | 12 learner drafts; no SVG artwork exists yet. |
| A03 | 14 | Existing artwork linked in all 12 learner chapters. |
| A04 | 0 | No learner chapter manuscripts and no SVG artwork found in this workspace. |
| A05 | 26 | 13 chapters; existing references already present. |
| A06 | 28 | 14 chapters; existing references retained and missing references added. |
| A07 | 32 | 16 chapters covered. |
| A08 | 30 | 15 chapters covered. |
| B01 | 28 | 14 chapters covered. |
| B02 | 26 | 13 chapters covered; one missing chapter reference added. |
| B03 | 28 | 14 chapters covered. |
| B04 | 24 | 12 chapters covered. |
| B05 | 24 | 12 chapters covered. |
| B06 | 24 | 12 chapters covered. |
| C01 | 24 | 12 chapters covered. |
| C02 | 26 | 13 chapters covered. |
| C03 | 34 | 17 chapters covered. |
| C04 | 24 | 12 chapters covered, including the two chapter files whose names contain “STATUS”. |
| C05 | 24 | 12 chapters covered. |
| C06 | 28 | 14 chapters covered. |
| C07 | 26 | 13 chapters covered. |
| D01 | 24 | 12 chapters covered. |
| D02 | 32 | 30 chapter-associated SVGs embedded across 15 chapters; two course-wide diagrams listed separately in the visual guide. |
| D03 | 22 | 11 chapters with existing visuals covered; Chapters 01 and 06–10 have no matching SVG artwork. |
| D04 | 32 | 16 chapters covered. |
| D05 | 30 | 15 chapters covered. |
| D06 | 30 | 15 chapters covered. |
| D07 | 28 | 14 chapters covered. |
| D08 | 28 | 14 chapters covered. |
| E01 | 28 | 14 chapters covered. |
| E02 | 31 | 15 chapters covered; all chapter-associated artwork linked, including the chapter with an additional visual. |
| E03 | 28 | 14 chapters covered; nested Chapter 11 and Chapters 12–14 manuscripts targeted directly. |
| E04 | 26 | 13 chapters covered; includes Chapter 06 — Astronomy and Observatories. |

## Course-level assets

D02 has two additional diagrams that are not assigned a chapter number:
- `PATRONAGE-AND-LEARNING-ECOSYSTEM.svg`
- `SCHOLARLY-NETWORKS-MAP.svg`

They are displayed in [D02 — Visual Resource Guide](../../courses/D02-ISLAM-SCIENCE-AND-THE-PURSUIT-OF-KNOWLEDGE/VISUAL-RESOURCE-GUIDE.md), rather than being attached arbitrarily to a chapter.

## Remaining visual-production work

This audit is an embedding and inventory pass, not a claim that every course now has a complete visual curriculum.

1. **A01:** create a suitable non-depictive visual for Chapter 01 if the chapter's teaching objectives benefit from one.
2. **A02:** create and review an initial visual set for its 12 learner manuscripts; no SVGs existed at audit time.
3. **A04:** first complete and verify the learner chapter manuscripts; the current workspace had no learner manuscripts to attach visuals to.
4. **D03:** create suitable visuals for Chapters 01 and 06–10; those seven chapters had no corresponding SVG files in the repository.

These are creation tasks, not broken links. No placeholder SVGs were added to disguise the gaps.

## Technical and editorial status

- New Markdown links use relative paths to the existing SVG files.
- Alt text and Urdu captions identify the diagram's subject.
- Chapter content, answer keys, source registers, and package READMEs were not rewritten merely to add an image.
- The SVG source count was not increased by this pass; the changes primarily add Markdown references. The course-level D02 guide and audit/standard documents are new Markdown files.
- Repository tree and GitHub file updates were used to map and commit the changes. **A full browser/print rendering review of all SVGs has not been performed.** In particular, viewBox scaling, Urdu/Arabic shaping, contrast, screen-reader output, and print legibility still need visual QA.
- The existence of an image or a working Markdown path does not establish historical, scientific, religious, legal, or educational accuracy. Source checks and all scholarly, pedagogical, accessibility, editorial, and publication approval gates remain separate.

## Standard for future chapters

Every future learner chapter should keep its SVG source as a separate file, embed it in the chapter Markdown with a relative path, provide useful alt text and a caption, and record factual/source and rendering review status. Do not mark a visual as approved merely because it exists or renders.
