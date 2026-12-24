# SVG Asset and Chapter-Embedding Audit — A01 to E04

**Repository:** `AshfaqAIML/Muslim-Character`  
**Branch:** `main`  
**Audit date:** 24 December 2026  
**Scope:** Parent courses A01–E04 (33 courses)  
**Related standard:** [SVG embedding and accessibility standard](SVG-EMBEDDING-AND-ACCESSIBILITY-STANDARD.md)

## Outcome

The existing SVG artwork was retained in its course, volume, or chapter asset folders. The source SVG files were not pasted into Markdown as XML, moved, or duplicated. Where an existing SVG was not displayed by its learner-facing chapter manuscript, a relative Markdown image reference, descriptive alt text, and a short Urdu caption were added. Where a manuscript already displayed its matching SVG, it was left unchanged.

The repository inventory now contains **859 SVG files** in the 33 parent-course folders in this scope. This is 32 more than the prior 827-file inventory: one new A01 diagram, twelve A02 chapter maps, six D03 chapter maps, and thirteen A04 outline-stage diagrams. Two D02 files are course-wide diagrams without chapter numbers; A04's new assets are explicitly planning-stage visuals embedded in chapter outlines, while the other inventory entries are chapter-associated assets. The course table distinguishes learner-manuscript coverage from outline-stage planning coverage.

| Course | SVG files | Chapter coverage / audit result |
|---|---:|---|
| A01 | 19 | Chapters 01–10 linked; a new Chapter 01 concept map has been embedded. |
| A02 | 12 | One new chapter-specific study map embedded in each of the 12 learner drafts. |
| A03 | 14 | Existing artwork linked in all 12 learner chapters. |
| A04 | 13 | One planning-stage diagram embedded in each of the 13 chapter outlines; learner manuscripts do not yet exist. |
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
| D03 | 28 | 17 chapters covered; six new maps added for Chapters 01 and 06–10, with the 11 existing chapter visuals retained. |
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

1. **A04:** complete and verify the 13 learner chapter manuscripts, then carry the outline-stage visual assets and references into the corresponding learner chapters. The current workspace still has no learner manuscripts.

A01 Chapter 01, all 12 A02 learner chapters, and D03 Chapters 01 and 06–10 have chapter-specific SVGs embedded in learner-facing Markdown. A04 has 13 useful planning diagrams embedded in its chapter outlines, but this does **not** count as completed learner-manuscript integration.

The remaining A04 item is manuscript production and review, not missing visual planning or a broken image link. No placeholder teaching chapters were created.

## Representative rendering QA — 24 December 2026

- Seven representative diagrams were exported to 1200-pixel-wide PNGs with Inkscape and visually inspected: A01 Chapter 01, A02 Chapter 01, A04 Chapters 01, 09 and 13, and D03 Chapters 06 and 07.
- The inspected images showed Urdu/Arabic shaping with the installed Noto Naskh Arabic and Noto Sans Arabic fonts. The A01 and A02 samples showed no visible text overflow.
- The first A04 renders exposed Urdu description lines overflowing their cards and a collision between the Chapter 13 tracker heading and its instruction. All 13 A04 outline diagrams were updated with explicit line wrapping; the tracker instruction was repositioned; compact five-row cards were given adjusted heading spacing.
- The D03 sample exposed an overlong line in the Causality map. All six newly created D03 diagrams now use wrapped detail text, 16-pixel detail type, and reflowed row spacing.
- GitHub read-back checks passed on all 13 A04 diagrams and all six new D03 diagrams. A04 detail lines are limited to 62 Unicode code points per line; D03 detail lines are limited to 35. A01/A02/D03/A04 files checked in this pass contain SVG title/description metadata and no scripts, embedded images, or foreign objects.

**Scope limit:** This is representative raster QA plus static checks, not a complete render inspection of all 859 SVGs. A full browser, responsive-size and print review—including contrast, accessibility tooling, fallback-font behaviour and every diagram's legibility—remains outstanding.

## Technical and editorial status

- New Markdown links use relative paths to the existing SVG files.
- Alt text and Urdu captions identify the diagram's subject.
- Chapter content, answer keys, source registers, and package READMEs were not rewritten merely to add an image.
- The current 859-file inventory reflects 32 newly created SVG assets across A01, A02, A04 and D03, in addition to the earlier artwork.
- Each of the 13 A04 chapter outlines was fetched again from GitHub; every outline contains the expected relative image reference and planning-stage label, and all 13 SVG asset paths exist in the repository tree.
- The six D03 learner Markdown files and their SVG assets passed relative-link and asset read-back checks.
- A01 Chapter 01 and all 12 A02 chapters were committed with image references; A02's 12 relative links and asset paths passed read-back verification.
- A04 outline diagrams deliberately use text-based, non-depictive layouts. They do not depict Allah, Prophets, angels or unseen realities, and do not reproduce Qur'anic verses or hadith quotations.
- Repository tree and GitHub file updates were used to map and commit the changes. **A full browser/print rendering review of all SVGs has not been performed.** In particular, viewBox scaling, Urdu/Arabic shaping, contrast, screen-reader output, and print legibility still need visual QA.
- The existence of an image or a working Markdown path does not establish historical, scientific, religious, legal, or educational accuracy. Source checks and all scholarly, pedagogical, accessibility, editorial, and publication approval gates remain separate.

## Standard for future chapters

Every future learner chapter should keep its SVG source as a separate file, embed it in the chapter Markdown with a relative path, provide useful alt text and a caption, and record factual/source and rendering review status. Do not mark a visual as approved merely because it exists or renders.
