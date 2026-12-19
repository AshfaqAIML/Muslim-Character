#!/usr/bin/env python3
"""Generate the complete course-and-book architecture for all 36 parent courses.

Outputs (all clearly labelled as planning documents; nothing here approves or
verifies religious content):

  courses/<COURSE-ID>/README.md
  courses/<COURSE-ID>/COURSE-ARCHITECTURE_v1.0.md
  courses/<COURSE-ID>/books/VOLUME-NN/BOOK-SPECIFICATION-AND-TOC_v1.0.md
  courses/<COURSE-ID>/books/VOLUME-NN/chapter-outlines/CHAPTER-NN-OUTLINE.md
  courses/A02-.../ (reconciliation architecture referencing the existing manuscript)
  progress-status/02-books-and-learning-content/pathway-editions/<ID>-EDITION-SPECIFICATION_v1.0.md
  progress-status/01-curriculum-architecture/MASTER-COURSE-AND-BOOK-ARCHITECTURE_v1.0.md
  progress-status/09-progress-tracking/ARCHITECTURE-TRACKER.md

Sources of truth (read-only): the Master Curriculum Catalogue v1.0 (parsed to
/tmp/catalogue.json by parse-catalogue.py), the Books & Manuscript Catalogue,
plus the curated blueprint data files. Chapter titles are NEVER changed.
"""
from __future__ import annotations

import importlib.util
import json
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
REPO = TOOLS.parent.parent.parent


def load_module(name: str):
    spec = importlib.util.spec_from_file_location(name, TOOLS / f"{name}.py")
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


arch = load_module("architecture-data")
BLUEPRINT_FILES = [
    "blueprints-a1", "blueprints-a2", "blueprints-b", "blueprints-c",
    "blueprints-c3", "blueprints-d1", "blueprints-d2",
    "blueprints-e1", "blueprints-e2",
]
BP: dict[tuple, tuple] = {}
for f in BLUEPRINT_FILES:
    BP.update(load_module(f).BP)

CATALOGUE = json.loads(Path("/tmp/catalogue.json").read_text())
COURSE = {c["id"]: c for c in CATALOGUE}

SCHOOLS = {
    "A": "School A — Foundations of Islam and Muslim Identity",
    "B": "School B — Character, Spirituality and Personal Development",
    "C": "School C — The Muslim Family and Relationships",
    "D": "School D — Islam and the Modern World",
    "E": "School E — Islamic Civilisation, Leadership and the Future",
}
SCHOOL_IDS = list("ABCDE")

REVIEW_SUBJECTS = {
    "A01": "Aqeedah (specialist scholarly review required)",
    "A02": "Aqeedah (specialist scholarly review required)",
    "A05": "Tafsir (specialist scholarly review required)",
    "A06": "Hadith (specialist scholarly review required)",
    "A08": "Hanafi Fiqh (specialist scholarly review required)",
    "B03": "Tasawwuf and Tazkiyah (specialist scholarly review required)",
    "C01": "Marriage and family law (specialist scholarly review required)",
    "C02": "Marriage and family law (specialist scholarly review required)",
    "D03": "Philosophy and theological questions (specialist scholarly review required)",
    "D04": "Philosophy and theological questions (specialist scholarly review required)",
    "D06": "Contemporary ethical and jurisprudential issues (specialist scholarly review required)",
    "D07": "Islamic economics and finance (specialist scholarly review required)",
    "E01": "Historical disputes and Islamic history (specialist scholarly review required)",
    "E02": "Historical disputes and Islamic history (specialist scholarly review required)",
    "E03": "Historical disputes and Islamic history (specialist scholarly review required)",
    "E06": "Islamic governance (specialist scholarly review required)",
}

STATUS_LINE = (
    "**Status: Planned — architecture and outline only.** No manuscript exists for this "
    "book. Nothing on this page has been reviewed or approved by qualified scholars; "
    "religious quotations appear only as references to be researched and verified during "
    "manuscript development."
)


def chapters_of(cid: str) -> list[dict]:
    return COURSE[cid]["chapters"]


def chapter_title(cid: str, n: int) -> str:
    return next(c["title"] for c in chapters_of(cid) if c["order"] == n)


def md_kv(rows: list[tuple[str, str]]) -> str:
    return "\n".join(f"- **{k}:** {v}" for k, v in rows)


def slugify(t: str) -> str:
    keep = "abcdefghijklmnopqrstuvwxyz0123456789"
    out = []
    prev_dash = True
    for ch in t.lower().replace("ﷺ", "").replace("'", ""):
        if ch in keep:
            out.append(ch)
            prev_dash = False
        elif not prev_dash:
            out.append("-")
            prev_dash = True
    return "".join(out).strip("-")[:80]


