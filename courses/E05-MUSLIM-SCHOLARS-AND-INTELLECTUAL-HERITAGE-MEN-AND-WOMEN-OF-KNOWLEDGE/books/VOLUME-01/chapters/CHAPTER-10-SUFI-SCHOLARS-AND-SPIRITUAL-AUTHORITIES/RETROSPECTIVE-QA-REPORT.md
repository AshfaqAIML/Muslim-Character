# Retrospective QA Report — Chapter 10

**باب:** صوفی علماء اور روحانی اتھارٹیز — Sufi Scholars and Spiritual Authorities  
**کورس:** E05 · جلد اول · باب 10  
**Audit date:** 25 December 2026  
**Branch inspected:** `main`  
**Status:** Static package and editorial checks completed; browser rendering, specialist review and publication gates remain open.

> This report records a retrospective working-manuscript audit. It does not grant scholarly, educational, safeguarding, editorial or publication approval.

## Package inventory

The live Chapter 10 directory contains **21 files**:

| File class | Count | Result |
|---|---:|---|
| Urdu-first standalone lessons | 12 | Present |
| Supporting Markdown documents (README, book plan, expanded edition, instructor guide, answer key, pending work, source register) | 7 | Present |
| Original SVG visuals | 2 | Present |
| **Total** | **21** | **Inventory reconciled** |

The expanded reading edition was counted from the live UTF-8 file, not inferred from its byte size:

- Unicode code points: **40,435**
- UTF-8 bytes: **71,084**
- Lesson sections in expanded edition: **12**
- Relative SVG links in expanded edition: **2**, both point to files in this chapter directory.

This resolves the earlier metadata discrepancy: 40,435 characters and 71,084 UTF-8 bytes are both correct measurements of the same file.

## Completed static checks

- [x] Twelve standalone lesson files are present and correspond to the twelve entries in the book plan.
- [x] All twelve standalone lessons now contain an explicit learning-purpose section. Lessons 02–11 received a concise `## مقصد` section; Lesson 12 retained its existing, more specific `## منصوبے کا مقصد` heading.
- [x] All twelve standalone lesson files contain a source-note section.
- [x] Lesson source identifiers referenced in the lessons exist within the S01–S30 source-register range.
- [x] The expanded edition contains twelve numbered lesson sections.
- [x] Both SVG links in the expanded edition match the actual SVG filenames.
- [x] Both SVG source files contain a root SVG element, `viewBox`, accessible `role="img"`, `title`, `desc`, matching `aria-labelledby` references, and a closing SVG element.
- [x] The two SVGs use native vector shapes and text; no `foreignObject` or embedded raster-image element was found in the inspected source.
- [x] The source register contains exactly 30 rows, each still marked `UNVERIFIED`.
- [x] The package README, book plan, instructor guide, answer key and pending-work checklist are present.

## Bibliographic spot-checks — limited scope

These checks confirm selected online bibliographic metadata and contextual facts only. They do **not** verify every manuscript claim, quotation, edition, translation or page reference.

1. **S03 — Jawid Mojaddedi, “Kašf al-Maḥjub of Hojviri.”** *Encyclopaedia Iranica* identifies the article, describes the work as a Persian Sufi manual, and places al-Qushayri's *Risala* in Nishapur in 437/1045. The entry is useful for contextual cross-checking; selected printed editions and all page-specific claims remain open.  
   Source: https://www.iranicaonline.org/articles/kasf_al_mahjub_hojviri/

2. **S26 — Muhammad Qasim Zaman, “Law and Sufism in Modern South Asia: A Changing Relationship.”** Cambridge Core confirms *Modern Asian Studies*, volume 58, issue 2 (March 2024), pages 328–356, DOI 10.1017/S0026749X23000483. This supports completing the bibliographic record; its use for specific claims still requires page-level review.  
   Source: https://www.cambridge.org/core/journals/modern-asian-studies/article/law-and-sufism-in-modern-south-asia-a-changing-relationship/F213B8F6226611F7E076709E311A5AEB

3. **S04, S05 and S18 — Margaret Malamud, “Sufi Organizations and Structures of Authority in Medieval Nishapur.”** These three register rows point to the same article or alternate publisher/catalogue records, not three independent works. Cambridge Core confirms *International Journal of Middle East Studies*, volume 26, issue 3 (August 1994), pages 427–442, DOI 10.1017/S0020743800060724. The register should treat these as one work when counting distinct scholarly sources.  
   Source: https://www.cambridge.org/core/journals/international-journal-of-middle-east-studies/article/abs/sufi-organizations-and-structures-of-authority-in-medieval-nishapur/D44E20C0D307A750A4AEC53B0478694A

### Source-register improvements still required

- S04/S05/S18 should be consolidated or cross-referenced as one work so the register does not overstate the number of distinct sources.
- S27 is an incomplete bibliographic lead and needs a precise title, author/editor, publication venue, date and page/edition details.
- S09 is a web-based guide and should remain supplementary/navigation material, not a substitute for a critical edition or specialist scholarship.
- All thirty entries remain `UNVERIFIED` until the selected editions, identifiers and relevant pages are reviewed. No source has been promoted to verified by this audit.

## SVG review status

Static source inspection confirms basic SVG structure and accessibility metadata. The visuals have **not** been rendered and inspected in a browser in this audit. The following remain open:

- Urdu shaping and right-to-left reading order in the actual browser rendering.
- Text wrapping, card-boundary fit and clipping at desktop and mobile widths.
- Font fallback, contrast, focus/reading order and print legibility.
- LMS/CMS rendering and relative-link checks in the deployed lesson view.

No visual approval is claimed.

## Editorial and academic issues remaining

- Complete page-level verification for the selected Arabic, Persian and translated editions.
- Verify the exact attribution, text and historical setting of works attributed to the named shaykhs.
- For narrations quoted or discussed through *Ihya ʿUlum al-Din*, record original collection, book/chapter, hadith number where available, matn, isnad and specialist grading.
- Obtain subject-specialist review of Sufi history, Hanafi/Shafi'i legal context, kalam/aqida terminology, textual attribution and South Asian reception.
- Obtain safeguarding review of spiritual authority, obedience, coercion, exploitation, complaints and referral pathways.
- Complete Urdu proofreading, transliteration consistency, educational pilot and teacher feedback.
- Produce learner and instructor DOCX/PDF editions, then perform independent page proofs.
- Verify platform integration and all relative assets.

## Decision

**Chapter 10 remains a working manuscript package.** The static inventory, metadata, lesson-purpose consistency and selected bibliographic spot-checks have been addressed. The source register, browser visual QA, specialist scholarly review, safeguarding, educational review, document production and publication gates remain open.

The course tracker must continue to show **10/19 working packages and 0/19 approved manuscripts** until a separate approval process is completed.
