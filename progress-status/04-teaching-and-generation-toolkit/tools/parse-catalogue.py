#!/usr/bin/env python3
"""Parse the Master Curriculum Catalogue v1.0 into structured JSON.

Read-only extraction of the authoritative course data (never modifies the
catalogue). Output: /tmp/catalogue.json used by the architecture generator.

Run from repo root: python3 progress-status/04-teaching-and-generation-toolkit/tools/parse-catalogue.py
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent.parent
CATALOGUE = (
    REPO / "progress-status" / "01-curriculum-architecture" / "catalogue"
    / "MASTER_CURRICULUM_CATALOGUE_v1.0.md"
)

COURSE_RE = re.compile(r"^## \*\*([A-E]\d{2}) — (.+?)\*\*\s*$")
BOOK_TITLE_RE = re.compile(r"^\*\*Book title:\*\* \*(.+?)\*\s*$")
FIELD_RE = re.compile(r"^\| (.+?)\s+\| (.+?)\s*\|\s*$")
LABEL_RE = re.compile(r"^\*\*(.+?):\*\*\s*(.*)$")
CHAPTER_ITEM_RE = re.compile(r"^(\d+)\.\s+(.+?)\s*$")

SCHOOL_OF = {
    "A": "A — Foundations of Islam and Muslim Identity",
    "B": "B — Character, Spirituality and Personal Development",
    "C": "C — The Muslim Family and Relationships",
    "D": "D — Islam and the Modern World",
    "E": "E — Islamic Civilisation, Leadership and the Future",
}


def parse() -> list[dict]:
    courses: list[dict] = []
    cur: dict | None = None
    mode = None  # None | "chapters" | "assignments"
    for raw in CATALOGUE.read_text(encoding="utf-8").splitlines():
        line = raw.rstrip()
        m = COURSE_RE.match(line)
        if m:
            cur = {
                "id": m.group(1),
                "courseTitle": m.group(2).strip(),
                "school": SCHOOL_OF[m.group(1)[0]],
                "fields": {},
                "description": "",
                "objectives": "",
                "outcomes": "",
                "chapters": [],
                "quran": "",
                "hadith": "",
                "scholars": "",
                "supplementary": "",
                "assignments": [],
                "assessment": "",
            }
            courses.append(cur)
            mode = None
            continue
        if cur is None:
            continue
        if line.startswith("## **") or line.startswith("# "):
            # next section (e.g. pathway part) — close current course
            cur = None
            mode = None
            continue
        m = BOOK_TITLE_RE.match(line)
        if m:
            cur["bookTitle"] = m.group(1).strip()
            continue
        m = FIELD_RE.match(line)
        if m and m.group(1).strip() != "Field":
            cur["fields"][m.group(1).strip()] = m.group(2).strip()
            continue
        m = LABEL_RE.match(line)
        if m:
            label, rest = m.group(1).strip(), m.group(2).strip()
            key = {
                "Course description": "description",
                "Educational objectives": "objectives",
                "Learning outcomes": "outcomes",
                "Complete chapter list": "_chapters",
                "Primary Qur'anic references": "quran",
                "Primary Hadith references": "hadith",
                "Relevant scholars": "scholars",
                "Supplementary reading": "supplementary",
                "Practical assignments": "_assignments",
                "Final assessment": "assessment",
            }.get(label)
            if key == "_chapters":
                mode = "chapters"
                continue
            if key == "_assignments":
                mode = "assignments"
                continue
            if key:
                cur[key] = rest
                mode = None
                continue
        if mode == "chapters":
            m = CHAPTER_ITEM_RE.match(line)
            if m:
                cur["chapters"].append(
                    {"order": int(m.group(1)), "title": m.group(2).strip()}
                )
            elif line.strip() and not line.startswith("   "):
                mode = None
        elif mode == "assignments":
            s = line.strip()
            if s.startswith("- "):
                cur["assignments"].append(s[2:].strip())
            elif s and not s.startswith("-"):
                mode = None
    return courses


def main() -> None:
    courses = parse()
    bad = [c["id"] for c in courses if not c.get("chapters")]
    if bad:
        print(f"FAIL: courses without chapters: {bad}", file=sys.stderr)
        sys.exit(1)
    expected = [f"{s}{n:02d}" for s, cnt in
                (("A", 8), ("B", 6), ("C", 7), ("D", 8), ("E", 7))
                for n in range(1, cnt + 1)]
    got = [c["id"] for c in courses]
    if got != expected:
        print(f"FAIL: course IDs {got} != expected {expected}", file=sys.stderr)
        sys.exit(1)
    total_ch = sum(len(c["chapters"]) for c in courses)
    out = Path("/tmp/catalogue.json")
    out.write_text(json.dumps(courses, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"OK: {len(courses)} courses, {total_ch} chapters -> {out}")
    for c in courses:
        print(f"  {c['id']}: {len(c['chapters'])} ch — {c['courseTitle'][:60]}")


if __name__ == "__main__":
    main()