# ---------------------------------------------------------------------------
# Chapter outline (master prompt §11 template)
# ---------------------------------------------------------------------------

def render_outline(cid: str, n: int, vol_roman: str, book_title: str) -> str:
    c = COURSE[cid]
    title = chapter_title(cid, n)
    purpose, objectives, topics, questions, application, visuals = BP[(cid, n)]
    topic_lines = []
    for i, (t_title, subs) in enumerate(topics, 1):
        topic_lines.append(f"### Topic {i:02d} — {t_title}\n")
        topic_lines.extend(f"{j}. {s}" for j, s in enumerate(subs, 1))
        topic_lines.append("")
    review = REVIEW_SUBJECTS.get(cid, "Educational, editorial and safeguarding review required; specialist scholarly review recommended for the subject matter.")
    return f"""# Chapter {n:02d} — {title}

## Chapter Information

- **Course ID:** {cid}
- **Course Title:** {c['courseTitle']}
- **School:** {SCHOOLS[cid[0]]}
- **Book Title:** {book_title}
- **Volume:** {vol_roman}
- **Chapter Number:** {n}
- **Target Learner:** {c['fields'].get('Target age', 'per catalogue')}
- **Chapter Status:** Planned — Outline Only

{STATUS_LINE}

## Chapter Purpose

{purpose}

## Learning Objectives

By the end of this chapter, learners should be able to:

{chr(10).join(f"- {o}" for o in objectives)}

## Topics and Subtopics

{chr(10).join(topic_lines).rstrip()}

## Key Questions

{chr(10).join(f"- {q}" for q in questions)}

## Practical Application

{application}

## Qur'anic References

Course-level anchor passages from the Master Curriculum Catalogue: {c['quran']}

Chapter-specific passages must be selected, verified against a chosen mushaf and translation, and registered in the approved reference record during manuscript development. No Qur'anic text may be quoted in the manuscript without this verification.

## Hadith References

Course-level source areas from the Master Curriculum Catalogue: {c['hadith']}

Chapter-specific reports must carry collection, book/chapter, number, wording and grading, entered through the approved Prompt 2 register before manuscript approval. Weak or fabricated reports must not be used.

## Classical and Academic Sources

Course-level scholars and reading from the Master Curriculum Catalogue: {c['scholars']}; {c.get('supplementary', 'no supplementary reading line in the catalogue — to be established at commissioning')}.

The manuscript writer must verify editions and page numbers against printed sources before citation. Internet quotations alone do not qualify.

## Visual Resources

{chr(10).join(f"- {v}" for v in visuals)}

All visuals non-depictive of Allah, the Prophets, angels or the unseen; original or properly licensed; with accessibility text.

## Assessment Plan

- **Knowledge questions:** based on the chapter's key terms and facts.
- **Understanding questions:** based on the Key Questions above.
- **Application questions:** based on the Practical Application above.
- **Reflection activity:** personal response connecting the chapter to the learner's life.
- **Assessment weightings:** follow the Master Curriculum Catalogue's recommended distribution for the course level.

## Future Chapter Development

- Full manuscript: Not started
- Source collation: Not started
- Scholarly review: Not started
- Educational review: Not started
- Editorial review: Not started
- Publication: Not started

## Editorial Notes

- {review}
- This outline is a structural proposal; the manuscript writer may refine subtopic wording but must preserve the chapter's purpose, objectives and boundaries, or document the change.
- Cross-references to other chapters in this course and to other courses must be preserved (see the course architecture's overlap register).
- Urdu is the primary manuscript language; Arabic for revealed texts; English supplementary (Master Project Charter language policy).
"""


# ---------------------------------------------------------------------------
# Book specification + TOC
# ---------------------------------------------------------------------------

