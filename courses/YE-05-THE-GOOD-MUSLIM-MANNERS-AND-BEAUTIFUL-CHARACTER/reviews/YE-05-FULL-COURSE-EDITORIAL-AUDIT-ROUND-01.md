# YE-05 — Full-Course Editorial Audit, Round 01

**Book:** *The Good Muslim: Manners and Beautiful Character*  
**Urdu working title:** اچھا مسلمان: اخلاق اور بہترین آداب  
**Pathway:** Young Explorers · Ages 7–10  
**Repository:** `AshfaqAIML/Muslim-Character`  
**Branch reviewed:** `main`  
**Audit date:** 26 December 2026  
**Audit type:** First-pass structural, curricular and editorial consistency audit  
**Overall result:** FIRST-DRAFT SET STRUCTURALLY COMPLETE; SUBSTANTIVE REVIEW GATES REMAIN OPEN

## Executive finding

All twelve planned learner manuscripts, all twelve separate teacher answer keys and all twelve corresponding SVG assets are present on `main`. Each learner manuscript contains one descriptive Markdown image embed that points to its matching SVG through a relative path. The chapter index, course README and visual-asset register list the full twelve-chapter sequence.

The audit identified and addressed the missing separate source-register files for Chapters 1–5. Those five registers have now been created from the references already listed in their learner manuscripts. Chapters 6–12 already had separate preliminary registers. **All twelve registers remain UNVERIFIED**: creating a register is a traceability step, not source authentication.

Two small wording/typography corrections were applied:
- Chapter 2: “چند مستند مثالیں” was changed to “چند منتخب مثالیں”, because the cited reports have not yet completed printed-source collation or scholarly review.
- Chapter 9: the glossary definition of حق was corrected from “جس کا دوسروں کو خیال ملنا چاہیے” to “جس کا خیال رکھا جانا چاہیے”.
- Chapter 4 teacher key: “گھر یلو اختلاف” was corrected to “گھریلو اختلاف”.

The manuscript set is **not publication-ready**. This audit does not certify religious sources, Urdu proofreading, age suitability, safeguarding compliance, browser rendering or website import behaviour. A separate online Source Locator Check Round 01 has since screened the 24 Qur'anic locators (covering 27 verse numbers) and 22 Hadith collection references. This is locator screening only; all remain UNVERIFIED pending printed collation and scholarly review.

## Coverage and status

| Area | Audit result | Notes |
|---|---|---|
| Learner manuscripts | 12 / 12 present | Chapters 1–12 retrieved from GitHub read-back |
| Separate teacher answer keys | 12 / 12 present | One key per chapter |
| Original SVG assets | 12 / 12 present | Matching assets retrieved from GitHub |
| Learner Markdown SVG embeds | 12 / 12 present | Descriptive alt text and chapter-relative asset paths |
| Separate source registers | 12 / 12 present | Chapters 1–5 created during this audit; Chapters 6–12 already existed |
| Source verification | 0 / 12 verified | Every register explicitly remains UNVERIFIED |
| Qualified scholarly review | Pending | No approval is claimed |
| Urdu line-edit / proofreading | Pending | This was not a complete sentence-by-sentence proofreading pass |
| Child-suitability review | Pending | Requires educator review with the 7–10 age range |
| Safeguarding review | Pending | Content was checked for basic child-safety framing; formal institutional review remains open |
| SVG browser / RTL / mobile / print QA | Pending | Source-level checks only; no rendered visual review in this audit |
| Vercel importer test | Pending | Relative-path resolution must be tested in the actual site importer |

## Audit checks performed

### Curriculum and sequence

The twelve chapters form a broadly coherent progression:
1. Introductory Akhlaq and Adab.
2. The Prophet ﷺ as the model of excellent character.
3. Truthfulness, promises and trust.
4. Respect in family life.
5. Teachers, knowledge and school conduct.
6. Greetings, speech and guarding the tongue.
7. Friends, neighbours, guests and visits.
8. Mercy and care for creation.
9. Justice, fairness and rights.
10. Patience, gratitude and humility.
11. Anger, forgiveness and repair.
12. Daily manners, online ethics and a personal action plan.

The chapter scopes contain useful boundary notes and cross-references. The sequence moves from character concepts to interpersonal conduct, then to practical daily and digital application.

### Child safety and inclusion

The manuscripts and teacher keys repeatedly state that respect does not require obeying unsafe instructions, tolerating abuse, hiding harm or surrendering bodily boundaries. Children are directed to a trusted and safe adult when threatened or harmed. Activities generally use fictional scenarios and do not require public disclosure of private family events.

The content also avoids grading a child's sincerity or piety. These are positive editorial controls, but they do not replace a formal safeguarding review by the relevant school or child-protection professionals.

### Answer-key structure

All twelve chapters have separate teacher-facing answer keys. The keys include model answers or expected responses, activity guidance and safeguarding/teaching notes. However, the older keys (especially Chapters 1–5) use a shorter structure than the more detailed Chapter 7–12 keys. Chapter 6 has its own intermediate format. A common answer-key template should be applied in the next editorial pass.

### SVG and Markdown integration

For all twelve chapters:
- The referenced SVG file exists in the matching course assets folder.
- The learner Markdown uses a descriptive alt-text image embed and a relative path of the form `../assets/<chapter-asset>.svg`.
- Each SVG source contains a root SVG element, closing tag, `viewBox`, accessible `role="img"`, a non-empty `<title>` and `<desc>`.
- The simple source scan did not detect an SVG `<script>` element.

