# YE-05 — Chapter-to-Register Traceability Audit, Round 01

**Book:** *The Good Muslim: Manners and Beautiful Character*  
**Urdu working title:** اچھا مسلمان: اخلاق اور بہترین آداب  
**Pathway:** Young Explorers · Ages 7–10  
**Repository:** `AshfaqAIML/Muslim-Character`  
**Branch reviewed:** `main`  
**Date:** 26 December 2026  
**Status:** INTERNAL REFERENCE-TRACEABILITY CHECK COMPLETED — RELIGIOUS SOURCES REMAIN UNVERIFIED

## Audit scope

Read-back review of all 36 current files:

- 12 learner-facing chapter manuscripts;
- 12 separate teacher answer keys;
- 12 chapter-specific preliminary source registers.

The check compared the visible Qur'an and Hadith reference identifiers in each learner chapter and answer key with the corresponding source register, checked source-register locator strings against their stated identifiers, and reviewed intentional cross-chapter reuse.

This is a repository-internal traceability check. It is **not** a character-by-character Arabic collation, a translation check, Hadith authentication or grading, tafsir review, legal ruling, scholarly approval, or publication clearance. No religious source has been promoted to VERIFIED.

## Chapter reference map

| Chapter | Qur'anic references recorded | Hadith references recorded | Traceability result |
|---:|---|---|---|
| 01 | Al-Qalam 68:4; An-Nahl 16:90 | Bukhari 6035; Muslim 2553a | Matched to chapter register and teacher key |
| 02 | Al-Qalam 68:4; Al-Ahzab 33:21 | Bukhari 6038, 6039, 3560; Muslim 2593 | Matched to chapter register and teacher key |
| 03 | At-Tawbah 9:119; Al-Isra 17:34; Al-Mu'minun 23:8 | Bukhari 6094, 2682 | Matched to chapter register and teacher key |
| 04 | Al-Isra 17:23–24; Luqman 31:14–15 | Bukhari 5971 | Matched to chapter register and teacher key |
| 05 | Taha 20:114; Al-Mujadilah 58:11 | Muslim 2699a; Bukhari 73 | Matched to chapter register and teacher key |
| 06 | An-Nisa 4:86; Al-Isra 17:53; Al-Hujurat 49:11–12 | Bukhari 6018; Muslim 47a | Matched to chapter register and teacher key |
| 07 | An-Nisa 4:36; An-Nur 24:27–28 | Bukhari 6018 | Matched; the same Bukhari report is deliberately continued from Chapter 06 |
| 08 | Al-Anbiya 21:107; An-Nahl 16:90; Al-A'raf 7:31 | Bukhari 6013, 2989; Muslim 2244, 1552a | Matched to chapter register and teacher key |
| 09 | An-Nahl 16:90; Al-Hujurat 49:13 | Bukhari 2442 | Matched to chapter register and teacher key |
| 10 | Al-Baqarah 2:153; Ibrahim 14:7; Luqman 31:18 | Muslim 2999, 2588 | Matched to chapter register and teacher key |
| 11 | Al-Imran 3:134; Fussilat 41:34 | Bukhari 6114; Muslim 2609a | Matched after locator correction; Al-Imran 3:135 is context-only in the register, not a learner quotation |
| 12 | An-Nur 24:27 | Bukhari 6018; Muslim 47a | Matched after checklist normalisation; digital-safety examples remain identified as modern educational/safeguarding applications |

## Findings and corrections

| Finding | Severity | Description | Disposition |
|---|---|---|---|
| YE05-TR-01 | Medium — locator precision | Chapter 11's source register named Sahih Muslim 2609a but linked to the unsuffixed `muslim:2609` path. | **Corrected:** URL now points to `https://sunnah.com/muslim:2609a`. The current online record identifies 2609a as Book 45, Hadith 140; 2609b is a separately labelled adjacent entry. |
| YE05-TR-02 | Low — reference normalisation | Chapter 12's source-register collation checklist said “Muslim 47” although its source row, learner chapter and answer key consistently use Muslim 47a. | **Corrected:** checklist now says “Muslim 47a”. |

### Cross-chapter reuse controls

- Bukhari 6018 appears in Chapters 06, 07 and 12 for the relevant clauses on good speech, neighbours and guests. These are reuses of the same report, not three separate incidents.
- Muslim 47a is used as a parallel collection reference alongside Bukhari 6018 in Chapters 06 and 12. Do not count the parallel citation as a second incident.
- Bukhari 6114 and Muslim 2609a are presented in Chapter 11 as parallel references for the same well-known statement about controlling anger, not as two separate events.
- Al-Qalam 68:4 is reused in Chapters 01 and 02; An-Nahl 16:90 is reused in Chapters 01, 08 and 09. These are deliberate reuses of the same Qur'anic passages.
- Chapter 11's Al-Imran 3:135 entry is explicitly contextual: the register says no Arabic quotation from that verse is used in the learner text. Keep it labelled context-only unless the manuscript is deliberately revised.

## What this audit establishes

- All 12 learner manuscripts, all 12 teacher keys and all 12 preliminary source registers were read back from `main`.
- Each chapter's listed primary-source identifiers is represented in its corresponding register; no additional missing chapter-to-register identifier was found in this pass.
- Two source-register locator/normalisation defects were identified and corrected.
- Cross-chapter reuse is documented so parallel references are not counted as independent reports.

## What remains unverified

1. Select exact printed editions of the Arabic Mushaf, Kanz-ul-Iman and the Hadith collections, recording title, editor/translator, publisher, edition, volume and page.
2. Compare every Qur'anic Arabic excerpt, verse boundary, orthography and selected Urdu translation against those exact printed editions.
3. Compare complete Hadith texts, numbering, book/chapter placement, narrators, routes/variants and contextual scope against selected printed editions.
4. Obtain qualified Sunni Hanafi / Ahl-e-Sunnat scholarly review, including tafsir and Hadith competence appropriate to each item.
5. Complete Urdu line-editing, learner/teacher-key alignment, age suitability, assessment review, formal safeguarding review and accessibility/rendering checks.
6. Test SVG rendering in GitHub and the future website importer, including RTL, mobile, print and relative asset-path resolution.

**Important:** “Matched to register” means only that a reference identifier is represented consistently in the chapter's working files. It does not mean that the quotation, translation, interpretation or religious ruling has been verified. All primary-source entries remain **UNVERIFIED** and the edition lock remains **EDITION-PENDING**.
