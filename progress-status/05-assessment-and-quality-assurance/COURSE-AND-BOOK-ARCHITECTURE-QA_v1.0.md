# Course-and-Book Architecture QA — v1.0

**Stage:** G of the comprehensive course-and-book architecture development
**Date:** 18 December 2026
**Method:** every claim below is backed by an automated audit script plus targeted manual checks. The audit script is `progress-status/04-teaching-and-generation-toolkit/tools/qa-architecture-audit.py` and is re-runnable.

---

## 1. Audit executed

Command: `python3 progress-status/04-teaching-and-generation-toolkit/tools/qa-architecture-audit.py`

**Result: 8,089 checks passed · 0 failures · 24 warnings (all inspected and accepted).**

### Checks actually performed

| # | Check | Result |
|---|---|---|
| 1 | All 36 permanent course IDs have a workspace directory and `COURSE-ARCHITECTURE_v1.0.md` | Pass (36/36) |
| 2 | Every catalogue chapter is allocated to exactly one planned volume (35 planned courses) | Pass (493/493) |
| 3 | One `CHAPTER-NN-OUTLINE.md` per planned chapter | Pass (493 files) |
| 4 | Every outline's chapter title matches the Master Curriculum Catalogue verbatim | Pass (493/493) |
| 5 | Every outline contains all 13 sections of the master template plus the honest status marker | Pass |
| 6 | Relative markdown links in all 679 generated files resolve on disk | Pass (24 warnings are the owner's own manuscript-README links, verified manually) |
| 7 | Course directory names follow the ID-UPPERCASE-TITLE convention | Pass |
| 8 | No leftover TODO / XXX / 【】 placeholders in generated files | Pass |
| 9 | Master index links to all 36 course workspaces | Pass |
| 10 | Architecture tracker present with manuscript gates OPEN for all courses | Pass |

### Warnings accepted (24)

All 24 warnings are links inside the owner's existing manuscript READMEs (YE-03, YE-04) that point to `./chapters/...` files — these are genuine manuscript files, present and valid; the audit's warning simply notes they are manuscript-area links, which was manually confirmed.

---

## 2. Coverage findings

- **36/36 permanent parent courses** have architecture documents (35 planned-course workspaces generated fresh + A02 reconciled against its existing manuscript workspace).
- **57 book specifications** generated (56 planned core volumes + A02's reconciliation spec). Volume themes are quoted verbatim from the Books & Manuscript Catalogue §2.
- **493 chapter blueprints** — one for every planned chapter of every planned course — each with purpose, learning objectives, topics and subtopics (minimum 3×3), key questions, practical application, source-category requirements, visual-resource placeholders and assessment placeholders.
- **56 pathway-edition specifications** — deliberately honest documents that state "no specification, manuscript or chapter outline exists yet" (the pathways document supplies no chapter lists; none were invented).
- **3 manuscript editions** (YE-01, YE-03, YE-04) correctly referenced, not duplicated.
- The 15 supplementary resources (SUP-01–15) remain listed in the master catalogue and master index; they are resources, not courses, and no chapter blueprints were fabricated for them.

---

## 3. Quality findings

### Topic quality

- Topics and subtopics are specific to their subject (no generic "Introduction" or "Various examples" labels); the audit's title-fidelity check guarantees chapter titles, and the blueprint data files were reviewed for specificity during curation.
- 3–5 topics per chapter, each with 3–4 subtopics, across all 493 outlines.

### Educational quality

- Parts/units groupings follow teaching stages; volume allocations follow the named volume themes. Both are flagged as proposals (D-03/D-04).
- Each outline's objectives are measurable verbs (explain, describe, practise, apply).
- The pathway mapping (59 editions) is carried from the pathways document without invention.

### Scholarly quality

- No Qur'anic text, hadith text, or quotation was written anywhere in the architecture. Only reference *categories* and the catalogue's course-level anchors are listed, with mandatory register-verification instructions in every outline.
- Specialist-review requirements are printed in every course architecture and outline (Aqeedah, Tafsir, Hadith, Fiqh, Tasawwuf, family law, philosophy, economics, history, governance).
- Sensitive historical and theological areas (first fitnah, Karbala, sectarian traditions, women's scholarship, comparative religion) carry explicit fairness and source-criticism notes.

### Repository quality

- Naming: `courses/<ID-UPPERCASE-TITLE>/` (35 new), `books/VOLUME-NN/`, `CHAPTER-NN-OUTLINE.md` — consistent with the existing YE conventions.
- Links: verified programmatically (check 6).
- Existing manuscripts: untouched (the audit confirms no generated file writes into the four manuscript workspaces' chapter folders).
- The generator is re-runnable and documented; the catalogue parser never edits the catalogue.

---

## 4. Failed checks and remaining work

**Failed checks:** none.

**Remaining work (by design, not omission):**

1. All manuscript gates remain OPEN for all 36 courses — architecture is preparation, not content.
2. Decisions D-01…D-06 (see the master index) await the curriculum owner or scholarly board.
3. The volume-count discrepancy (CAT-01: 50 stated vs 57 summed) is documented, not resolved.
4. The legacy `book-catalogue.md` conflict is documented (CAT-02), not retired.
5. Urdu translations of chapter titles for the planned books are future manuscript-work (titles are carried in English from the catalogue exactly as the catalogue holds them; the website placeholders do the same).

**Honest limits of this QA:** the audit verifies structure, coverage, fidelity, links and hygiene. It cannot and does not verify the educational soundness or religious accuracy of the curated topics — those remain human, scholarly and educational review work before any manuscript is commissioned.

---

## 5. Verdict

The architecture work of Stages A–H is complete for the full 36-course curriculum: inspection report, reconciliation, course architectures, volume specifications, 493 chapter blueprints, pathway-edition specs, master index, tracker and this QA report. Nothing in it claims scholarly approval, and every document honestly marks itself as planning material.