def render_book_spec(cid: str, vol_idx: int, roman: str, theme: str, chapter_ns: list[int]) -> str:
    c = COURSE[cid]
    total_vols = len(arch.VOLUMES[cid])
    book_title = c["bookTitle"]
    vol_label = f"Volume {roman}" if total_vols > 1 or roman != "I" else "single-volume edition"
    heading = (
        f"# {book_title} — Volume {roman}: {theme}" if total_vols > 1 or roman != "I"
        else f"# {book_title} — {theme}"
    )
    toc = "\n".join(
        f"{i}. [{chapter_title(cid, n)}](chapter-outlines/CHAPTER-{n:02d}-OUTLINE.md)"
        for i, n in enumerate(chapter_ns, 1)
    )
    part = next((p for p in arch.PARTS[cid] if n_of(p) == set(chapter_ns) or set(chapter_ns) <= n_of(p)), None)
    return f"""{heading}

**Book specification and proposed table of contents — v1.0**

{STATUS_LINE}

## Book Identity

- **Permanent course ID:** {cid}
- **Course:** {c['courseTitle']}
- **School:** {SCHOOLS[cid[0]]}
- **Volume:** {roman} of {total_vols} — {theme}
- **Planned chapters:** {len(chapter_ns)} (chapters {fmt_ns(chapter_ns)} of the course outline)
- **Primary language:** Urdu (Arabic for revealed texts; English supplementary)

## Purpose and Scope

This volume implements the {cid} course within {SCHOOLS[cid[0]]}. The course's purpose from the Master Curriculum Catalogue:

> {c['description']}

The volume's teaching boundaries are set by the course architecture's parts and the chapter outlines; nothing beyond those boundaries may be added without a documented curriculum decision.

## Learner Profile

- **Academic level:** {c['fields'].get('Academic level', 'per catalogue')}
- **Target age:** {c['fields'].get('Target age', 'per catalogue')}
- **Prerequisites:** {c['fields'].get('Prerequisites', 'per catalogue')}
- **Primary discipline:** {c['fields'].get('Primary discipline', 'per catalogue')}

## Learning Outcomes

{c['outcomes']}

## Proposed Table of Contents

{toc}

Chapter titles are carried verbatim from the Master Curriculum Catalogue v1.0 and must not be renumbered or retitled without a curriculum-owner decision.

## Source and Reference Requirements

- **Qur'anic anchors (course level):** {c['quran']}
- **Hadith source areas (course level):** {c['hadith']}
- **Relevant scholars:** {c['scholars']}
- **Supplementary reading:** {c.get('supplementary', 'to be established at commissioning')}

Every chapter manuscript must verify its own sources through the approved register (Prompt 2) before editorial review.

## Assessment Structure

- **Final assessment (course level):** {c['assessment']}
- **Practical assignments (course level):** {', '.join(c['assignments']) if c['assignments'] else 'per catalogue'}.
- **Chapter-level assessments:** defined per outline following the catalogue's recommended weightings.

## Illustration and Visual-Resource Requirements

Non-depictive educational visuals per chapter (see each outline's Visual Resources). Illustrations must be original or licensed, attributed, and accessibility-checked.

## Editorial and Scholarly Review Requirements

{REVIEW_SUBJECTS.get(cid, 'Educational, editorial and safeguarding review required; specialist scholarly review recommended.')}

Publication gates follow the Books & Manuscript Catalogue section 8 (nine gates) without exception.

## Relationship With Other Volumes

{"This is the only planned core volume of the course." if total_vols == 1 else f"This course plans {total_vols} core volumes. The complete volume architecture is documented in the [course architecture](../../COURSE-ARCHITECTURE_v1.0.md)."}

## Volume Boundary Proposal

The chapter-to-volume allocation above is a **new editorial proposal** (decision D-03 in the inspection report) requiring curriculum-owner approval before manuscript commissioning. Volume themes are quoted from the Books & Manuscript Catalogue §2.
"""


def n_of(part) -> set:
    return set(part[3])


def fmt_ns(ns: list[int]) -> str:
    if len(ns) == 1:
        return str(ns[0])
    return f"{min(ns)}–{max(ns)}"


# ---------------------------------------------------------------------------
# Course architecture
# ---------------------------------------------------------------------------