These were source/read-back checks only. They do not prove XML validity in every browser, correct Urdu shaping or RTL alignment, legible mobile/print output, or correct Vercel asset resolution. Those tests remain open.

## Findings and actions

| ID | Priority | Finding | Action / disposition |
|---|---|---|---|
| YE05-AUD-01 | High — traceability | Chapters 1–5 had no separate source-register files, unlike Chapters 6–12. | **Addressed structurally:** created preliminary registers for Chapters 1–5 and added links to the course README and chapter index. Their entries remain UNVERIFIED. |
| YE05-AUD-02 | High — source integrity | Every chapter's religious citations still require exact printed-edition collation and qualified scholarly review. | **Open:** select and record the exact Mushaf, Kanz-ul-Iman and Hadith editions; then verify every Arabic quotation, reference, context and child-facing explanation. |
| YE05-AUD-03 | Medium — reference consistency | The parallel Muslim locator for the “speak good or remain silent” narration was written as `Sahih Muslim 47` in Chapter 12, while Sunnah.com identifies it as `Sahih Muslim 47a`. | **Online-format issue addressed:** Sunnah.com’s `/muslim:47` page identifies the entry as 47a; Chapter 12 learner text, teacher key and register now use 47a. Printed-edition numbering remains open. See the Source Locator Check Round 01 report. |
| YE05-AUD-04 | Medium — source-to-claim mapping | Chapter 8 listed Sahih al-Bukhari 6013 in further reading without a clear corresponding body paragraph. | **Addressed in draft:** added a labelled mercy subsection in the learner text with a short Arabic clause and child-friendly explanatory meaning; the teacher key already included the report. Printed wording and scholarly review remain open. |
| YE05-AUD-05 | Medium — wording | Chapter 2 used “مستند مثالیں” while the source status remained unverified. | **Addressed:** changed to “منتخب مثالیں”; keep “verified/authentic” wording out until the source review is complete. |
| YE05-AUD-06 | Low — Urdu edit | Chapter 9 glossary used the awkward phrase “جس کا دوسروں کو خیال ملنا چاہیے”. | **Addressed:** corrected to “جس کا خیال رکھا جانا چاہیے”. |
| YE05-AUD-07 | Low — typography | Chapter 4 teacher key split “گھریلو” into “گھر یلو”. | **Addressed:** corrected the word. |
| YE05-AUD-08 | Medium — editorial consistency | Chapter metadata and teacher-key layouts vary between Chapters 1–5 and Chapters 6–12. | **Open:** standardise title metadata, version/date/status fields, section order, review notes and answer-key headings across all twelve chapters. |
| YE05-AUD-09 | High — render and integration QA | GitHub/browser rendering, Urdu/RTL accessibility, mobile/print layout and Vercel importer path resolution were not exercised. | **Open:** conduct browser-based checks on representative pages and then all twelve chapters; confirm imported assets resolve from the website's deployed content location. |

## Related source-screening report

- [YE-05 Source Locator Check — Round 01](./YE-05-SOURCE-LOCATOR-CHECK-ROUND-01.md) — records 24 Qur'anic online locators and 22 Hadith collection references screened, corrections made, and the outstanding printed-edition and scholarly-review gates. No source is marked VERIFIED.

## Required next-stage work

### Source verification

- Choose exact printed editions and record bibliographic details.
- Compare each Qur'anic quotation against the selected Mushaf, including verse boundaries and orthography.
- Compare Urdu meanings against the selected Kanz-ul-Iman edition, keeping child-friendly explanatory wording clearly labelled.
- Compare every Hadith quotation against the selected printed collection, including numbering, full wording, narrator, context and relevant grading/commentary.
- Record each claim-to-source decision in the corresponding chapter register.
- Obtain a qualified Sunni Hanafi / Ahl al-Sunnah scholarly review of the selected citations and their child-level explanations.

### Editorial normalisation

- Apply one metadata template to all learner manuscripts.
- Apply one teacher-key template with learning goals, source notes, model answers, activity guidance, inclusion/safeguarding notes and assessment criteria.
- Complete a sentence-by-sentence Urdu line-edit for age 7–10 readability, spelling, punctuation, gender-inclusive phrasing where suitable, consistent terminology and Urdu/Arabic typography.
- Check that every citation in a chapter body appears in its source register and every listed source has an explicit use or is clearly labelled as further reading.
- Check that every learning outcome is supported by lesson content and assessed by an age-appropriate question or activity.

### Rendering and release QA

- Validate every SVG as XML and open it in a browser.
- Inspect Arabic/Urdu shaping, right-to-left text direction, contrast, font fallback and clipping.
- Check responsive mobile layout and print/PDF output.
- Test the GitHub Markdown pages and the actual Vercel importer with the relative asset paths.
- Do not change the book status to publication-ready until every review gate has documented evidence and an accountable reviewer.

## Audit conclusion

**YE-05 first-draft production: 12 / 12 chapters complete.**  
**Source-register coverage: 12 / 12 files present; all UNVERIFIED.**  
**Publication readiness: NOT APPROVED / NOT YET REVIEWED.**

The next phase should be the source-verification pass, followed by a standardised editorial line-edit and then rendering/integration QA. This audit records repository state and editorial issues; it is not a fatwa, scholarly endorsement or publication licence.
