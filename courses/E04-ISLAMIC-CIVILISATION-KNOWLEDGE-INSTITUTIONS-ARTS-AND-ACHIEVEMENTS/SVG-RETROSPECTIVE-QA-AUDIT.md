# E04 — Retrospective SVG layout and accessibility audit

**Audit date:** 24 December 2026  
**Repository:** `AshfaqAIML/Muslim-Character` · **Branch:** `main`  
**Scope:** 36 SVG assets across E04 Chapters 01–18  
**Method:** repository-tree inventory and source-level SVG inspection. This is not a browser-rendered visual sign-off.

## Findings

| Check | Baseline result |
|---|---:|
| SVG assets inventoried | 36 / 36 |
| Chapter coverage | 18 / 18 (two diagrams per chapter) |
| SVG roots with `viewBox` | 36 / 36 |
| Roots with `role="img"` and `aria-labelledby` | 36 / 36 |
| Files with `<title>` and `<desc>` | 36 / 36 |
| Extracted `<text>` nodes | 869 |
| Files with at least one 60+ character text node | 36 / 36 |
| Text nodes at 80+ characters | 40 |
| Text nodes at 100+ characters | 10 |
| Baseline files with explicit `<tspan>` wrapping | 0 / 36 |
| Files containing Arabic-script text | 36 / 36 |
| Browser/mobile/RTL screenshot approvals | 0 / 36 |

The SVGs are structurally labelled and contain accessible title and description metadata. The recurring layout risk is long text without explicit line wrapping: SVG `<text>` does not automatically wrap. Character counts flag review candidates, but are not pixel-width measurements; a long centred footer is not automatically defective.

## Asset inventory

“Longest text” is the character count of the longest extracted `<text>` node in the baseline file, including spaces and punctuation. It is an inspection aid, not a measured rendered width.

| Chapter | SVG asset | Text nodes | Longest text |
|---|---|---:|---:|
| 01 — Understanding Civilisation | `VISUAL-UNITING-FEATURES-AND-REGIONAL-NETWORKS.svg` | 23 | 128 |
| 01 — Understanding Civilisation | `VISUAL-WHOLE-CIVILISATION-FRAMEWORK.svg` | 23 | 94 |
| 02 — Foundations | `VISUAL-FOUNDATIONS-STACK-DIAGRAM.svg` | 12 | 68 |
| 02 — Foundations | `VISUAL-SYNTHESIS-METHOD-CARD.svg` | 18 | 88 |
| 03 — Translation Movement | `VISUAL-TRANSLATION-MOVEMENT-MAP.svg` | 15 | 130 |
| 03 — Translation Movement | `VISUAL-TRANSLATION-STRATEGY-CARD.svg` | 20 | 102 |
| 04 — Libraries and Centres of Learning | `VISUAL-LEARNING-CITY-CLUSTER.svg` | 17 | 74 |
| 04 — Libraries and Centres of Learning | `VISUAL-LIBRARIES-CATALOGUE.svg` | 16 | 95 |
| 05 — Mathematics and Algebra | `VISUAL-INHERITANCE-PROBLEM-WORKSHEET.svg` | 14 | 83 |
| 05 — Mathematics and Algebra | `VISUAL-MATHEMATICS-TIMELINE.svg` | 24 | 98 |
| 06 — Astronomy and Observatories | `VISUAL-ASTROLABE-ANATOMY.svg` | 10 | 70 |
| 06 — Astronomy and Observatories | `VISUAL-OBSERVATORY-NETWORK-MAP.svg` | 11 | 86 |
| 07 — Medicine and Hospitals | `VISUAL-BIMARISTAN-MODEL.svg` | 21 | 91 |
| 07 — Medicine and Hospitals | `VISUAL-CANON-FIVE-BOOKS.svg` | 14 | 101 |
| 08 — Optics and Physics | `VISUAL-AL-JAZARI-MACHINE-GALLERY.svg` | 15 | 95 |
| 08 — Optics and Physics | `VISUAL-OPTICS-TRANSMISSION-MAP.svg` | 27 | 104 |
| 09 — Chemistry and Material Sciences | `VISUAL-CHEMISTRY-TIMELINE.svg` | 36 | 89 |
| 09 — Chemistry and Material Sciences | `VISUAL-MATERIAL-TECHNOLOGIES-MAP.svg` | 30 | 121 |
| 10 — Geography, Cartography and Exploration | `VISUAL-MAPS-GALLERY.svg` | 93 | 88 |
| 10 — Geography, Cartography and Exploration | `VISUAL-NAVIGATION-TOOLKIT.svg` | 15 | 72 |
| 11 — Agriculture and Engineering | `VISUAL-AGRICULTURAL-EXCHANGE-MAP.svg` | 25 | 82 |
| 11 — Agriculture and Engineering | `VISUAL-ENGINEERING-SYSTEMS.svg` | 21 | 84 |
| 12 — Architecture and Urban Development | `VISUAL-ARCHITECTURE-STYLES-MAP.svg` | 24 | 113 |
| 12 — Architecture and Urban Development | `VISUAL-MONUMENT-ANALYSIS-GUIDE.svg` | 36 | 99 |
| 13 — Calligraphy and Islamic Art | `VISUAL-ARTS-GALLERY-ANALYSIS-GRID.svg` | 12 | 80 |
| 13 — Calligraphy and Islamic Art | `VISUAL-SCRIPTS-TIMELINE.svg` | 31 | 99 |
| 14 — Literature, Poetry and Philosophy | `VISUAL-LITERARY-AND-LANGUAGE-MAP.svg` | 20 | 65 |
| 14 — Literature, Poetry and Philosophy | `VISUAL-POEM-STUDY-WORKSHEET.svg` | 34 | 106 |
| 15 — Commerce and International Trade | `VISUAL-COMMERCIAL-INSTRUMENTS-AND-BAZAAR.svg` | 32 | 80 |
| 15 — Commerce and International Trade | `VISUAL-TRADE-ROUTES-NETWORK-MAP.svg` | 22 | 80 |
| 16 — Educational Institutions and Scholarship | `VISUAL-EDUCATION-LADDER-AND-LEARNING-SPACES.svg` | 26 | 107 |
| 16 — Educational Institutions and Scholarship | `VISUAL-SCHOLAR-CAREER-AND-SOCIETY-FEEDBACK.svg` | 36 | 96 |
| 17 — Knowledge Exchange | `VISUAL-EXCHANGE-LEDGER-TEMPLATE.svg` | 25 | 79 |
| 17 — Knowledge Exchange | `VISUAL-KNOWLEDGE-EXCHANGE-CONTACT-ZONES.svg` | 24 | 83 |
| 18 — Legacy of Islamic Civilisation | `VISUAL-LIVING-INHERITANCES-MAP.svg` | 22 | 89 |
| 18 — Legacy of Islamic Civilisation | `VISUAL-RENEWAL-PLEDGE-FRAMEWORK.svg` | 25 | 89 |

