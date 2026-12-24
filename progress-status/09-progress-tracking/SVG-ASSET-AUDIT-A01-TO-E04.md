# SVG Asset and Chapter-Embedding Audit — A01 to E04

**Repository:** `AshfaqAIML/Muslim-Character`  
**Branch:** `main`  
**Audit date:** 24 December 2026  
**Scope:** Parent courses A01–E04 (33 courses)  
**Related standard:** [SVG embedding and accessibility standard](SVG-EMBEDDING-AND-ACCESSIBILITY-STANDARD.md)

## Outcome

The existing SVG artwork was retained in its course, volume, or chapter asset folders. The source SVG files were not pasted into Markdown as XML, moved, or duplicated. Where an existing SVG was not displayed by its learner-facing chapter manuscript, a relative Markdown image reference, descriptive alt text, and a short Urdu caption were added. Where a manuscript already displayed its matching SVG, it was left unchanged.

The repository inventory now contains **863 SVG files** in the 33 parent-course folders in this scope. This is 36 more than the prior 827-file inventory: one new A01 diagram, twelve A02 chapter maps, six D03 chapter maps, thirteen A04 outline-stage diagrams, and four E04 additions across its recent Chapter 14 and Chapter 15 work. Two D02 files are course-wide diagrams without chapter numbers; A04's new assets are explicitly planning-stage visuals embedded in chapter outlines, while the other inventory entries are chapter-associated assets. The course table distinguishes learner-manuscript coverage from outline-stage planning coverage.


**Scope reconciliation — 24 December 2026:** The recursive Git tree contains 962 SVG files repository-wide. Exactly 863 are in the 33 parent-course folders covered by this A01–E04 audit; the other 99 are outside this audit's defined course scope and must not be added to the 863 course-scoped total.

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
| E04 | 30 | 15 chapters covered; includes Chapter 06 — Astronomy and Observatories and four new visuals across the recent Chapter 14 and Chapter 15 work. |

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

**Scope limit:** This is representative raster QA plus static checks, not a complete render inspection of all 863 SVGs. A full browser, responsive-size and print review—including contrast, accessibility tooling, fallback-font behaviour and every diagram's legibility—remains outstanding.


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


## Batch 003 — B01–B06 first render, contact-sheet review and corrections — 24 December 2026

**Scope:** 154 SVG assets across B01 (28), B02 (26), B03 (28), B04 (24), B05 (24) and B06 (24).

### First-pass technical result

- Inkscape rendered **153 of 154** files at 1200-pixel width.
- One file failed XML parsing: B02 Volume I Chapter 05, `CHAPTER-05-TEACHER-INTERVIEW-SHEET.svg`. The report identified a mismatched closing tag at line 22.
- The first-pass manifest recorded 1 invalid XML file, 1 missing viewBox, 1 missing title and 1 missing description; these all refer to that single malformed source.
- **39 contact sheets** were produced and visually reviewed.

### Confirmed source defects and corrections

- **B02 Chapter 05 — Teacher Interview Sheet:** added the missing closing tag for its nested SVG group.
- **B04 Chapter 01 — Practice Audit Sheet:** corrected RTL anchoring and removed the drop-shadow filters that caused the dark table header to disappear in Inkscape.
- **B04 Chapter 01 — Worship Tree Diagram:** removed group and object drop-shadow filters that caused the label panels to disappear.
- **B04 Chapter 03 — Khushu Training Ladder:** separated the sixth step from the page heading by extending the canvas and repositioning the ladder and footer.
- **B04:** corrected right-edge RTL anchors in Chapter 06 Station Wordings Card; Chapter 07 Quran Devotion Planner and Reflective Recitation Guide; Chapter 08 Night Prayer Guide and Sleep Worship Schedule; Chapter 09 Gratitude Increase Journal; Chapter 10 Distress Prayers Card and Trial Journal Template; and Chapter 11 Weekly Schedule Template.
- **B05 Chapter 12 — Covenant Template and Readiness Rubric:** corrected right-edge Urdu text anchoring so long labels remain inside their panels.
- **B06:** corrected right-edge Urdu anchoring in Chapter 01 Body Signals Map and Emotion Triangle Diagram; Chapter 02 Heart–Mind–Body Diagram and Pause Practice Card; and Chapter 06 Boundary Ladder Diagram and Boundary Scripts Card.

