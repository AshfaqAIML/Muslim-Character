# YE-03 — Whole-Book Structural and Editorial Audit

**Book:** *My Beloved Prophet Muhammad ﷺ — میرے محبوب نبی حضرت محمد ﷺ*  
**Pathway:** Young Explorers · Ages 7–10  
**Version:** 1.0 · **Status:** INITIAL STRUCTURAL AUDIT — NOT A FINAL PROOFREAD

## Scope

This pass checked the twelve canonical Urdu chapter manuscripts for the presence and consistency of core teaching components, chapter-section patterns, source-note sections, visual coverage and exact long-paragraph duplication. It was a structural/editorial pass on the Markdown source files; it was **not** a line-by-line Urdu proofread, a scholarly authentication exercise, or a printed-edition collation.

## Summary findings

| Check | Finding | Status |
|---|---|---|
| Chapter manuscript set | All 12 canonical manuscript files are present | COMPLETE |
| Separate answer keys | The chapter index links a separate answer key for each of the 12 chapters | PRESENT |
| Learning objectives | Present in all 12 chapter manuscripts | PASS |
| Comprehension questions | Present in all 12 manuscripts | PASS |
| True/false questions | Present in all 12 manuscripts | PASS |
| Practical activity | Present in all 12 manuscripts | PASS |
| Chapter summary | Present in all 12 manuscripts | PASS |
| Source note and caution section | Present in all 12 manuscripts | PASS |
| Online locator list | Present in all 12 manuscripts; 77 direct links consolidated in the master source register | PASS — LOCATORS ONLY |
| Vocabulary heading | Chapters 1–2 changed from “نئے الفاظ” to the standard “اہم الفاظ” to match Chapters 3–12 | CORRECTED |
| Visual references | All twelve chapters contain chapter-specific visual sections and original repository-hosted SVG teaching diagrams; latest reader seed has 21 validated image blocks | COMPLETE — CI VERIFIED |
| Exact long paragraph duplication | No identical paragraph longer than 180 characters was found across the chapter bodies in this exact-text scan | NO EXACT DUPLICATES FOUND |

## Chapter-by-chapter structural checklist

| Chapter | Objectives | Vocabulary | Questions | True/false | Activity | Summary | Source notes | Visual section |
|---:|---|---|---|---|---|---|---|---|
| 01 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 02 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 03 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 04 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 05 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 06 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 07 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 08 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 09 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 10 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 11 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |
| 12 | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Added |

## Corrections already made during the source review

1. Chapter 2's Monday-birth locator was corrected from the less-direct Sahih Muslim 1162b reference to Sahih Muslim 1162e (Book 13, Hadith 256; earlier USC-MSA numbering Book 6, Hadith 2606). The exact selected print edition still needs collation.
2. Chapter 11's generosity/Ramadan Qur'an-review narration is cited as Sahih al-Bukhari 3554. An unrelated reference to Sahih al-Bukhari 6 was removed from the chapter and answer key; the master register records the correction.
3. Chapters 1–2 now have direct online locator lists; the master source register has 77 links across the twelve chapters.
4. The Chapter 10 treaty section deliberately does not reproduce a disputed verbatim “Constitution of Madinah” as settled text.
5. The Chapter 12 text does not attribute the popular phrase “اذهبوا فأنتم الطلقاء” to Sahih al-Bukhari 4287–4288.

## Visual coverage and asset policy

Original repository-hosted SVG teaching diagrams and chapter-specific visual sections now cover all twelve chapters. The seven new diagrams for Chapters 1–7 use maps, timelines and symbolic concept cards rather than depicting any Prophet or angel. The asset register lists all twelve original diagrams and credits the external Wikimedia Commons photographs/maps.

The latest generated reader seed contains 21 validated image blocks across all twelve chapters. Automated run [#50032958345](https://github.com/AshfaqAIML/Muslim-Character/actions/runs/50032958345) passed extraction, lint, build, type-check, database seed, chapter route/image rendering and all 151 internal-link checks. The CI database was temporary; production deployment remains separate. Never depict the Prophet ﷺ or another Prophet. Keep source, author and licence information for every external image.

The image renderer feature itself has a supporting system diagram at website/public/images/ye03-reader-image-pipeline.svg, and its implementation is documented in website/README.md.

## Urdu line-edit progress

An initial Urdu language-edit pass has now been completed for **all twelve chapters**. The complete change log is [YE-03 Urdu Line-Edit Log](./YE-03-URDU-LINE-EDIT-LOG_v1.0.md). It records wording, clarity, terminology, chronology and answer-key alignment changes. The separate answer key for each chapter was checked; targeted alignment edits were made for Chapters 2, 3, 4, 9 and 11, while the other keys were checked without requiring wording changes in this pass.

This is an **initial language-edit pass**, not a final line-by-line proofread or a full semantic consistency review. A second whole-book read is still needed for repeated wording, transitions between adjacent chapters, terminology, punctuation, age suitability, assessment coverage and safeguarding. Qur'anic Arabic, Hadith wording, Urdu translations and historical assertions still require the selected printed editions and qualified review.

## Remaining editorial and scholarly gates

- [ ] Select exact printed editions of the Qur'an/Mushaf, Kanz-ul-Iman, Sahih al-Bukhari, Sahih Muslim, Jami' al-Tirmidhi and the Seerah works.
- [ ] Record title-page metadata, publisher/editor, year/impression, volume and pagination for each selected edition.
- [ ] Use the claim-level collation tracker to check each Qur'anic Arabic passage, translation, Hadith excerpt and historical report against the chosen physical edition.
- [ ] Check each Hadith in full context; preserve collection/book/chapter and numbering variations; have its relevance and grading assessed by a qualified reviewer.
- [ ] For early Seerah reports, record source variants and transmission history; do not turn a historical report into a Sahih Hadith merely because it appears in a Seerah work.
- [ ] Complete a sentence-by-sentence Urdu proofread for all twelve chapters and answer keys for grammar, punctuation, spelling, readability and age-level vocabulary; the initial pass on Chapters 1–6 is not a full-book proofread.
- [ ] Review chronology and avoid duplication or unnecessary overlap between adjacent chapters.
- [ ] Complete pedagogical, safeguarding and answer-key review.
- [x] Add original, non-depictive teaching diagrams to Chapters 1–7; run the image-aware reader sync and verify all twelve chapter pages again.
- [ ] Confirm production hosting/database deployment separately; CI used a temporary PostgreSQL database.

## Audit conclusion

The twelve-chapter first-draft set has a consistent teaching structure and a working reader/image pipeline. The exact-text scan did not detect long verbatim paragraph duplication between chapter bodies. These findings do not establish that every paragraph is factually complete, grammatically polished, age-appropriate, theologically reviewed or historically authenticated. The book remains **IN PROGRESS — FIRST EDITORIAL DRAFTS** until printed-source collation, qualified review, full Urdu proofread, pedagogy/safeguarding checks and publication gates are complete.