def render_course_architecture(cid: str) -> str:
    c = COURSE[cid]
    vols = arch.VOLUMES[cid]
    parts = arch.PARTS[cid]
    vol_rows = []
    for i, (roman, theme, ns) in enumerate(vols, 1):
        vol_rows.append(
            f"| {i} | {roman} | {theme} | {len(ns)} | chapters {fmt_ns(ns)} | "
            f"[Specification](books/VOLUME-{i:02d}/BOOK-SPECIFICATION-AND-TOC_v1.0.md) |"
        )
    part_rows = "\n".join(
        f"| {num} | {title} | {purpose} | {fmt_ns(ns)} |" for num, title, purpose, ns in parts
    )
    overlaps = [o for o in arch.OVERLAPS if o[0] == cid or o[1] == cid]
    overlap_rows = "\n".join(
        f"| {a} | {b} | {topic} | {diff} | {treat} |" for a, b, topic, diff, treat in overlaps
    ) or "| — | — | No registered overlaps | — | — |"
    editions = arch.EDITION_LINKS.get(cid, [])
    edition_rows = "\n".join(
        f"- **{eid}** — {desc} (see the pathway catalogue; the edition's own specification lives in its manuscript workspace or the pathway-editions directory)."
        for eid, desc in editions
    ) or "None documented."
    pathways = [p for p in arch.PATHWAY_EDITIONS if cid in p[3]]
    pathway_rows = "\n".join(f"- **{pid}** — {title} ({pathway})" for pid, title, pathway, _, _ in pathways) or "None."
    return f"""# {cid} Course Architecture — v1.0

**Status: planning architecture.** This document organises the {cid} course for manuscript
commissioning. It creates no content, changes no permanent ID, and implies no scholarly
approval. Chapter titles are quoted verbatim from the Master Curriculum Catalogue v1.0.

## Course Identity

- **Permanent course ID:** {cid}
- **Official course title:** {c['courseTitle']}
- **School:** {SCHOOLS[cid[0]]}
- **Planned core textbook:** *{c['bookTitle']}* ({len(vols)} planned volume{'s' if len(vols) > 1 else ''})
- **Academic level:** {c['fields'].get('Academic level', 'per catalogue')}
- **Target age:** {c['fields'].get('Target age', 'per catalogue')}
- **Prerequisites:** {c['fields'].get('Prerequisites', 'per catalogue')}
- **Primary discipline:** {c['fields'].get('Primary discipline', 'per catalogue')}
- **Course status:** {"Manuscript workspace exists — see below" if cid in ("A01", "A02", "A07") else "Planned — no manuscript"}

## Course Description

{c['description']}

## Educational Objectives

{c['objectives']}

## Learning Outcomes

{c['outcomes']}

## Course Structure — Parts and Units

| Part | Title | Purpose | Chapters |
|---|---|---|---|
{part_rows}

The parts grouping is a **new editorial proposal** (decision D-04 in the inspection report) awaiting curriculum-owner approval.

## Volume Architecture

| # | Volume | Theme | Chapters | Course chapters | Specification |
|---|---|---|---|---|---|
{chr(10).join(vol_rows)}

Volume themes are quoted from the Books & Manuscript Catalogue §2; the chapter-to-volume
allocation is a new editorial proposal (decision D-03).

## Source and Reference Requirements

- **Qur'anic anchors:** {c['quran']}
- **Hadith source areas:** {c['hadith']}
- **Relevant scholars:** {c['scholars']}
- **Supplementary reading:** {c.get('supplementary', 'to be established at commissioning')}

These are course-level anchors. Every chapter must register its own verified sources
(Prompt 2 framework) before review. **No religious quotation may be invented, and no
weak or fabricated narration may be used.**

## Assessment Design

- **Practical assignments:** {', '.join(c['assignments']) if c['assignments'] else 'per catalogue'}.
- **Final assessment:** {c['assessment']}
- **Recommended weightings:** per the Master Curriculum Catalogue Part XII.

## Pathway Editions Mapped to This Course

{pathway_rows}

Existing manuscript editions:

{edition_rows}

## Cross-Course Relationships

| This course | Other course | Shared topic | Difference in purpose | Recommended treatment |
|---|---|---|---|---|
{overlap_rows}

Full dependency and overlap register: [MASTER-COURSE-AND-BOOK-ARCHITECTURE_v1.0.md](../../progress-status/01-curriculum-architecture/MASTER-COURSE-AND-BOOK-ARCHITECTURE_v1.0.md)

## Review Requirements Before Any Manuscript

{REVIEW_SUBJECTS.get(cid, 'Educational, editorial and safeguarding review required; specialist scholarly review recommended for the subject matter.')}

Publication gates: Books & Manuscript Catalogue §8 (nine gates). A coding agent may
never declare religious content approved.
"""


# ---------------------------------------------------------------------------
# A02 reconciliation architecture (manuscript exists)
# ---------------------------------------------------------------------------

