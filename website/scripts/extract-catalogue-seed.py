#!/usr/bin/env python3
"""
Extract the 36-course catalogue seed data from the preserved project source
documents and emit a deterministic TypeScript data file.

Sources (never modified):
  - progress-status/01-curriculum-architecture/catalogue/MASTER_CURRICULUM_CATALOGUE_v1.0.md (Prompt 3 response)
    -> Part VI "Master Curriculum Catalogue" central course index: the
       canonical course titles ("These IDs must remain permanent...").
    -> Course sections: descriptions, educational objectives, academic
       levels, target ages, school assignment (code prefix A-E).
  - progress-status/01-curriculum-architecture/pathways/AGE_BASED_ISLAMIC_LEARNING_PATHWAYS_v1.0.md
       Part XIII "Curriculum-to-Pathway Mapping" (Prompt 4 response)
    -> course x pathway mapping (Intro/Core/Advanced/Specialist/Optional vs -).

Policy (progress-status/00-project-foundation/platform/CONTENT_ARCHITECTURE.md section 3): the 36 courses are seeded as
PLANNED entries - the approved catalogue structure, never invented content.
No chapters, lessons or books are created by this extraction.

Difficulty is derived from the catalogue's academic level by a documented
mechanical rule: the entry level of the course (Foundation -> beginner,
Intermediate -> intermediate, Advanced -> advanced).

Output: prisma/seed-data/catalogue.ts (committed; regenerate with
  python3 scripts/extract-catalogue-seed.py )
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOGUE = ROOT / "curriculum" / "catalogue" / "MASTER_CURRICULUM_CATALOGUE_v1.0.md"
PATHWAYS = ROOT / "curriculum" / "pathways" / "AGE_BASED_ISLAMIC_LEARNING_PATHWAYS_v1.0.md"
OUT = ROOT / "prisma" / "seed-data" / "catalogue.ts"

HEADING_RE = re.compile(r"^## \*\*([A-E]\d{2}) — (.+?)\*\*$")
FIELD_ROW_RE = re.compile(
    r"^\|\s*(Academic level|Target age|Prerequisites|Primary discipline)\s*\|\s*(.+?)\s*\|$"
)
OBJECTIVES_RE = re.compile(r"^\*\*Educational objectives:\*\*\s*(.*)$")
DESC_RE = re.compile(r"^\*\*Course description:\*\*\s*(.*)$")
INDEX_ROW_RE = re.compile(r"^\|\s*([A-E])\s*\|\s*([A-E]\d{2})\s*\|\s*(.+?)\s*\|\s*\d+\s*\|$")

# Pathway matrix columns (Prompt 4, Part XIII header):
#   | Core course | YE | GM | MT | YA | Adult |
PATHWAY_COLUMNS = ["YE", "GM", "MT", "YA", "AF"]
PATHWAY_SLUGS = {
    "YE": "young-explorers",
    "GM": "growing-muslims",
    "MT": "muslim-teens",
    "YA": "young-adults",
    "AF": "adult-family",
}
SEPARATOR_CELL = re.compile(r"^-+$")


def slugify(text: str) -> str:
    """Lowercase kebab-case slug; strips punctuation and non-ASCII marks."""
    text = text.lower()
    text = text.replace("'", "").replace("\u2019", "").replace("\u2018", "")
    cleaned = re.sub(r"[^a-z0-9]+", "-", text)
    return re.sub(r"-{2,}", "-", cleaned).strip("-")


def derive_difficulty(academic_level: str) -> str:
    """Documented mechanical rule: the course's entry level."""
    if academic_level.startswith("Foundation"):
        return "beginner"
    if academic_level.startswith("Intermediate"):
        return "intermediate"
    if academic_level.startswith("Advanced"):
        return "advanced"
    raise ValueError(f"Unrecognised academic level: {academic_level!r}")


def parse_catalogue() -> list[dict]:
    """First pass: headings, spec-table fields and educational objectives."""
    lines = CATALOGUE.read_text(encoding="utf-8").splitlines()
    courses: list[dict] = []
    current: dict | None = None

    for line in lines:
        heading = HEADING_RE.match(line)
        if heading:
            current = {
                "code": heading.group(1),
                "academicLevel": "",
                "targetAge": "",
                "prerequisites": "",
                "discipline": "",
                "objectives": [],
            }
            courses.append(current)
            continue

        if current is None:
            continue

        field = FIELD_ROW_RE.match(line)
        if field:
            key = {
                "Academic level": "academicLevel",
                "Target age": "targetAge",
                "Prerequisites": "prerequisites",
                "Primary discipline": "discipline",
            }[field.group(1)]
            current[key] = field.group(2).strip()
            continue

        obj = OBJECTIVES_RE.match(line)
        if obj:
            raw = obj.group(1).strip()
            current["objectives"] = [p.strip() for p in raw.split(";") if p.strip()]

    return courses


