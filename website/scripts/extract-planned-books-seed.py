#!/usr/bin/env python3
"""
Extract the planned-books placeholder catalogue from the preserved planning
documents and emit a deterministic TypeScript seed-data file.

Sources (never modified):
  - books/README.md (Books & Manuscript Catalogue v1.0, owner-audited):
    -> Section 2: the 36 parent courses with planned core-textbook titles
       and volume counts (the single navigational index for planned scope).
    -> Section 3: the five pathway book tables — 59 pathway-specific titles
       (8 YE, 9 GM, 13 MT, 15 YA, 14 AF) with their source parent courses
       or focus, plus the Young Explorers term sequence.
  - curriculum/catalogue/MASTER_CURRICULUM_CATALOGUE_v1.0.md:
    -> per course: the planned core-textbook title, the "Complete chapter
       list" and the "Volume recommendation" (named volumes).
  - curriculum/textbooks/YE-03-MY-BELOVED-PROPHET-MUHAMMAD/
    BOOK_SPECIFICATION_AND_PROPOSED_TOC_v1.0.md:
    -> the approved twelve-chapter TOC (Urdu titles) for YE-03.

Placeholder policy (CONTENT_ARCHITECTURE.md section 3 and books/README.md
section 8 — "a planned title is not a manuscript"):
  - Every generated book row is a PLANNED entry carrying approved catalogue
    structure only. No lessons, content blocks or religious text are seeded.
  - Chapter rows exist ONLY where an approved outline exists: the Master
    Curriculum Catalogue's per-course complete chapter lists, and YE-03's
    approved TOC. No other pathway book has an approved chapter outline,
    so none receives invented chapters.
  - Book and chapter summaries/descriptions are structural status notes
    (platform organisation), not educational content.

Code conventions (documented in books/README.md sections 2, 6.2 and 9):
  - Single-volume core textbook:  <COURSE>-01  (e.g. A01-01) — the code a
    future manuscript sync upserts, so the placeholder upgrades in place
    (PLANNED -> IN_PROGRESS) like A02-01 did.
  - Multi-volume core textbook:   <COURSE>     (e.g. A05) — a course-level
    placeholder, because the catalogue supplies no chapter-to-volume
    mapping. Future real volumes take A05-01, A05-02, ... so codes never
    collide; the course-level row is retired by editors when volumes are
    commissioned.
  - Pathway editions:            <PATHWAY-ID> (e.g. YE-02), matching the
    existing YE-01 book.
  - A02 and YE-01 are SKIPPED: their real manuscripts already exist in the
    library as A02-01 and YE-01.

Chapter slugs are provisional English kebab-case derived mechanically from
the catalogue titles (YE-03: a fixed hand map matching the chapter file
names). When a real manuscript arrives, the seed's placeholder-upgrade rule
matches by order and the manuscript's own slug takes over.

Output: website/prisma/seed-data/planned-books.ts (committed; regenerate
with  python3 scripts/extract-planned-books-seed.py )
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
CATALOGUE = REPO / "curriculum" / "catalogue" / "MASTER_CURRICULUM_CATALOGUE_v1.0.md"
BOOKS_INDEX = REPO / "books" / "README.md"
YE03_SPEC = (
    REPO
    / "curriculum"
    / "textbooks"
    / "YE-03-MY-BELOVED-PROPHET-MUHAMMAD"
    / "BOOK_SPECIFICATION_AND_PROPOSED_TOC_v1.0.md"
)
OUT_FILE = REPO / "website" / "prisma" / "seed-data" / "planned-books.ts"

COURSE_HEADING_RE = re.compile(r"^## \*\*([A-E]\d{2}) — (.+?)\*\*$")
BOOK_TITLE_RE = re.compile(r"^\*\*Book title:\*\* \*(.+?)\*\s*$")
CHAPTER_LIST_RE = re.compile(r"^\*\*Complete chapter list:\*\*$")
NUMBERED_RE = re.compile(r"^(\d+)\.\s+(.+?)\s*$")
VOLUME_REC_RE = re.compile(r"^\*\*Volume recommendation:\*\*")
VOLUME_ITEM_RE = re.compile(r"^-\s+(Volume [IVX]+:.+?)\s*$")
SECTION_END_RE = re.compile(r"^\*\*(Primary Qur|Primary Hadith|Relevant scholars|Supplementary|Practical assignments|Final assessment)")

# books/README.md section 2 core-textbook table rows: | A01 | Parent course | Title | 1 |
CORE_ROW_RE = re.compile(
    r"^\|\s*([A-E]\d{2})\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(\d+)\s*\|$"
)
# Pathway tables: YE has a Focus column, the others have Source course(s).
YE_ROW_RE = re.compile(r"^\|\s*(YE-\d{2})\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|$")
PATHWAY_ROW_RE = re.compile(r"^\|\s*((?:YE|GM|MT|YA|AF)-\d{2})\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|$")
COURSE_CODE_RE = re.compile(r"\b([A-E]\d{2})\b")

# YE-03 spec TOC rows: | اوّل | عنوان | بنیادی توجہ |
YE03_TOC_RE = re.compile(r"^\|\s*(\S+)\s*\|\s*(\S.*?)\s*\|\s*(\S.*?)\s*\|$")

YE03_SLUGS = [
    "arab-and-makkah",
    "birth-and-childhood",
    "youth-truthfulness-and-trust",
    "life-with-hazrat-khadijah",
    "cave-hira-and-first-revelation",
    "beginning-of-dawah",
    "trials-in-makkah-and-hijrah-to-abyssinia",
    "isra-miraj-and-call-to-madinah",
    "hijrah-to-madinah",
    "life-in-madinah",
    "shama-il-of-the-prophet",
    "opening-of-makkah-and-legacy",
]

# Young Explorers term placement, from the sequence note in books/README.md
# section 3 (Year One Term 1 YE-01; Term 2 YE-02; Term 3 YE-03; Term 4
# YE-04 and YE-05. Year Two Term 1 YE-06; Term 2 YE-07; Term 3 YE-08).
YE_TERM_PLACEMENT = {
    "YE-02": "Year One, Term Two",
    "YE-03": "Year One, Term Three",
    "YE-04": "Year One, Term Four",
    "YE-05": "Year One, Term Four",
    "YE-06": "Year Two, Term One",
    "YE-07": "Year Two, Term Two",
    "YE-08": "Year Two, Term Three",
}

PATHWAY_META = {
    "YE": ("Young Explorers", "young-explorers", "ages 7–10"),
    "GM": ("Growing Muslims", "growing-muslims", "ages 11–13"),
    "MT": ("Muslim Teens", "muslim-teens", "ages 14–17"),
    "YA": ("Young Adult Muslims", "young-adults", "ages 18–24"),
    "AF": ("Adult and Family Education", "adult-family", "adults and families"),
}

SKIP_CODES = {"A02-01", "YE-01"}  # real manuscripts already in the library


def slugify(text: str) -> str:
    """Lowercase kebab-case slug; strips punctuation and non-ASCII marks."""
    text = text.lower()
    text = text.replace("'", "").replace("\u2019", "").replace("\u2018", "")
    text = text.replace("\u066b", "")  # Arabic decimal separator, just in case
    cleaned = re.sub(r"[^a-z0-9]+", "-", text)
    return re.sub(r"-{2,}", "-", cleaned).strip("-")


def strip_list_period(title: str) -> str:
    """The catalogue writes list items as 'Belief in Allah.' — the trailing
    period is list punctuation, not part of the title (mechanical rule)."""
    return title[:-1].rstrip() if title.endswith(".") else title


def parse_catalogue() -> dict[str, dict]:
    """Per course: title, book_title, chapter list, volume recommendation."""
    courses: dict[str, dict] = {}
    current = None
    mode = None  # None | "chapters" | "volumes"
    for line in CATALOGUE.read_text(encoding="utf-8").splitlines():
        heading = COURSE_HEADING_RE.match(line)
        if heading:
            current = {
                "code": heading.group(1),
                "title": heading.group(2).strip(),
                "book_title": None,
                "chapters": [],
                "volumes": [],
            }
            courses[current["code"]] = current
            mode = None
            continue
        if current is None:
            continue
        book_title = BOOK_TITLE_RE.match(line)
        if book_title:
            current["book_title"] = book_title.group(1).strip()
            continue
        if CHAPTER_LIST_RE.match(line):
            mode = "chapters"
            continue
        if VOLUME_REC_RE.match(line):
            mode = "volumes"
            continue
        if mode == "chapters":
            numbered = NUMBERED_RE.match(line)
            if numbered:
                current["chapters"].append(strip_list_period(numbered.group(2)))
                continue
            if line.strip():
                mode = None  # any other non-empty line ends the list
            continue
        if mode == "volumes":
            item = VOLUME_ITEM_RE.match(line)
            if item:
                current["volumes"].append(strip_list_period(item.group(1)))
                continue
            if line.strip():
                mode = None  # any other non-empty line ends the list
            continue
    return courses


def parse_core_volume_counts() -> dict[str, int]:
    """Volume counts per course from the books/README.md section 2 tables."""
    counts: dict[str, int] = {}
    in_table = False
    for line in BOOKS_INDEX.read_text(encoding="utf-8").splitlines():
        row = CORE_ROW_RE.match(line)
        if row and row.group(2) != "Parent course":  # skip header row
            counts[row.group(1)] = int(row.group(4))
            in_table = True
        elif in_table and not line.startswith("|") and line.strip():
            in_table = False
    return counts


def parse_pathway_books() -> list[dict]:
    """The 59 pathway titles from books/README.md section 3 tables."""
    books: list[dict] = []
    current_pathway: str | None = None
    for line in BOOKS_INDEX.read_text(encoding="utf-8").splitlines():
        if line.startswith("### Young Explorers"):
            current_pathway = "YE"
            continue
        if line.startswith("### Growing Muslims"):
            current_pathway = "GM"
            continue
        if line.startswith("### Muslim Teens"):
            current_pathway = "MT"
            continue
        if line.startswith("### Young Adult Muslims"):
            current_pathway = "YA"
            continue
        if line.startswith("### Adult and Family Education"):
            current_pathway = "AF"
            continue
        if line.startswith("### ") or line.startswith("## "):
            current_pathway = None
            continue
        if current_pathway is None:
            continue
        row = PATHWAY_ROW_RE.match(line)
        if not row or row.group(2).startswith("Proposed") or row.group(2).startswith("Book"):
            continue
        code, title, third = row.group(1), row.group(2).strip(), row.group(3).strip()
        books.append(
            {
                "code": code,
                "title": title,
                # YE tables: focus text; GM/MT/YA/AF: source parent course(s)
                "mapping": third,
                "pathway": current_pathway,
            }
        )
    return books


def parse_ye03_toc() -> list[dict]:
    """The approved twelve-chapter TOC from the YE-03 specification."""
    chapters: list[dict] = []
    in_toc = False
    for line in YE03_SPEC.read_text(encoding="utf-8").splitlines():
        if line.startswith("## مجوزہ بارہ ابواب"):
            in_toc = True
            continue
        if in_toc:
            if line.startswith("## "):
                break
            row = YE03_TOC_RE.match(line)
            if not row:
                continue
            ordinal, title, _focus = row.group(1), row.group(2), row.group(3)
            if ordinal in ("باب", "---") or set(ordinal) <= {"-", " "}:
                continue
            chapters.append({"title": title})
    if len(chapters) != 12:
        sys.exit(f"YE-03 TOC parse error: expected 12 chapters, got {len(chapters)}")
    return [
        {
            "order": i + 1,
            "slug": YE03_SLUGS[i],
            "title": chapter["title"],
            "titleLang": "ur",
        }
        for i, chapter in enumerate(chapters)
    ]


def unique_slugs(chapters: list[dict]) -> list[dict]:
    seen: set[str] = set()
    for chapter in chapters:
        slug = chapter["slug"]
        if slug in seen:
            suffix = 2
            while f"{slug}-{suffix}" in seen:
                suffix += 1
            chapter["slug"] = f"{slug}-{suffix}"
        seen.add(chapter["slug"])
    return chapters


def build_core_books(catalogue: dict[str, dict], volume_counts: dict[str, int]) -> list[dict]:
    entries: list[dict] = []
    order = 10
    for code in sorted(catalogue):
        course = catalogue[code]
        volumes = volume_counts.get(code, 1)
        book_code = f"{code}-01" if volumes <= 1 else code
        if book_code in SKIP_CODES:
            continue
        chapters = unique_slugs(
            [
                {
                    "order": i + 1,
                    "slug": slugify(title),
                    "title": title,
                    "titleLang": "en",
                }
                for i, title in enumerate(course["chapters"])
            ]
        )
        volume_note = "; ".join(course["volumes"]) if course["volumes"] else None
        if volumes <= 1:
            summary = (
                f"Planned core textbook of course {code} from the Master Curriculum "
                f"Catalogue v1.0. The chapter list is the catalogue's complete "
                f"approved outline; the manuscript has not been written yet."
            )
            description = (
                f"{course['book_title']} is the planned single-volume core textbook "
                f"of course {code} — {course['title']}. This library entry is a "
                f"catalogue placeholder: the Urdu-first manuscript has not been "
                f"commissioned, so no chapters are readable yet. The chapter list "
                f"below carries the catalogue's approved outline verbatim; titles "
                f"may be refined when the manuscript is written and reviewed."
            )
        else:
            summary = (
                f"Planned core textbook of course {code} — planned as "
                f"{volumes} volumes ({volume_note}). The chapter list is the "
                f"course-level outline from the catalogue; no manuscript exists yet."
            )
            description = (
                f"{course['book_title']} is the planned core textbook of course "
                f"{code} — {course['title']} — with a recommended volume "
                f"architecture of {volumes} volumes: {volume_note}. This library "
                f"entry is a course-level catalogue placeholder: no manuscript has "
                f"been commissioned, and the catalogue does not assign chapters to "
                f"volumes, so the approved course outline is listed here while "
                f"chapter-to-volume boundaries await editorial planning."
            )
        entries.append(
            {
                "code": book_code,
                "slug": slugify(book_code),
                "title": course["book_title"],
                "titleLang": "en",
                "summary": summary,
                "description": description,
                "courseCode": code,
                "pathwayCode": None,
                "order": order,
                "chapters": chapters,
            }
        )
        order += 1
    return entries


def build_pathway_books(pathway_rows: list[dict]) -> list[dict]:
    entries: list[dict] = []
    order = 100
    for row in pathway_rows:
        code = row["code"]
        if code in SKIP_CODES:
            continue
        prefix = code.split("-")[0]
        pathway_name, _pathway_slug, audience = PATHWAY_META[prefix]
        mapping = row["mapping"]
        source_codes = COURSE_CODE_RE.findall(mapping)
        first_course = source_codes[0] if source_codes else None

        if code == "YE-03":
            chapters = parse_ye03_toc()
            # Count the manuscript chapters actually present in the owner's
            # workspace, so the honest status note never goes stale as the
            # owner drafts further chapters.
            ye03_dir = YE03_SPEC.parent / "chapters"
            drafted = sorted(
                f.name
                for f in ye03_dir.glob("CHAPTER-*.md")
                if f.is_file()
            )
            drafted_count = len(drafted)
            remaining = 12 - drafted_count
            if drafted_count > 0:
                drafted_note = (
                    f"chapters 1–{drafted_count} exist as first editorial drafts "
                    f"with separate answer keys in the manuscript workspace"
                )
                remaining_note = (
                    f"chapters {drafted_count + 1}–12 are not started"
                    if remaining > 0
                    else "the full first drafting pass is complete"
                )
                summary_draft_note = (
                    f"The book specification and twelve-chapter outline exist, and "
                    f"chapters 1–{drafted_count} are first editorial drafts in the "
                    f"manuscript workspace; they enter the reader after editorial "
                    f"checks."
                )
            else:
                drafted_note = "no chapter manuscript exists yet"
                remaining_note = "chapters 1–12 are not started"
                summary_draft_note = (
                    "The book specification and twelve-chapter outline exist; "
                    "no chapter manuscript has been drafted yet."
                )
            summary = (
                f"My Beloved Prophet Muhammad ﷺ — the planned Young Explorers "
                f"introductory Seerah book. {summary_draft_note} "
                f"No scholarly review has taken place yet."
            )
            description = (
                f"YE-03 (میرے محبوب نبی حضرت محمد ﷺ) introduces Young Explorers "
                f"(ages 7–10) to the blessed life of Prophet Muhammad ﷺ — his call, "
                f"the major events of his life, his mercy, truthfulness, "
                f"trustworthiness, worship, family conduct and beautiful character — "
                f"placed in Year One, Term Three of the pathway. The specification "
                f"and the twelve-chapter outline below are an approved editorial "
                f"proposal, not a finished curriculum: {drafted_note}, and "
                f"{remaining_note}. Nothing in this book has been verified against "
                f"printed editions or reviewed by qualified scholars. Course "
                f"mapping follows the documented working crosswalk to A07 (Seerah "
                f"and Shama'il)."
            )
        elif prefix == "YE":
            chapters = []
            placement = YE_TERM_PLACEMENT.get(code, "sequence to be confirmed")
            summary = (
                f"Planned {pathway_name} title from the age-based pathways "
                f"catalogue — focus: {mapping[0].lower() + mapping[1:]}. "
                f"No manuscript or chapter outline exists yet."
            )
            description = (
                f"{row['title']} is a proposed {pathway_name} ({audience}) textbook "
                f"listed in the age-based pathways catalogue for {placement}, with "
                f"the stated focus “{mapping}”. This library entry is a catalogue "
                f"placeholder: no specification, manuscript or chapter outline "
                f"exists yet, so nothing here is readable teaching material."
            )
        else:
            chapters = []
            summary = (
                f"Planned {pathway_name} title from the age-based pathways "
                f"catalogue, mapped to source parent course(s) {mapping}. "
                f"No manuscript or chapter outline exists yet."
            )
            description = (
                f"{row['title']} is a proposed {pathway_name} ({audience}) textbook "
                f"listed in the age-based pathways catalogue, mapped to source "
                f"parent course(s) {mapping}. This library entry is a catalogue "
                f"placeholder: no specification, manuscript or chapter outline "
                f"exists yet, so nothing here is readable teaching material."
            )

        entries.append(
            {
                "code": code,
                "slug": slugify(code),
                "title": row["title"],
                "titleLang": "en",
                "summary": summary,
                "description": description,
                "courseCode": first_course,
                "pathwayCode": prefix,
                "order": order,
                "chapters": chapters,
            }
        )
        order += 1
    return entries


def main() -> None:
    catalogue = parse_catalogue()
    volume_counts = parse_core_volume_counts()
    pathway_rows = parse_pathway_books()

    # ---- sanity checks ------------------------------------------------
    if len(catalogue) != 36:
        sys.exit(f"Catalogue parse error: expected 36 courses, got {len(catalogue)}")
    missing_chapters = [c for c, v in catalogue.items() if not v["chapters"]]
    if missing_chapters:
        sys.exit(f"Catalogue parse error: no chapter list for {missing_chapters}")
    missing_titles = [c for c, v in catalogue.items() if not v["book_title"]]
    if missing_titles:
        sys.exit(f"Catalogue parse error: no book title for {missing_titles}")
    if len(pathway_rows) != 59:
        sys.exit(f"Pathway parse error: expected 59 titles, got {len(pathway_rows)}")

    core = build_core_books(catalogue, volume_counts)
    pathway = build_pathway_books(pathway_rows)
    entries = core + pathway

    ye03 = next(e for e in entries if e["code"] == "YE-03")
    ye03["title"] = "میرے محبوب نبی حضرت محمد ﷺ"
    ye03["titleLang"] = "ur"
    # Documented working crosswalk (books/README.md section 6.2): Seerah and
    # Shama'il belongs to parent course A07 in the Master Curriculum
    # Catalogue; the legacy A05 mapping is a preserved conflict awaiting the
    # curriculum owner's decision.
    ye03["courseCode"] = "A07"

    codes = [e["code"] for e in entries]
    if len(codes) != len(set(codes)):
        sys.exit("Duplicate book codes generated")
    bad_slugs = [
        c["slug"]
        for e in entries
        for c in e["chapters"]
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", c["slug"]) or len(c["slug"]) > 120
    ]
    if bad_slugs:
        sys.exit(f"Invalid chapter slugs: {bad_slugs}")

    total_chapters = sum(len(e["chapters"]) for e in entries)
    multi = [e["code"] for e in core if "-" not in e["code"]]

    # ---- report --------------------------------------------------------
    print(f"Core textbook placeholders:  {len(core)} (multi-volume course-level: {multi})")
    print(f"Pathway placeholders:        {len(pathway)}")
    print(f"Planned chapter rows:        {total_chapters}")
    for e in entries:
        marker = "UR " if e["titleLang"] == "ur" else "en "
        print(
            f"  {marker}{e['code']:<7} order={e['order']:<4} "
            f"course={e['courseCode'] or '—':<4} pathway={e['pathwayCode'] or '—':<3} "
            f"chapters={len(e['chapters'])}"
        )

    header = f"""/**
 * Planned-books placeholder catalogue — generated file, do not edit by hand.
 * Generated by scripts/extract-planned-books-seed.py from the preserved
 * planning documents:
 *   - books/README.md (Books & Manuscript Catalogue v1.0, owner-audited):
 *     the 36 parent courses with planned core-textbook titles and volume
 *     counts, and the five pathway book tables (59 titles).
 *   - curriculum/catalogue/MASTER_CURRICULUM_CATALOGUE_v1.0.md: per course
 *     the planned core-textbook title, the complete chapter list and the
 *     volume recommendation.
 *   - curriculum/textbooks/YE-03-.../BOOK_SPECIFICATION_AND_PROPOSED_TOC_
 *     v1.0.md: the approved twelve-chapter TOC (Urdu titles) for YE-03.
 *
 * Placeholder policy (books/README.md section 8 — "a planned title is not a
 * manuscript"): every entry below is a PLANNED catalogue row. Chapters exist
 * only where an approved outline exists — the catalogue's per-course chapter
 * lists and YE-03's TOC. No lessons, blocks or religious content are seeded.
 * Summaries and descriptions are structural status notes, not educational
 * content.
 *
 * Code conventions (documented in books/README.md):
 *   - Single-volume core textbook: <COURSE>-01 (upgrades in place when a
 *     manuscript sync arrives, like A02-01).
 *   - Multi-volume core textbook:  <COURSE> course-level placeholder (the
 *     catalogue assigns no chapters to volumes; future real volumes take
 *     <COURSE>-01..NN so codes never collide).
 *   - Pathway editions:           <PATHWAY-ID>, matching the existing YE-01.
 *   - A02 and YE-01 are skipped: real manuscripts already exist.
 *
 * Total: {len(entries)} planned books ({len(core)} core textbooks +
 * {len(pathway)} pathway editions) carrying {total_chapters} planned
 * chapter rows.
 */

export interface PlannedChapterSeed {{
  order: number;
  slug: string;
  title: string;
  titleLang: "ur" | "en";
}}

export interface PlannedBookSeed {{
  code: string;
  slug: string;
  title: string;
  titleLang: "ur" | "en";
  summary: string;
  description: string;
  /** Owning parent course, when the planning documents state one. */
  courseCode: string | null;
  /** Owning learning pathway, for pathway editions. */
  pathwayCode: string | null;
  order: number;
  chapters: PlannedChapterSeed[];
}}

export const plannedBooks: PlannedBookSeed[] = {json.dumps(entries, ensure_ascii=False, indent=2)};
"""

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(header, encoding="utf-8")
    print(f"Wrote {OUT_FILE.relative_to(REPO)}")


if __name__ == "__main__":
    main()
