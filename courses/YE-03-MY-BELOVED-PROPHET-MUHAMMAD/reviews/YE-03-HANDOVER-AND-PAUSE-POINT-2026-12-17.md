# YE-03 — Handover and Pause Point

**Book:** *My Beloved Prophet Muhammad ﷺ — میرے محبوب نبی حضرت محمد ﷺ*  
**Course/pathway:** YE-03 · Young Explorers · Ages 7–10  
**Placement:** Year One · Term Three  
**Parent-course crosswalk:** A07 in the Master Curriculum Catalogue; A05 appears in the separate Books Catalogue. This discrepancy remains unresolved.  
**Status:** **PAUSED — FIRST-DRAFT SET PRESERVED; REVIEW WORK OPEN**  
**Pause date:** 17 December 2026  
**Repository:** `AshfaqAIML/Muslim-Character` · branch `main`

## Purpose of this handover

This document preserves the exact work state at the point production moved to YE-04. YE-03 is paused, not abandoned and not approved for publication. No completed manuscript, answer key, source audit, illustration or reader-seed work should be recreated when YE-03 resumes. Continue from this handover and the linked canonical files.

## Verified content state

| Deliverable | Preserved state |
|---|---|
| Chapter manuscripts | 12 / 12 first editorial drafts committed |
| Separate answer keys | 12 / 12 committed |
| Initial Urdu language-edit pass | 12 / 12 completed and recorded in the line-edit log |
| Cross-chapter consistency review | Second-pass review recorded; title/term, chronology and answer-key alignment notes retained |
| Detailed sentence-level proofread | 4 / 12 chapters complete; Chapters 5–12 remain |
| Master source register | 78 direct online locators consolidated across all chapters |
| Online Hadith locator audit | 33 distinct Hadith locators checked for online content/claim fit |
| Qur'anic locator audit | 24 unique verse groups checked for online location/claim fit |
| Early Seerah/historical-report locator audit | Source locations reviewed for Chapters 1, 2, 4, 7, 8 and 9; three source-link corrections recorded |
| Illustrations | Original, non-depictive SVG visuals embedded in all 12 chapters; no Prophet or angel is depicted |
| Digital reader seed | 12 chapters as DRAFT, zero PLANNED; 21 image blocks |
| Reader CI | Passed run #50068492513; 1,321 database content blocks match the generated seed, 21 image blocks include secure URLs/alt text/captions, Chapters 8 and 12 render images, and all 151 internal links resolve |
| Production deployment | Not confirmed; CI used temporary PostgreSQL |

## Latest reader verification

