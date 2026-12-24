# SVG Asset and Chapter-Embedding Audit — A01 to E04

**Repository:** `AshfaqAIML/Muslim-Character`  
**Branch:** `main`  
**Audit date:** 24 December 2026  
**Scope:** Parent courses A01–E04 (33 courses)  
**Related standard:** [SVG embedding and accessibility standard](SVG-EMBEDDING-AND-ACCESSIBILITY-STANDARD.md)

## Outcome

The existing SVG artwork was retained in its course, volume, or chapter asset folders. The source SVG files were not pasted into Markdown as XML, moved, or duplicated. Where an existing SVG was not displayed by its learner-facing chapter manuscript, a relative Markdown image reference, descriptive alt text, and a short Urdu caption were added. Where a manuscript already displayed its matching SVG, it was left unchanged.

The repository inventory now contains **861 SVG files** in the 33 parent-course folders in this scope. This is 34 more than the prior 827-file inventory: one new A01 diagram, twelve A02 chapter maps, six D03 chapter maps, thirteen A04 outline-stage diagrams, and two E04 Chapter 14 visuals (a literary/language map and a poem-study worksheet). Two D02 files are course-wide diagrams without chapter numbers; A04's new assets are explicitly planning-stage visuals embedded in chapter outlines, while the other inventory entries are chapter-associated assets. The course table distinguishes learner-manuscript coverage from outline-stage planning coverage.


**Scope reconciliation — 24 December 2026:** The recursive Git tree contains 960 SVG files repository-wide. Exactly 861 are in the 33 parent-course folders covered by this A01–E04 audit; the other 99 are outside this audit's defined course scope and must not be added to the 861 course-scoped total.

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
| E04 | 28 | 14 chapters covered; includes Chapter 06 — Astronomy and Observatories and two visuals for Chapter 14 — Literature, Poetry and Philosophy. |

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

**Scope limit:** This is representative raster QA plus static checks, not a complete render inspection of all 861 SVGs. A full browser, responsive-size and print review—including contrast, accessibility tooling, fallback-font behaviour and every diagram's legibility—remains outstanding.


## Batch 001 — A01–A04 full rendering and visual review — 24 December 2026

**Scope:** 58 SVG assets across A01 (19), A02 (12), A03 (14) and A04 (13).

- All 58 assets were exported by Inkscape to 1200-pixel-wide PNGs on the first full pass; all 58 rendered successfully.
- The machine report recorded 0 invalid XML files, 0 missing viewBoxes, 0 missing SVG titles, 0 missing SVG descriptions, 0 script elements and 0 foreignObject elements.
- Fifteen four-up contact sheets were generated and visually reviewed. The contact-sheet review covered all 58 assets; targeted full-size renders were then inspected for the A03 diagrams that needed correction.
- No new visible overflow or clipping issue was identified in the A01, A02 or A04 contact sheets. Urdu/Arabic shaping was visible in the inspected Noto-font renders. This is not a claim of browser or fallback-font equivalence.

### Confirmed defects corrected

| Asset | Observed defect | Correction and retest |
|---|---|---|
| A03 Chapter 08 — Four Sunni Madhhabs | Header/footer spacing was tight, and the explanatory line sat too close to the lower note panel. | Reduced header type, adjusted title/subtitle baselines, increased the gap above the note panel and moved its contents down. The corrected 1200-pixel render was inspected. |
| A03 Chapter 09 — Hanafi School Historical Development | The connector path crossed or crowded the Urdu explanatory sentence. | Moved the explanatory sentence below the main flow, gave the connector a dedicated empty band, and increased the viewBox height. The exact latest SVG source was rendered locally with Inkscape at 1200 × 960 and visually inspected. |
| A03 Chapter 11 — Social Duties Checklist | Four RTL checklist descriptions extended beyond their card boundaries. | Repositioned descriptions within the four panels, reduced the list type size slightly and separated checkbox outlines from the text. The corrected 1200-pixel render was inspected. |