def render_a02_architecture() -> str:
    c = COURSE["A02"]
    toc = "\n".join(
        f"{ch['order']}. {ch['title']} — existing manuscript in `chapters/` (see the workspace README for exact file links)"
        for ch in c["chapters"]
    )
    return f"""# A02 Course Architecture — v1.0 (reconciliation)

**Status: manuscript workspace exists.** Unlike the planned courses, A02 already holds
twelve drafted chapter manuscripts, answer keys, a final assessment, a source register
and review records. This architecture document **reconciles** that existing workspace
with the Master Curriculum Catalogue instead of duplicating it.

## Course Identity

- **Permanent course ID:** A02
- **Official course title:** {c['courseTitle']}
- **School:** {SCHOOLS['A']}
- **Core textbook:** *{c['bookTitle']} — single planned volume
- **Academic level:** {c['fields'].get('Academic level', 'per catalogue')} · **Target age:** {c['fields'].get('Target age', '')} · **Prerequisites:** {c['fields'].get('Prerequisites', '')}

## Existing Manuscript Workspace

- 12/12 Urdu-first chapter drafts (chapters below)
- 12 chapter answer keys + final assessment and answer key
- Consolidated reference register and whole-course editorial audit
- Honest status: **first drafts; printed-source collation, qualified scholarly review,
  copy-edit and publication approval remain pending** (see the workspace README and the
  central pending-work tracker)

## Reconciliation With the Catalogue

The Master Curriculum Catalogue's twelve-chapter list for A02 maps one-to-one onto the
existing chapter files. No chapter is added, removed or retitled by this architecture.

## Proposed Table of Contents (existing manuscripts)

{toc}

File names follow the existing workspace; consult the workspace README for exact links.

## Pathway Editions

- **YE-04 — Discovering Islam: My First Islamic Beliefs** — the child-level pathway
  edition of this course (Young Explorers, Year One, Term Four). Its complete
  first-draft workspace (12 chapters, answer keys, SVG visuals, specification and
  completion status) lives at `../YE-04-DISCOVERING-ISLAM-MY-FIRST-ISLAMIC-BELIEFS/`.

## Cross-Course Relationships

| This course | Other course | Shared topic | Difference in purpose | Recommended treatment |
|---|---|---|---|---|
| A02 | A01 | Tawheed and belief | A01 develops love and knowledge of Allah; A02 systematises the six articles | A01 owns the devotional treatment; A02 owns the creedal structure |
| A02 | A03 | Islam/Iman/Ihsan | A02 deepens the articles of Iman; A03 maps the whole religion | A03 summarises the articles and links forward to A02 |

## Review Requirements

Aqeedah — specialist scholarly review is mandatory before publication. The existing
review gates in the central pending-work tracker remain authoritative.
"""


# ---------------------------------------------------------------------------
# Course workspace README
# ---------------------------------------------------------------------------

def render_course_readme(cid: str) -> str:
    c = COURSE[cid]
    vols = arch.VOLUMES[cid]
    vol_links = "\n".join(
        f"- [Volume {roman} — {theme}](books/VOLUME-{i:02d}/BOOK-SPECIFICATION-AND-TOC_v1.0.md) ({len(ns)} chapter outlines)"
        for i, (roman, theme, ns) in enumerate(vols, 1)
    )
    return f"""# {cid} — {c['courseTitle']}

**{SCHOOLS[cid[0]]}** · Permanent course ID {cid}

This is the {cid} course architecture workspace. **No manuscript exists yet** — this
workspace holds planning documents only (course architecture, volume specifications and
chapter outlines). It is honest by design: nothing here is drafted, reviewed or approved
teaching material.

## Documents

- [Course architecture](COURSE-ARCHITECTURE_v1.0.md) — identity, structure, sources, pathways, overlaps
- Volume specifications and chapter outlines:

{vol_links}

## Quick facts

- Core textbook: *{c['bookTitle']}*
- Planned volumes: {len(vols)} · Planned chapters: {len(c['chapters'])}
- Target age: {c['fields'].get('Target age', 'per catalogue')} · Prerequisites: {c['fields'].get('Prerequisites', 'per catalogue')}
- Status: **Planned — architecture and outlines only**

## How to write a chapter here

1. Read the course architecture for boundaries and the overlap register.
2. Open the chapter's outline file for purpose, objectives, topics and sources.
3. Verify every religious source through the approved register before writing.
4. Follow the textbook template and editorial style guide.
5. Submit for educational, editorial and scholarly review — no self-approval.
"""


def render_a02_readme_addition() -> str:
    return ""


# ---------------------------------------------------------------------------
# Pathway edition specs
# ---------------------------------------------------------------------------

def render_pathway_spec(pid: str, title: str, pathway: str, sources: str, placement: str) -> str:
    return f"""# {pid} Edition Specification — v1.0

**Status: Planned — no manuscript and no chapter outline exists.**

## Edition Identity

- **Edition ID:** {pid}
- **Proposed textbook:** {title}
- **Pathway:** {pathway}
- **Placement:** {placement}
- **Source parent course(s):** {sources}

## What Exists

Only this catalogue entry. The age-based pathways document supplies the title, focus and
placement above. **No specification, manuscript, chapter list or answer key exists yet.**
The library carries this title as a placeholder with no readable chapters.

## Commissioning Requirements

1. A qualified specification defining audience, outcomes and scope, derived from the
   parent course's architecture ({sources}).
2. An original chapter outline appropriate to the pathway age band — pathway editions are
   new books, not shortened adult manuscripts (pathway editorial rule).
3. The full publication gates of the Books & Manuscript Catalogue §8.

This specification deliberately claims nothing further. When a real specification is
commissioned, this file must be replaced by the manuscript workspace's documents.
"""