def parse_central_index() -> dict[str, str]:
    """
    Part VI "Master Curriculum Catalogue" — the central course index whose
    IDs and titles "must remain permanent across future textbooks, lesson
    plans, assessments and the digital learning platform". Its titles are
    the canonical course names (unique across all 36 courses).
    """
    lines = CATALOGUE.read_text(encoding="utf-8").splitlines()
    titles: dict[str, str] = {}
    in_index = False
    for line in lines:
        if line.startswith("# **Part VI — Master Curriculum Catalogue**"):
            in_index = True
            continue
        if in_index:
            if line.startswith("# **"):
                break  # next part begins
            row = INDEX_ROW_RE.match(line)
            if row:
                code, title = row.group(2), row.group(3).strip()
                if title and not title.startswith("**"):
                    titles[code] = title
    return titles


def parse_descriptions() -> dict[str, list[str]]:
    """Second pass: course descriptions (one or more paragraphs each)."""
    lines = CATALOGUE.read_text(encoding="utf-8").splitlines()
    descriptions: dict[str, list[str]] = {}
    current_code = None
    mode = None  # None | "desc" | "desc_gap"
    paragraphs: list[str] = []

    def flush():
        if current_code and paragraphs:
            descriptions[current_code] = list(paragraphs)

    for line in lines:
        heading = HEADING_RE.match(line)
        if heading:
            flush()
            current_code = heading.group(1)
            paragraphs = []
            mode = None
            continue
        if current_code is None:
            continue

        desc = DESC_RE.match(line)
        if desc:
            mode = "desc"
            first = desc.group(1).strip()
            paragraphs = [first] if first else []
            continue

        if mode in ("desc", "desc_gap"):
            if line.strip() == "":
                mode = "desc_gap"
                continue
            if line.startswith("**") or line.startswith("#") or line.startswith("|"):
                flush()
                mode = None
                paragraphs = []
                continue
            paragraphs.append(line.strip())
            mode = "desc"

    flush()
    return descriptions


def parse_pathway_matrix() -> dict[str, list[str]]:
    """Part XIII of the Prompt 4 response: course x pathway mapping."""
    lines = PATHWAYS.read_text(encoding="utf-8").splitlines()
    mapping: dict[str, list[str]] = {}
    in_matrix = False
    for line in lines:
        if line.startswith("| Core course"):
            in_matrix = True
            continue
        if not in_matrix:
            continue
        if not line.startswith("|"):
            break  # matrix ended (Legend: follows)
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) != 6:
            break
        if all(SEPARATOR_CELL.fullmatch(c) for c in cells):
            continue  # markdown separator row
        code = cells[0].split()[0]
        if not re.fullmatch(r"[A-E]\d{2}", code):
            break
        pathways = [
            PATHWAY_COLUMNS[i]
            for i, cell in enumerate(cells[1:])
            if cell not in ("—", "-", "")
        ]
        mapping[code] = pathways
    return mapping