The exact source corrections are committed on main:
- [A03 Chapter 11 checklist correction](https://github.com/AshfaqAIML/Muslim-Character/commit/4c1f89ca9e727d054c48aedb25d14e36485c140f)
- [A03 Chapter 08 spacing correction](https://github.com/AshfaqAIML/Muslim-Character/commit/2a9718e297608ed05ef03ac22f446bd786c91c04)
- [A03 Chapter 09 connector and note separation](https://github.com/AshfaqAIML/Muslim-Character/commit/c5ce10e69eba13e31e08c13cb4752ccaed3d5531)

A reusable Inkscape batch renderer and GitHub Actions workflow were added at scripts/qa/render_svg_batch.py and .github/workflows/svg-visual-qa-batch-001.yml. The uploaded QA artifact contains full PNG renders, contact sheets and a per-file manifest.

**Review boundary:** The contact sheets were reviewed for all 58 assets, but this was not a full-size, element-by-element expert review of every diagram. Browser rendering, mobile/responsive sizes, print legibility, contrast testing with dedicated accessibility tools, screen-reader output, fallback-font behaviour and factual/source review remain separate pending gates. A render pass does not constitute scholarly, pedagogical or publication approval.


## Batch 002 — A05–A08 first render, contact-sheet review and corrections — 24 December 2026

**Scope:** 116 SVG assets across A05 (26), A06 (28), A07 (32) and A08 (30).

### First-pass technical result

- Inkscape parsed and rendered **114 of 116** files to 1200-pixel-wide PNGs.
- Two files failed XML parsing because literal ampersands were not escaped in English labels: A06 Volume II Chapter 12 (line 34) and A07 Chapter 16 Shama'il Traits Gallery (line 15).
- The same first-pass manifest recorded 2 invalid XML files, 2 missing viewBoxes (the two XML failures), 4 missing SVG titles and 4 missing SVG descriptions. The two renderable files without title/description were A07's Arabia Regional Orientation and Tribal Society and Trade diagrams.
- Twenty-nine contact sheets were generated from the batch and visually reviewed. Targeted full-size inspection confirmed layout and contrast defects in multiple A05 diagrams, an A06 Companion gallery, A07's Arabia note and Sahifah card, and A08's prayer checklist and course-practice map.

### Source corrections committed

The two malformed XML files were corrected by escaping ampersands. The two A07 diagrams without accessibility metadata received titles, descriptions, and image semantics. Additional visual defects were corrected in these 18 source files:

- **A05:** Chapter 02 Ayah Meaning Card; Chapter 04 Four Pillars of Success; Chapter 05 Social Ethics Code and Verify News Flowchart; Chapter 06 Luqman Counsel Ladder and Parent–Child Conversation Guide; Chapter 07 Al-Isra Ethical Charges; Chapter 08 Blessings Catalogue and Surah Structure; Chapter 09 Prophetic Study Pattern and Prophets Named in Qur'an Map; Chapter 10 Justice–Mercy Balance Diagram; Chapter 13 Qur'an-Centred Programme Planner.
- **A06:** Chapter 03 Companion Transmitters Gallery.
- **A07:** Chapter 01 Arabia Regional Orientation; Chapter 10 Sahifah Themes.
- **A08:** Chapter 06 Conditions and Obligations Checklist; Chapter 15 Course Practice Synthesis Map.

The corrections address: group shadow filters that caused dark panels to disappear in Inkscape; RTL labels expanding in the wrong direction and overlapping adjacent cards; text contrast where panel fills failed to render; an overlong route note; a crowded Sahifah heading; an overflowing checklist footer; and a central Urdu heading wider than its card. These are source-file edits, not annotations on screenshots.

The per-file source fixes are committed individually to main. Relevant representative commits include:
- [A05 Ayah card](https://github.com/AshfaqAIML/Muslim-Character/commit/c1534a8085d598fb3d8bde97a4a1f84850059406)
- [A05 Four Pillars](https://github.com/AshfaqAIML/Muslim-Character/commit/8185e62d272efc6940b1c7b01218799e4e78c98a)
- [A05 Social Ethics Code](https://github.com/AshfaqAIML/Muslim-Character/commit/f12c90e42a794b9480ac47d43c941cc43a6a9d15)
- [A05 Verify News Flowchart](https://github.com/AshfaqAIML/Muslim-Character/commit/d4562152164a74bfcf0ae2e25de032d11610b8f9)
- [A05 Al-Isra RTL layout](https://github.com/AshfaqAIML/Muslim-Character/commit/39a2d71ad712b1a16159860d3e90bb7ee6c7ff2b)
- [A05 Surah Structure RTL layout](https://github.com/AshfaqAIML/Muslim-Character/commit/e633ebf4996f37d0f07c9fd0a6a2f87a99cdee49)
- [A06 Companion gallery](https://github.com/AshfaqAIML/Muslim-Character/commit/3cdf154631bedc1ef69c96a9e15a260797f49122)
- [A07 Arabia schematic](https://github.com/AshfaqAIML/Muslim-Character/commit/34a639fc8bfceb449c733e825fdb16fa5d3066ce)
- [A07 Sahifah themes](https://github.com/AshfaqAIML/Muslim-Character/commit/b5ed83a67f6bc8ee80aeaca693a486607c36ccd7)
- [A08 Conditions and Obligations checklist](https://github.com/AshfaqAIML/Muslim-Character/commit/b767c1cb6f608916c83029101a3c4f7631b9415d)
- [A08 Course Practice Synthesis map](https://github.com/AshfaqAIML/Muslim-Character/commit/b9ca7e55806760feaf3fc730c505ae605d8557c7)

**Additional full-size review corrections — 24 December 2026:** A targeted inspection of the post-fix contact sheets found two residual defects not obvious in the first contact-sheet pass. A05 Chapter 04's top question banner still used an individual drop-shadow filter that caused the banner to disappear in Inkscape; that last filter was removed. A06 Chapter 03's fifth Companion profile was still too short and its citation overlapped the Urdu name; the canvas and fifth profile were expanded to a full-height card with separate title, Urdu name, description and citation lines. These edits are committed at [A05 Chapter 04 header correction](https://github.com/AshfaqAIML/Muslim-Character/commit/6e6a0749d415f61201880aa414782bb4f6eaf0b9) and [A06 Companion gallery fifth-card correction](https://github.com/AshfaqAIML/Muslim-Character/commit/802f3450aa8d4b7cf7d4a7f96e7e659e1caa4ce0).

**Final post-fix rendering result — 24 December 2026:** The latest GitHub Actions run against source revision `802f3450aa8d4b7cf7d4a7f96e7e659e1caa4ce0` completed successfully (run [51618144751](https://github.com/AshfaqAIML/Muslim-Character/actions/runs/51618144751)). Inkscape rendered all **116/116** SVGs at 1200-pixel width. The final manifest reports **0 render failures, 0 invalid XML files, 0 missing viewBoxes, 0 missing SVG titles and 0 missing SVG descriptions**. All **29 contact sheets** from the final artifact were visually reviewed, and the specifically corrected A05 Chapter 04 banner, A06 Chapter 03 fifth Companion card, and A08 Chapters 06 and 15 were inspected at full size. The final source changes for these last residual defects are [A05 Chapter 04](https://github.com/AshfaqAIML/Muslim-Character/commit/6e6a0749d415f61201880aa414782bb4f6eaf0b9) and [A06 Chapter 03](https://github.com/AshfaqAIML/Muslim-Character/commit/802f3450aa8d4b7cf7d4a7f96e7e659e1caa4ce0).

**Batch 002 status:** Inkscape rendering and contact-sheet QA are complete. This is not full-size element-by-element expert review of every diagram and does not constitute browser, responsive/mobile, print, contrast-tool, screen-reader, fallback-font, factual/source, scholarly, pedagogical or publication approval. Those remain separate pending gates.

**Review boundary:** Contact-sheet review is not a full-size expert inspection of every SVG. Browser rendering, mobile/responsive sizes, print legibility, contrast testing with dedicated accessibility tools, screen-reader output, fallback-font behaviour and factual/source accuracy remain separate pending gates.

## Technical and editorial status

- New Markdown links use relative paths to the existing SVG files.
- Alt text and Urdu captions identify the diagram's subject.
- Chapter content, answer keys, source registers, and package READMEs were not rewritten merely to add an image.
- The current 861-file inventory reflects 34 additions over the prior 827-file count: one A01 diagram, twelve A02 chapter maps, six D03 chapter maps, thirteen A04 outline diagrams and two E04 Chapter 14 visuals.
- Each of the 13 A04 chapter outlines was fetched again from GitHub; every outline contains the expected relative image reference and planning-stage label, and all 13 SVG asset paths exist in the repository tree.
- The six D03 learner Markdown files and their SVG assets passed relative-link and asset read-back checks.
- A01 Chapter 01 and all 12 A02 chapters were committed with image references; A02's 12 relative links and asset paths passed read-back verification.
- A04 outline diagrams deliberately use text-based, non-depictive layouts. They do not depict Allah, Prophets, angels or unseen realities, and do not reproduce Qur'anic verses or hadith quotations.
- Repository tree and GitHub file updates were used to map and commit the changes. **A full browser/print rendering review of all SVGs has not been performed.** In particular, viewBox scaling, Urdu/Arabic shaping, contrast, screen-reader output, and print legibility still need visual QA.
- The existence of an image or a working Markdown path does not establish historical, scientific, religious, legal, or educational accuracy. Source checks and all scholarly, pedagogical, accessibility, editorial, and publication approval gates remain separate.

## Standard for future chapters

Every future learner chapter should keep its SVG source as a separate file, embed it in the chapter Markdown with a relative path, provide useful alt text and a caption, and record factual/source and rendering review status. Do not mark a visual as approved merely because it exists or renders.