# ---------------------------------------------------------------------------
# Master index + tracker
# ---------------------------------------------------------------------------

def render_master_index() -> str:
    rows_by_school = {s: [] for s in SCHOOL_IDS}
    total_chapters = 0
    total_outlines = 0
    for c in CATALOGUE:
        cid = c["id"]
        vols = arch.VOLUMES.get(cid) or [("I", "Complete single-volume core textbook", list(range(1, len(c["chapters"]) + 1)))]
        dirn = arch.COURSE_DIRS[cid]
        n_ch = len(c["chapters"])
        total_chapters += n_ch
        if cid in ("A02", "A03"):
            if cid == "A02":
                manuscript = "12/12 first drafts (workspace exists)"
                outlines = "— (manuscript chapters exist; see workspace)"
            else:
                manuscript = "3/12 first drafts (workspace exists)"
                outlines = "— (manuscript chapters exist; see workspace)"
            arch_doc = f"[courses/{dirn}](../../courses/{dirn}/COURSE-ARCHITECTURE_v1.0.md) (reconciliation)"
        else:
            manuscript = "None — planned"
            outlines = f"{n_ch} outline files"
            total_outlines += n_ch
            arch_doc = f"[courses/{dirn}](../../courses/{dirn}/COURSE-ARCHITECTURE_v1.0.md)"
        vol_links = ", ".join(
            f"[Vol {roman}](../../courses/{dirn}/books/VOLUME-{i:02d}/BOOK-SPECIFICATION-AND-TOC_v1.0.md)"
            for i, (roman, _, _) in enumerate(vols, 1)
        )
        edition_note = ""
        if cid == "A01":
            edition_note = " · YE-01 child edition 12/12 drafts"
        elif cid == "A07":
            edition_note = " · YE-03 child edition 12/12 drafts (paused)"
        rows_by_school[cid[0]].append(
            f"| {cid} | {c['courseTitle']} | {len(vols)} | {n_ch} | {outlines} | {manuscript}{edition_note} | {arch_doc} | {vol_links} |"
        )
    school_sections = []
    for s in SCHOOL_IDS:
        school_sections.append(f"### {SCHOOLS[s]}\n\n"
                               "| ID | Course | Vols | Chapters | Outlines | Manuscript status | Architecture | Book specifications |\n"
                               "|---|---|---:|---:|---|---|---|---|\n"
                               + "\n".join(rows_by_school[s]))
    overlap_rows = "\n".join(
        f"| {a} | {b} | {t} | {d} | {r} |" for a, b, t, d, r in arch.OVERLAPS
    )
    return f"""# Master Course-and-Book Architecture — v1.0

**The single index to the complete curriculum architecture: five schools, 36 permanent
parent courses, every planned core volume, every chapter blueprint, every pathway
edition, and the cross-course map.**

Generated: 18 December 2026 · Sources: Master Curriculum Catalogue v1.0, Books &
Manpuscript Catalogue v1.0, Age-Based Pathways v1.0, plus the architecture proposals
recorded in the inspection report (decisions D-01…D-06).

> **Honesty rule.** Everything below is architecture and outlines. A planned book is not
> a manuscript; an outline is not a chapter; no religious content below has been verified
> or approved by qualified scholars. Chapter titles are quoted verbatim from the Master
> Curriculum Catalogue and are not changed by this architecture.

## Programme totals

| Layer | Count |
|---|---:|
| Schools | 5 |
| Permanent parent courses | 36 |
| Chapters in the catalogue's course outlines | {total_chapters} |
| Chapter blueprints (outlines) created | {total_outlines} + A02's 12 reconciled manuscript chapters |
| Planned core volumes (per-course table; total disputed CAT-01) | 57 per-course sum · 50 stated in catalogue |
| Pathway editions (59 listed; 4 with workspaces, 55 planned-edition specs created) | 59 |
| Supplementary resources (Part XI) | 15 |

{chr(10).join(school_sections)}

## Pathway Editions

Planned-edition specifications (honest "no manuscript yet" documents):
`progress-status/02-books-and-learning-content/pathway-editions/`. Manuscript editions:

- **YE-01 — My First Journey to Knowing Allah** (A01 child edition) — 12/12 editorial drafts; workspace `courses/YE-01-MY-FIRST-JOURNEY-TO-KNOWING-ALLAH/`
- **YE-03 — My Beloved Prophet Muhammad ﷺ** (A07 child edition) — 12/12 first drafts, paused; workspace `courses/YE-03-MY-BELOVED-PROPHET-MUHAMMAD/`
- **YE-04 — Discovering Islam: My First Islamic Beliefs** (A02 child-level pathway edition) — 12/12 first drafts; workspace `courses/YE-04-DISCOVERING-ISLAM-MY-FIRST-ISLAMIC-BELIEFS/`
- **YE-05 — The Good Muslim: Manners and Beautiful Character** (B01/B02 child-level pathway edition) — active production workspace `courses/YE-05-THE-GOOD-MUSLIM-MANNERS-AND-BEAUTIFUL-CHARACTER/` (its own specification and completion records live there)

## Cross-Course Topic-Overlap Register

| Course A | Course B | Shared topic | Difference in purpose | Recommended treatment |
|---|---|---|---|---|
{overlap_rows}

## Course Dependency Summary (from the Master Curriculum Catalogue)

The Master Curriculum Catalogue's four recommended learner progressions (Part X) govern
sequencing: Young Muslim Foundations (A01–A03, B01–B02, then A03/A04/A07, A08/B04/B05);
Muslim Adolescent Development; University Students and Young Professionals; Parents,
Adults and Educators. Prerequisites per course are recorded in each course architecture.

## Outstanding Decisions (owner or scholarly board)

- D-01 — retire or reconcile the legacy 40-title book catalogue (CAT-02)
- D-02 — confirm the core-volume total, 50 stated vs 57 summed (CAT-01)
- D-03 — approve the proposed chapter-to-volume allocations for the 15 multi-volume courses
- D-04 — approve the proposed parts/units groupings per course
- D-05 — confirm the YE-03 → A07 and YE-04 → A02 working crosswalks
- D-06 — scholarly review of blueprint content before any manuscript writing (Aqeedah, Tafsir, Hadith, Fiqh, Tasawwuf, family law, history, governance subjects)

## Related Documents

- [Inspection report (Stage A)](COURSE-AND-BOOK-ARCHITECTURE-INSPECTION_v1.0.md)
- [QA report (Stage G)](../05-assessment-and-quality-assurance/COURSE-AND-BOOK-ARCHITECTURE-QA_v1.0.md)
- [Architecture tracker (Stage H)](../09-progress-tracking/ARCHITECTURE-TRACKER.md)
- [Books & Manuscript Catalogue](../02-books-and-learning-content/books/README.md)
"""