These are corrections to source SVGs, not screenshot annotations. Representative commits:
- [B02 Teacher Interview Sheet XML repair](https://github.com/AshfaqAIML/Muslim-Character/commit/50ea5b13b46555cf80a89a8fc948112383a5be3b)
- [B04 Practice Audit Sheet](https://github.com/AshfaqAIML/Muslim-Character/commit/6c40ca0c609db742be3d32edc082bcd929233b2c)
- [B04 Worship Tree Diagram](https://github.com/AshfaqAIML/Muslim-Character/commit/f021626df38785b375194c38d07cded97fc01512)
- [B04 Khushu Training Ladder](https://github.com/AshfaqAIML/Muslim-Character/commit/ac84dee94c484f09c373b22912605e5736059206)
- [B04 Quran Devotion Planner](https://github.com/AshfaqAIML/Muslim-Character/commit/6dbcc65b15fc81dba582f7ce48f977052475dbeb)
- [B05 Covenant Template](https://github.com/AshfaqAIML/Muslim-Character/commit/8f768a078d732db195969409b6dca21a78563ebf)
- [B05 Readiness Rubric](https://github.com/AshfaqAIML/Muslim-Character/commit/ddfe766759a3cec8ea175c701fdd0245e69a34ac)
- [B06 Body Signals Map](https://github.com/AshfaqAIML/Muslim-Character/commit/317528918bac4e1295ec754f92b651ce5083e2e5)
- [B06 Emotion Triangle Diagram](https://github.com/AshfaqAIML/Muslim-Character/commit/95d1b16d69fa9a59ef18fe3a863276910ae7d9a4)
- [B06 Pause Practice Card](https://github.com/AshfaqAIML/Muslim-Character/commit/0346c52b98195ba32e3118d29ad27c1d5b6f26f8)
- [B06 Boundary Ladder Diagram](https://github.com/AshfaqAIML/Muslim-Character/commit/116c694e18da77bc73e2db8d6a11a4db1c08c248)

**Final post-fix rendering and visual-review result — 24 December 2026:** The final GitHub Actions run [51620294874](https://github.com/AshfaqAIML/Muslim-Character/actions/runs/51620294874) completed successfully against corrected source revision `90c34c835b0b94335ea099903f500e01bc27b8f5`. The renderer found exactly **154 / 154 expected** B01–B06 assets and rendered all **154/154** with Inkscape at 1200-pixel width. The final manifest reports **0 render failures, 0 invalid XML files, 0 missing viewBoxes, 0 missing SVG titles, 0 missing SVG descriptions, 0 script elements and 0 foreignObject elements**. The strict expected-scope check matched. All **39 final contact sheets** were visually reviewed. Full-size targeted inspection confirmed the B02 Teacher Interview Sheet XML repair; B04's Practice Audit Sheet header, Worship Tree panels, Khushu ladder separation, Station Wordings Card, Quran Devotion Planner and Night Prayer Guide; B05's Chapter 12 Covenant Template and Readiness Rubric; and B06's Body Signals Map, Emotion Triangle, Heart–Mind–Body diagram, Pause Practice Card, Boundary Ladder and Boundary Scripts card. The final run produced artifact `svg-visual-qa-batch-003` (artifact ID `17783020365`), containing the per-file manifest, 154 PNG renders and 39 contact sheets.

**Batch 003 status:** Inkscape rendering, structural checks and contact-sheet review are complete. The 21 source SVG corrections listed above are committed. This is not full-size expert inspection of every one of the 154 diagrams, nor browser rendering, mobile/responsive, print, dedicated contrast-tool, screen-reader, fallback-font, factual/source, scholarly or pedagogical approval. Those remain separate pending quality gates.

**Review boundary:** Contact-sheet review and Inkscape rendering do not constitute full-size expert inspection of every SVG, browser or responsive/mobile validation, print testing, dedicated contrast-tool or screen-reader testing, fallback-font validation, or factual, scholarly and pedagogical approval. Those remain separate quality gates.

## Technical and editorial status

- New Markdown links use relative paths to the existing SVG files.
- Alt text and Urdu captions identify the diagram's subject.
- Chapter content, answer keys, source registers, and package READMEs were not rewritten merely to add an image.
- The current 863-file inventory reflects 36 additions over the prior 827-file count: one A01 diagram, twelve A02 chapter maps, six D03 chapter maps, thirteen A04 outline diagrams and four E04 additions.
- Each of the 13 A04 chapter outlines was fetched again from GitHub; every outline contains the expected relative image reference and planning-stage label, and all 13 SVG asset paths exist in the repository tree.
- The six D03 learner Markdown files and their SVG assets passed relative-link and asset read-back checks.
- A01 Chapter 01 and all 12 A02 chapters were committed with image references; A02's 12 relative links and asset paths passed read-back verification.
- A04 outline diagrams deliberately use text-based, non-depictive layouts. They do not depict Allah, Prophets, angels or unseen realities, and do not reproduce Qur'anic verses or hadith quotations.
- Repository tree and GitHub file updates were used to map and commit the changes. **A full browser/print rendering review of all SVGs has not been performed.** In particular, viewBox scaling, Urdu/Arabic shaping, contrast, screen-reader output, and print legibility still need visual QA.
- The existence of an image or a working Markdown path does not establish historical, scientific, religious, legal, or educational accuracy. Source checks and all scholarly, pedagogical, accessibility, editorial, and publication approval gates remain separate.

## Standard for future chapters

Every future learner chapter should keep its SVG source as a separate file, embed it in the chapter Markdown with a relative path, provide useful alt text and a caption, and record factual/source and rendering review status. Do not mark a visual as approved merely because it exists or renders.


## Batch 004 — C01–C07 (186 SVG assets)

**Scope and inventory**

| Course | Expected SVGs | Found and rendered |
|---|---:|---:|
| C01 | 24 | 24 |
| C02 | 26 | 26 |
| C03 | 34 | 34 |
| C04 | 24 | 24 |
| C05 | 24 | 24 |
| C06 | 28 | 28 |
| C07 | 26 | 26 |
| **Total** | **186** | **186** |

The strict total and per-course inventory check passed. The final renderer manifest reports **186 successful Inkscape renders, 0 failed renders, 0 invalid XML files, 0 missing viewBoxes, 0 missing SVG titles, 0 missing SVG descriptions, 0 script elements and 0 foreignObject elements**. All renders were generated at 1200-pixel width. The renderer generated **47 contact sheets**.

**First-pass defect and correction**

The first pass rendered 185/186 files. The sole XML failure was C02 Volume 01 Chapter 10, `CHAPTER-10-MEDIATION-PATHWAY-DIAGRAM.svg`, where a raw ampersand in the English phrase “Abuse, Neglect & Protection” made the XML invalid. The ampersand was escaped as `&amp;` in the source SVG, commit [C02 mediation diagram XML repair](https://github.com/AshfaqAIML/Muslim-Character/commit/5bb0092f5b86ed495194aa748d105294d844db15). The final run subsequently rendered this diagram successfully.

**Source-level visual corrections**

The contact-sheet and full-size review exposed source defects that a successful XML parse alone could not detect. Corrections were made in the SVG source files:

- **C03:** corrected Urdu right-to-left text anchoring in the safety teaching cards, monthly parenting meeting agenda, parenting covenant, life-skills checklist and no-explosion promise certificate.
- **C04:** corrected RTL text placement in parental commitment, mother-support, father-engagement, father-presence, family halaqah, family-meeting and will-planning assets. Additional full-size review corrected the Bedtime Ritual Card and Postnatal Support Plan Template. The Father Presence Ladder captions were shortened, repositioned and reduced in size so they fit within the stepped panels.
- **C05:** removed group-level shadow filters that caused Inkscape to omit card contents in the Teen Storm Guide, Handover Timeline, Life Skills Checklist, Response Protocol Card and Signs Poster Parent. Corrected RTL labels in affected assets. The Repair Ritual Card used a separate filter ID (`sh2`); that group filter was also removed so its six central steps render.
- **C06:** corrected RTL placement in the context guide, equality and hard-questions cards, learning-right timeline, Aisha profile, women-companions gallery, research and scholar timelines, education/mentorship materials, fiqh references and related resources. Removed Inkscape-breaking group shadow filters from ten affected C06 diagrams, including the Context Reading Guide, Quranic Texts Reference Set, Equality Texts Card, Hard Questions Notebook, Research Starter Bibliography, Women Scholars Timeline, Aisha Scholar Profile, Women Companions Gallery and Study Options Resource List. The Reliable Fiqh Question Channels flowchart was then reworked at source: title/body text zones were moved and resized to keep headings clear of numbered markers and connector arrows.
- **C07:** corrected RTL alignment in the Listening Drills Sheet, Anger Map, Change Path Checklist, Circle Starter Guide, Professional Ethics Charter, Leadership Tests Card, Five-Year Growth Plan, Respect Code and Bystander Intervention Scripts. The Legacy Project Starter worksheet received a separate full-size RTL alignment correction.

These are source SVG edits, not annotations to rendered screenshots. Representative source commits include:
- [C04 Bedtime Ritual Card RTL correction](https://github.com/AshfaqAIML/Muslim-Character/commit/f5f79f73bd5429e590f7b9cbd65382efa7416110)
- [C04 Postnatal Support Plan Template RTL correction](https://github.com/AshfaqAIML/Muslim-Character/commit/2916eb52efd8d045189ee5d37056f5ffa91d8119)
- [C04 Father Presence Ladder caption fit](https://github.com/AshfaqAIML/Muslim-Character/commit/0b36219a914fa1a8fd8cbb58efd90e38ff45a8db)
- [C05 Repair Ritual Card content restoration](https://github.com/AshfaqAIML/Muslim-Character/commit/8e8088fb67ef0637c8de1b68f9c8cb3a924f3840)
- [C06 Context Reading Guide filter correction](https://github.com/AshfaqAIML/Muslim-Character/commit/fe93cdbd2f36578d31aa12f62dbcdaaab5949c04)
- [C06 Quranic Text Reference Set filter correction](https://github.com/AshfaqAIML/Muslim-Character/commit/1f91552d3e623186e1dab228ad4177a25ead89f5)
- [C06 Reliable Fiqh Question Channels layout correction](https://github.com/AshfaqAIML/Muslim-Character/commit/9ac3454f439181724022cabe0f77d2196eff5c69)
- [C07 Legacy Project Starter RTL correction](https://github.com/AshfaqAIML/Muslim-Character/commit/b7e52d59d922afaa2cb5a348e5757d568c0bc5b7)
- [C07 Bystander Intervention Scripts RTL correction](https://github.com/AshfaqAIML/Muslim-Character/commit/38811d6735b021193c91044128866106e69ab47e)

**Final post-review rendering and verification — 24 December 2026**

The final GitHub Actions run [51627734364](https://github.com/AshfaqAIML/Muslim-Character/actions/runs/51627734364) completed successfully against source revision `08e8f3ce85d6d86f47ec2f39d6a23d019fe3d51e`. The final manifest confirms the complete **186/186** C01–C07 inventory and all structural/render metrics listed above. It generated artifact `svg-visual-qa-batch-004` (artifact ID `17784572591`), containing the manifest, report, 186 PNG renders and 47 contact sheets.

All 47 contact sheets were reviewed during the final visual-review sequence. Full-size reinspection of corrected assets confirmed the C02 Mediation Pathway Diagram; C04 Bedtime Ritual Card, Postnatal Support Plan Template and Father Presence Ladder; C05 Repair Ritual Card; C06 Context Reading Guide, Quranic Texts Reference Set and Reliable Fiqh Question Channels; and C07 Bystander Intervention Scripts and Legacy Project Starter. The final C06 flowchart render shows the numbered markers, headings and arrows separated; the final C04 bedtime captions remain inside their cards.

**Batch 004 status:** the C01–C07 SVG set passes the strict inventory, XML-structure and Inkscape-render checks. The contact-sheet review has been completed and the confirmed visual defects above were corrected and rerendered. This does **not** mean every SVG received a separate full-size expert inspection. Browser rendering, responsive/mobile behaviour, print output, dedicated contrast and screen-reader checks, fallback-font behaviour, factual accuracy, religious/scholarly/source review and pedagogical approval remain separate quality gates.

**Workflow maintenance:** the Batch 004 workflow was returned to a narrow push trigger on changes to `scripts/qa/render_svg_batch_004.py`, in addition to manual dispatch, so routine SVG edits do not launch an unnecessary full-batch render.


## Batch 005 — D01–D08

**Scope and strict inventory**

| Course | Expected SVGs | Found |
|---|---:|---:|
| D01 — The Islamic Worldview and Modern Life | 24 | 24 |
| D02 — Islam, Science and the Pursuit of Knowledge | 32 | 32 |
| D03 — Islamic Philosophy, Logic and Critical Thinking | 28 | 28 |
| D04 — Questions of Faith, Doubts, Atheism, Secularism and Modern Ideologies | 32 | 32 |
| D05 — The Digital Muslim: Social Media, AI, Gaming and Online Ethics | 30 | 30 |
| D06 — Contemporary Ethical Questions: Technology, Environment and Human Life | 30 | 30 |
| D07 — Work, Wealth, Economics and Social Justice in Islam | 28 | 28 |
| D08 — Comparative Religion and Respectful Dialogue | 28 | 28 |
| **Total** | **232** | **232** |

The strict total and per-course inventory check passed. The Batch 005 renderer is `scripts/qa/render_svg_batch_005.py`; the workflow is `.github/workflows/svg-visual-qa-batch-005.yml`. The workflow uses Inkscape and Noto Arabic/Urdu fonts, emits 1200 px PNG renders, 58 four-up contact sheets, a JSON manifest and a Markdown report. Its push trigger is deliberately limited to changes to the renderer script, alongside manual dispatch.

**First-pass findings and source corrections**

The first pass discovered all 232 expected assets and rendered 229. Three malformed XML files were isolated and fixed:
- D02 Chapter 08 — Ibn al-Haytham Profile: inserted the missing closing `</g>` for the research-process group ([source fix](https://github.com/AshfaqAIML/Muslim-Character/commit/f37638428b8f3180b87e1eac25c03842613cbb13)).
- D06 Chapter 05 — Home Mosque Conservation Checklist: escaped the raw ampersand in the English heading ([source fix](https://github.com/AshfaqAIML/Muslim-Character/commit/ba557addc15c11f638934c42dbac95b86f580d90)).
- D07 Chapter 11 — Amanah Pledge Template: escaped both raw ampersands in English labels ([final source fix](https://github.com/AshfaqAIML/Muslim-Character/commit/da957f84a144d155e2a90140584bb06452e97ec5)).

Contact-sheet and full-size inspection revealed Urdu RTL alignment errors in D04–D08. In 64 SVG assets, RTL text using an `end` anchor was changed to the appropriate `start` anchor while preserving center-aligned and Latin-only text. Five D08 assets also had inherited RTL anchors on parent `<g>` elements; these were corrected as a follow-up. Representative grouped source commits:
- [RTL text-anchor corrections across D04–D08](https://github.com/AshfaqAIML/Muslim-Character/commit/0df7b8a308d117367675f16e8d8338bdcefa4a34)
- [Inherited D08 group-anchor corrections](https://github.com/AshfaqAIML/Muslim-Character/commit/e246c79d269838ef588ab73e5ef6267b82cef6cb)

Inkscape also failed to display card rectangles contained in group-level shadow filters in three D08 assets. The unsupported group filter references were removed while retaining the underlying shapes:
- D08 Chapter 12 — Dialogue Etiquette Card
- D08 Chapter 13 — Cooperation Map
- D08 Chapter 14 — Misrepresentation Response Cards

The misrepresentation-response layout needed one further refinement: card body text was right-aligned within each panel while the three card headings remained centered. [D08 filter corrections](https://github.com/AshfaqAIML/Muslim-Character/commit/8c06c55abe8bd604e680861f98fd66795d804985) · [D08 response-card text alignment](https://github.com/AshfaqAIML/Muslim-Character/commit/71ee76adb05d8f18496eba267562fd58b9827a82).

**Final post-review rendering — 24 December 2026**

The final GitHub Actions run [51648874788](https://github.com/AshfaqAIML/Muslim-Character/actions/runs/51648874788) completed successfully against source revision `9976b17754a0c001b1ba6ed30620401abd89977a`. Its manifest confirms:

- Files discovered: **232 / 232**
- Per-course inventory: **all eight counts match**
- Inkscape renders successful: **232**
- Render failures: **0**
- Invalid XML: **0**
- Missing viewBox / title / description: **0 / 0 / 0**
- Script elements / foreignObject elements: **0 / 0**
- Contact sheets generated: **58**

The final artifact is `svg-visual-qa-batch-005` (artifact ID `17793429526`), containing the 232 PNG renders, 58 contact sheets, manifest and report.

All 58 contact sheets were reviewed during the visual-review sequence. Final full-size checks after the source fixes included the D04 Pastoral Presence Guide and Moral Grounding Map; D07 Mutual Duties in Employment; and the corrected D08 Cooperation Map, Limits Charter, Dialogue Etiquette Card, Panel Preparation Sheet, Witness Checklist and Misrepresentation Response Cards. The final D08 response-card render confirms that its three columns remain separated and the Urdu text fits within each card.

**Batch 005 status:** D01–D08 passes the strict inventory, XML-structure and Inkscape-render checks. The reviewed contact sheets and targeted full-size inspections found and resolved the visual defects recorded above. This does **not** mean every SVG received a separate full-size expert inspection. Browser rendering, responsive/mobile behaviour, print output, dedicated contrast and screen-reader checks, fallback-font behaviour, factual accuracy, religious/scholarly/source review and pedagogical approval remain separate quality gates.