## Batch 01 — Chapter 03 wrapping retrofit

Two long single-line notes inside fixed-width footer panels were split into shorter, manually positioned SVG text lines. The Urdu wording was preserved.

1. `books/VOLUME-01/chapters/CHAPTER-03-THE-TRANSLATION-MOVEMENT/VISUAL-TRANSLATION-MOVEMENT-MAP.svg` — the lower note panel was enlarged slightly and its 130-character note split into two lines.
2. `books/VOLUME-01/chapters/CHAPTER-03-THE-TRANSLATION-MOVEMENT/VISUAL-TRANSLATION-STRATEGY-CARD.svg` — the 102-character success criterion split into two lines.

These are source-level wrapping fixes, not visual approvals. They still require rendered inspection.

## Candidates for the next retrofit batches

Check these against their actual panel geometry first:

- Chapter 09 — Material Technologies Map (121 characters).
- Chapter 12 — Architecture Styles Map (113 characters).
- Chapter 16 — Education Ladder and Learning Spaces (107 characters).
- Chapter 14 — Poem Study Worksheet (106 characters).
- Chapter 08 — Optics Transmission Map (104 characters).
- Chapter 07 — Canon Five Books (101 characters).

Prioritisation is based on text length and layout context, not a claim that every item in this list has already been observed overflowing.

## Batch 02 — Chapter 01 layout retrofit

Two Chapter 01 SVGs were revised after a native-canvas static render check:

1. `books/VOLUME-01/chapters/CHAPTER-01-UNDERSTANDING-CIVILISATION/VISUAL-UNITING-FEATURES-AND-REGIONAL-NETWORKS.svg`
   - The lower-right card label “Ethics · conduct · learning · letters” exceeded the card's available width. It is now intentionally split over two lines, with the following descriptor moved down to preserve spacing.
   - The long conceptual-routes footer is split into two centred lines.
   - The text CSS now names Inter and Noto Arabic/Urdu fallback families before generic sans-serif.
2. `books/VOLUME-01/chapters/CHAPTER-01-UNDERSTANDING-CIVILISATION/VISUAL-WHOLE-CIVILISATION-FRAMEWORK.svg`
   - The text CSS now names Inter and Noto Arabic/Urdu fallback families before generic sans-serif.

The source edits are committed, but they do not constitute typography sign-off. The available local rasteriser did not provide reliable Urdu shaping across every glyph, so RTL font approval remains pending. At a 390 px viewport the complete poster-style layouts scale down substantially; mobile readability must be assessed in the actual platform and may require a zoomable or horizontally scrollable presentation rather than further shrinking the SVG.

## Remaining visual approval gates

- Render all 36 committed SVGs in an SVG-capable browser.
- Inspect desktop and narrow layouts at 1280 px, 768 px, 390 px and 320 px.
- Check Urdu/Arabic glyph shaping, mixed RTL/LTR punctuation, alignment, line spacing and font fallbacks.
- Check every label against its card/footer boundary; inspect connectors and clipping.
- Verify the diagrams remain legible in their expanded chapter Markdown and PDF exports.
- Capture visual evidence and mark assets individually only after rendered inspection.

**Current QA status:** source inventory complete (36/36); source-level wrapping retrofit 4/36; rendered visual approval 0/36. The course-wide SVG set is not marked publication-ready.