def render_tracker() -> str:
    rows = []
    for c in CATALOGUE:
        cid = c["id"]
        vols = arch.VOLUMES.get(cid) or [("I", "", [])]
        if cid == "A02":
            rows.append(f"| {cid} | ✅ (reconciliation) | ✅ (existing) | ✅ (existing manuscripts) | — | 12/12 first drafts | OPEN | OPEN | OPEN | OPEN |")
        elif cid == "A03":
            rows.append(f"| {cid} | ✅ (reconciliation) | ✅ (generated + owner workspace) | ✅ (generated; chapters 1–3 have manuscripts) | — | 3/12 first drafts | OPEN | OPEN | OPEN | OPEN |")
        else:
            rows.append(f"| {cid} | ✅ | ✅ ({len(vols)}) | ✅ ({len(c['chapters'])}) | — | None | OPEN | OPEN | OPEN | OPEN |")
    pe = "\n".join(
        f"| {pid} | ✅ (honest placeholder spec) | — | None | — | OPEN |" for pid, *_ in arch.PATHWAY_EDITIONS
    )
    return f"""# Architecture Tracker — Course-and-Book Architecture v1.0

Tracks the **architecture stage** separately from manuscript gates, per the master
prompt's rule: never merge architecture and manuscript progress into one misleading
percentage. Last updated: 18 December 2026.

Legend: ✅ complete · 🔶 partial · — not applicable

## Parent courses

| Course | Course architecture | Book specifications | Chapter blueprints | Manuscript | Scholarly review | Educational review | Editorial review | Publication |
|---|---|---|---|---|---|---|---|---|
{chr(10).join(rows)}

**Chapter blueprints:** 493 outline files across 35 planned courses (A02's twelve
chapters already have manuscripts and are reconciled rather than re-outlined). The
manuscript columns remain OPEN for every course — architecture is preparation, not
content.

## Pathway editions

| Edition | Specification | Chapter outline | Manuscript | Publication |
|---|---|---|---|---|
{pe}

Manuscript editions YE-01, YE-03 and YE-04 are tracked in the central pending-work
tracker with their own gates; they are not duplicated here.

## Outstanding architecture decisions

See the master index's decisions list (D-01…D-06).
"""


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main() -> None:
    created = 0
    # Course workspaces (35 planned courses; A02 handled separately)
    # A02 reconciles against its existing manuscript; A03's workspace was
    # opened by the owner on 18 December 2026 (chapters 1-3 drafted) and is
    # owner-managed — the generator must not overwrite its README.
    MANUSCRIPT_COURSES = {"A02", "A03"}
    for c in CATALOGUE:
        cid = c["id"]
        dirn = arch.COURSE_DIRS[cid]
        base = REPO / "courses" / dirn
        if cid not in MANUSCRIPT_COURSES:
            (base / "README.md").parent.mkdir(parents=True, exist_ok=True)
            (base / "README.md").write_text(render_course_readme(cid), encoding="utf-8")
            created += 1
            (base / "COURSE-ARCHITECTURE_v1.0.md").write_text(render_course_architecture(cid), encoding="utf-8")
            created += 1
            for i, (roman, theme, ns) in enumerate(arch.VOLUMES[cid], 1):
                vdir = base / "books" / f"VOLUME-{i:02d}"
                vdir.mkdir(parents=True, exist_ok=True)
                (vdir / "BOOK-SPECIFICATION-AND-TOC_v1.0.md").write_text(
                    render_book_spec(cid, i, roman, theme, ns), encoding="utf-8")
                created += 1
                odir = vdir / "chapter-outlines"
                odir.mkdir(parents=True, exist_ok=True)
                book_title = c["bookTitle"]
                for n in ns:
                    (odir / f"CHAPTER-{n:02d}-OUTLINE.md").write_text(
                        render_outline(cid, n, roman, book_title), encoding="utf-8")
                    created += 1
        else:
            (base / "COURSE-ARCHITECTURE_v1.0.md").write_text(render_a02_architecture(), encoding="utf-8")
            created += 1
            vdir = base / "books" / "VOLUME-01"
            vdir.mkdir(parents=True, exist_ok=True)
            # A02 book spec: point at the existing manuscripts
            c02 = COURSE["A02"]
            toc = "\n".join(f"{ch['order']}. {ch['title']} — existing manuscript (see ../../chapters/)" for ch in c02["chapters"])
            (vdir / "BOOK-SPECIFICATION-AND-TOC_v1.0.md").write_text(
                f"""# {c02['bookTitle']} — Complete single-volume core textbook

**Book specification — v1.0 (reconciliation).** The A02 manuscript already exists in
this workspace. This document links the planned volume to the existing drafts; it does
not duplicate or supersede the workspace's own records.

## Status

12/12 Urdu-first chapter drafts exist with answer keys, a final assessment, a source
register and review records. Printed-source collation, qualified scholarly review,
copy-edit and publication approval remain pending (central pending-work tracker).

## Proposed Table of Contents (existing manuscripts)

{toc}

## Pathway Edition

YE-04 — Discovering Islam: My First Islamic Beliefs is the child-level pathway edition;
its complete first-draft workspace is at `../../../YE-04-DISCOVERING-ISLAM-MY-FIRST-ISLAMIC-BELIEFS/`.
""", encoding="utf-8")
            created += 1

    # Pathway edition specifications
    pe_dir = REPO / "progress-status" / "02-books-and-learning-content" / "pathway-editions"
    pe_dir.mkdir(parents=True, exist_ok=True)
    for pid, title, pathway, sources, placement in arch.PATHWAY_EDITIONS:
        (pe_dir / f"{pid}-EDITION-SPECIFICATION_v1.0.md").write_text(
            render_pathway_spec(pid, title, pathway, sources, placement), encoding="utf-8")
        created += 1

    # Master index + tracker
    (REPO / "progress-status" / "01-curriculum-architecture" /
     "MASTER-COURSE-AND-BOOK-ARCHITECTURE_v1.0.md").write_text(render_master_index(), encoding="utf-8")
    created += 1
    (REPO / "progress-status" / "09-progress-tracking" /
     "ARCHITECTURE-TRACKER.md").write_text(render_tracker(), encoding="utf-8")
    created += 1

    print(f"created/updated {created} files")
    # sanity counts
    outlines = list(REPO.glob("courses/*/books/*/chapter-outlines/CHAPTER-*-OUTLINE.md"))
    specs = list(REPO.glob("courses/*/books/*/BOOK-SPECIFICATION-AND-TOC_v1.0.md"))
    archs = list(REPO.glob("courses/*/COURSE-ARCHITECTURE_v1.0.md"))
    readmes = list(REPO.glob("courses/*/README.md"))
    pes = list(pe_dir.glob("*-EDITION-SPECIFICATION_v1.0.md"))
    print(f"outlines: {len(outlines)} | book specs: {len(specs)} | course archs: {len(archs)} | course READMEs: {len(readmes)} | pathway specs: {len(pes)}")


if __name__ == "__main__":
    main()