- Successful workflow: [GitHub Actions #50068492513](https://github.com/AshfaqAIML/Muslim-Character/actions/runs/50068492513)
- Generated seed commit: `5e24269` (the workflow rebased and committed the generated reader seed)
- Workflow head commit: `eb9cd0829bbf93fa6ba43e9ddfd0c0657d96b53f`
- Latest verification log: database content blocks matched 1,321 / 1,321; expected 21 image blocks present; image URLs, alt text and captions validated; Chapter 8 and Chapter 12 public reader routes returned 200; all 151 internal links resolved; verification phase passed.
- The latest run is a CI/database-seed verification only. It does not establish production hosting/database deployment.

## Key decisions and corrections already preserved

1. Chapter 2's direct Monday-birth locator is Sahih Muslim 1162e. It establishes Monday, not a specific lunar birth date.
2. Chapter 11's generosity/Ramadan Qur'an-review narration is cited as Sahih al-Bukhari 3554. The unrelated Bukhari 6 reference was removed from the chapter and answer key.
3. Chapter 12 distinguishes Muslim 1218a's Arafat sermon within Jabir's long Hajj narration from Bukhari 1739's separate Yawm al-Nahr address.
4. Chapter 7 now distinguishes the first Abyssinia migration (Ibn Hisham, Ṭāhā ʿAbd al-Raʾūf edition locator) from the later Quraysh embassy to the Negus (separate al-Saqqa and Ibn Ishaq/Yunus locators).
5. Chapter 8's first Aqabah locator and Chapter 9's direct Ibn Hisham Hijrah locator have been corrected.
6. Chapter 10 does not present a disputed verbatim “Constitution of Madinah” text.
7. Child-friendly Urdu meanings are not labelled as Kanz-ul-Iman quotations unless the exact translation is verified.

## Outstanding work — do not mark complete

| Work ID | Remaining task | State at pause |
|---|---|---|
| YE03-01 | Resolve A05/A07 parent-course crosswalk | REVIEW REQUIRED |
| YE03-03 | Assess every Seerah/historical report and its variants; qualified Hadith/Seerah review | IN PROGRESS — online locators only |
| YE03-04 | Select actual printed copies of the Mushaf, Kanz-ul-Iman, Bukhari, Muslim, Tirmidhi and Seerah works; record title/copyright/sample pages | CANDIDATE SHORTLIST ONLY — no edition selected |
| YE03-05 | Collate Arabic Qur'anic text and Urdu translation against selected physical copies | BLOCKED until editions/copies are identified |
| YE03-06 | Obtain qualified Seerah/Hadith review | NOT YET PROVIDED |
| YE03-07 | Complete detailed Urdu proofread of Chapters 5–12 and their answer keys; then learning-outcome/assessment, age-suitability and safeguarding review | DETAILED PROOFREAD 4/12; other review gates open |
| YE03-08 | Final editorial art review | All 12 chapters illustrated and CI-verified; final art review open |
| YE03-09 | Assemble glossary, chronology/timeline, cumulative assessment, final manuscript and publication package | NOT STARTED |
| Reader deployment | Confirm production hosting/database seed after CI | NOT CONFIRMED |

## Canonical files to use when resuming

### Course and chapters
- [YE-03 course README](../README.md)
- [Book specification and proposed table of contents](../BOOK_SPECIFICATION_AND_PROPOSED_TOC_v1.0.md)
- [Completion status](../YE-03-COMPLETION-STATUS_v1.0.md)
- [Chapter index](../chapters/README.md)
- [All twelve chapter manuscripts](../chapters/)
- [Twelve separate answer keys](../chapters/answer-keys/)

### Editorial and source work
- [Urdu line-edit log](./YE-03-URDU-LINE-EDIT-LOG_v1.0.md)
- [Cross-chapter consistency review](./YE-03-CROSS-CHAPTER-CONSISTENCY-REVIEW_v1.0.md)
- [Whole-book structural/editorial audit](./YE-03-WHOLE-BOOK-EDITORIAL-AUDIT_v1.0.md)
- [Master Seerah and Hadith source register](./YE-03-MASTER-SOURCE-REGISTER_v1.0.md)
- [Online Hadith locator audit](./YE-03-ONLINE-HADITH-LOCATOR-AUDIT_v1.0.md)
- [Qur'anic locator and claim-fit audit](./YE-03-QURAN-LOCATOR-AUDIT_v1.0.md)
- [Historical-report locator audit](./YE-03-HISTORICAL-REPORT-LOCATOR-AUDIT_v1.0.md)
- [Printed-edition selection proposal](./YE-03-PRINTED-EDITION-SELECTION-PROPOSAL_v1.0.md)
- [Claim-level collation tracker](./YE-03-CLAIM-LEVEL-COLLATION-TRACKER_v1.0.md)
- [Visual assets and credits](../assets/README.md)
- [Source collation workflow diagram](../assets/YE-03-SOURCE-COLLATION-WORKFLOW.svg)

## Resume sequence

When YE-03 is reopened, continue in this order:

1. Continue the detailed Urdu proofread from Chapter 5; do not repeat Chapters 1–4 unless a later source correction affects them.
2. Update the line-edit log and re-check each separate answer key after its chapter is edited.
3. Identify actual printed source copies from the candidate proposal; only then change the edition-control table from NOT SELECTED.
4. Perform verse-by-verse, Hadith-by-Hadith and report-by-report printed collation.
5. Obtain qualified scholarly review and child-level assessment/safeguarding review.
6. Verify production deployment separately from the successful CI test database.
7. Assemble the cumulative assessment and final publication package only after the preceding gates.

**Pause decision:** YE-03 remains preserved as a complete twelve-chapter first-draft set with its source, visual and reader work recorded. Production attention has moved to the next Young Explorers title, YE-04. No YE-03 work is deleted or reset.