def main() -> None:
    courses = parse_catalogue()
    descriptions = parse_descriptions()
    canonical_titles = parse_central_index()
    matrix = parse_pathway_matrix()

    # ---- Validation -------------------------------------------------------
    errors: list[str] = []
    if len(courses) != 36:
        errors.append(f"expected 36 courses, found {len(courses)}")
    if len(canonical_titles) != 36:
        errors.append(f"expected 36 central-index titles, found {len(canonical_titles)}")
    codes = [c["code"] for c in courses]
    if len(set(codes)) != len(codes):
        errors.append("duplicate course codes")
    if set(codes) != set(canonical_titles.keys()):
        errors.append(
            f"central index code mismatch: "
            f"sections-only={sorted(set(codes) - set(canonical_titles.keys()))}, "
            f"index-only={sorted(set(canonical_titles.keys()) - set(codes))}"
        )
    if set(codes) != set(matrix.keys()):
        errors.append(
            f"catalogue/matrix code mismatch: "
            f"catalogue-only={sorted(set(codes) - set(matrix.keys()))}, "
            f"matrix-only={sorted(set(matrix.keys()) - set(codes))}"
        )
    canonical_values = list(canonical_titles.values())
    if len(set(canonical_values)) != len(canonical_values):
        duplicates = sorted({t for t in canonical_values if canonical_values.count(t) > 1})
        errors.append(f"canonical titles not unique: {duplicates}")
    missing_desc = [c for c in codes if c not in descriptions]
    if missing_desc:
        errors.append(f"missing descriptions: {missing_desc}")

    school_counts: dict[str, int] = {}
    seen_slugs: dict[str, str] = {}
    for c in courses:
        c["title"] = canonical_titles[c["code"]]
        school = c["code"][0]
        school_counts[school] = school_counts.get(school, 0) + 1
        c["schoolCode"] = school
        c["slug"] = f"{c['code'].lower()}-{slugify(c['title'])}"
        if not c["slug"] or len(c["slug"]) > 120:
            errors.append(f"{c['code']}: bad slug {c['slug']!r}")
        if c["slug"] in seen_slugs:
            errors.append(
                f"slug collision {c['slug']}: {seen_slugs[c['slug']]} and {c['code']}"
            )
        seen_slugs[c["slug"]] = c["code"]
        if not c["objectives"]:
            errors.append(f"{c['code']}: missing educational objectives")
        if not c["targetAge"]:
            errors.append(f"{c['code']}: missing target age")
        if not c["academicLevel"]:
            errors.append(f"{c['code']}: missing academic level")
        c["difficulty"] = derive_difficulty(c["academicLevel"])

    # Preserve the existing seeded A01 slug exactly.
    if seen_slugs.get("a01-knowing-allah") != "A01":
        errors.append(f"A01 slug drifted: {seen_slugs.get('a01-knowing-allah')}")

    if errors:
        for e in errors:
            print(f"ERROR: {e}", file=sys.stderr)
        sys.exit(1)

    # Per-school display order (1-based, in catalogue sequence).
    counters: dict[str, int] = {}
    for c in courses:
        counters[c["schoolCode"]] = counters.get(c["schoolCode"], 0) + 1
        c["order"] = counters[c["schoolCode"]]

    # ---- Emit TypeScript --------------------------------------------------
    entries = []
    for c in courses:
        paragraphs = descriptions[c["code"]]
        entry = {
            "code": c["code"],
            "slug": c["slug"],
            "title": c["title"],
            "summary": paragraphs[0],
            "description": "\n\n".join(paragraphs),
            "objectives": c["objectives"],
            "difficulty": c["difficulty"],
            "targetAgeNote": c["targetAge"],
            "schoolCode": c["schoolCode"],
            "primaryLanguageId": "ur",
            "pathwaySlugs": [PATHWAY_SLUGS[p] for p in matrix[c["code"]]],
            "order": c["order"],
        }
        entries.append(entry)

    header = f"""/**
 * Catalogue seed data — the 36 planned courses of the programme.
 *
 * GENERATED FILE — do not edit by hand.
 * Generated by scripts/extract-catalogue-seed.py from the preserved project
 * source documents:
 *   - progress-status/01-curriculum-architecture/catalogue/MASTER_CURRICULUM_CATALOGUE_v1.0.md (Prompt 3
 *     response): Part VI central course index supplies the canonical titles
 *     ("These IDs must remain permanent"); the course sections supply
 *     descriptions, educational objectives, academic levels and target ages.
 *   - progress-status/01-curriculum-architecture/pathways/AGE_BASED_ISLAMIC_LEARNING_PATHWAYS_v1.0.md
 *     (Prompt 4 response), Part XIII Curriculum-to-Pathway Mapping:
 *     course-to-pathway assignments.
 *
 * Policies applied (see progress-status/00-project-foundation/platform/CONTENT_ARCHITECTURE.md section 3):
 *   - Every course is a PLANNED entry: approved catalogue structure only.
 *     No chapters, lessons or religious content are seeded here.
 *   - `difficulty` is derived from the catalogue's academic level by the
 *     documented rule: entry level of the course (Foundation -> beginner,
 *     Intermediate -> intermediate, Advanced -> advanced).
 *   - `primaryLanguageId` is "ur" for every course because the catalogue
 *     states Urdu is the primary language of publication.
 *   - Text is taken verbatim from the source documents; objectives are split
 *     on semicolons without rewording.
 *
 * Total: {len(entries)} courses ({", ".join(f"{k}={v}" for k, v in sorted(school_counts.items()))}).
 */

export interface CatalogueCourseSeed {{
  code: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  objectives: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  targetAgeNote: string;
  schoolCode: string;
  primaryLanguageId: "ur";
  pathwaySlugs: string[];
  order: number;
}}

export const catalogueCourses: CatalogueCourseSeed[] = {json.dumps(entries, ensure_ascii=False, indent=2)};
"""

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(header, encoding="utf-8")
    print(f"Wrote {OUT.relative_to(ROOT)} — {len(entries)} courses")
    for c in entries:
        print(
            f"  {c['code']}  {c['slug']:<44} {c['difficulty']:<13} pathways={len(c['pathwaySlugs'])}"
        )


if __name__ == "__main__":
    main()
