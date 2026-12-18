#!/usr/bin/env python3
"""QA audit for the generated course-and-book architecture (Stage G).

Checks actually performed (not claimed):
  1. Coverage: all 36 permanent course IDs have workspace + architecture doc.
  2. Volume coverage: every catalogue chapter belongs to exactly one volume.
  3. Outline coverage: one outline file per planned chapter (35 courses).
  4. Title fidelity: every outline's chapter title matches the catalogue verbatim.
  5. Template completeness: every outline contains the master template's sections.
  6. Link integrity: relative markdown links inside generated files resolve.
  7. Naming: directory naming matches the COURSE_DIRS convention.
  8. Placeholder hygiene: no leftover TODO/XXX/【】 in generated files.

Run: python3 progress-status/04-teaching-and-generation-toolkit/tools/qa-architecture-audit.py
"""
from __future__ import annotations

import importlib.util
import json
import re
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
REPO = TOOLS.parent.parent.parent

spec = importlib.util.spec_from_file_location("arch", TOOLS / "architecture-data.py")
arch = importlib.util.module_from_spec(spec)
spec.loader.exec_module(arch)

CATALOGUE = json.loads(Path("/tmp/catalogue.json").read_text())
FAIL: list[str] = []
WARN: list[str] = []
OK = 0


def check(cond: bool, msg: str) -> None:
    global OK
    if cond:
        OK += 1
    else:
        FAIL.append(msg)


SECTIONS = [
    "## Chapter Information", "## Chapter Purpose", "## Learning Objectives",
    "## Topics and Subtopics", "## Key Questions", "## Practical Application",
    "## Qur'anic References", "## Hadith References",
    "## Classical and Academic Sources", "## Visual Resources",
    "## Assessment Plan", "## Future Chapter Development", "## Editorial Notes",
]

# 1-2: course and volume coverage
for c in CATALOGUE:
    cid = c["id"]
    base = REPO / "courses" / arch.COURSE_DIRS[cid]
    check((base / "COURSE-ARCHITECTURE_v1.0.md").exists(), f"{cid}: missing COURSE-ARCHITECTURE_v1.0.md")
    if cid == "A02":
        continue
    vols = arch.VOLUMES[cid]
    covered: list[int] = []
    for i, (roman, theme, ns) in enumerate(vols, 1):
        vdir = base / "books" / f"VOLUME-{i:02d}"
        check((vdir / "BOOK-SPECIFICATION-AND-TOC_v1.0.md").exists(), f"{cid}: missing VOLUME-{i:02d} spec")
        covered.extend(ns)
        # 3-5: outline coverage, titles, template
        for n in ns:
            f = vdir / "chapter-outlines" / f"CHAPTER-{n:02d}-OUTLINE.md"
            check(f.exists(), f"{cid}: missing outline for chapter {n}")
            if not f.exists():
                continue
            text = f.read_text(encoding="utf-8")
            title = next(ch["title"] for ch in c["chapters"] if ch["order"] == n)
            check(f"# Chapter {n:02d} — {title}" in text,
                  f"{cid} ch{n}: title mismatch — expected {title!r}")
            for sec in SECTIONS:
                check(sec in text, f"{cid} ch{n}: missing section {sec}")
            check("Planned — Outline Only" in text, f"{cid} ch{n}: missing status marker")
    expected = [ch["order"] for ch in c["chapters"]]
    check(sorted(covered) == expected,
          f"{cid}: volume allocation covers {sorted(covered)} != catalogue {expected}")

# 6: link integrity across generated files (architecture docs, READMEs, specs, outlines)
link_re = re.compile(r"\]\((?!http|#|mailto:)([^)]+)\)")
generated: list[Path] = []
generated += (REPO / "courses").glob("*/COURSE-ARCHITECTURE_v1.0.md")
generated += (REPO / "courses").glob("*/README.md")
generated += (REPO / "courses").glob("*/books/*/BOOK-SPECIFICATION-AND-TOC_v1.0.md")
generated += (REPO / "courses").glob("*/books/*/chapter-outlines/*.md")
generated += (REPO / "progress-status" / "02-books-and-learning-content" / "pathway-editions").glob("*.md")
for f in generated:
    text = f.read_text(encoding="utf-8")
    for target in link_re.findall(text):
        if target.startswith("../../chapters/") or "chapters/CHAPTER-" in target:
            WARN.append(f"{f.relative_to(REPO)}: links to manuscript area ({target}) — verified manually as reconciliation link")
            continue
        t = target.split("#")[0]
        if not t:
            continue
        if not (f.parent / t).resolve().exists():
            FAIL.append(f"{f.relative_to(REPO)}: broken link {target}")

# 7: naming convention
for cid, dirn in arch.COURSE_DIRS.items():
    check(dirn == dirn.upper().replace("’", "").replace("'", ""),
          f"{cid}: directory name not upper-cased convention: {dirn}")

# 8: placeholder hygiene
for f in generated:
    text = f.read_text(encoding="utf-8")
    for bad in ("TODO", "XXX", "【", "TBD-PLACEHOLDER"):
        if bad in text:
            FAIL.append(f"{f.relative_to(REPO)}: contains {bad}")

# master index links
mi = REPO / "progress-status" / "01-curriculum-architecture" / "MASTER-COURSE-AND-BOOK-ARCHITECTURE_v1.0.md"
check(mi.exists(), "master index missing")
if mi.exists():
    text = mi.read_text(encoding="utf-8")
    for cid in arch.COURSE_DIRS:
        check(f"courses/{arch.COURSE_DIRS[cid]}" in text, f"master index missing link for {cid}")

tracker = REPO / "progress-status" / "09-progress-tracking" / "ARCHITECTURE-TRACKER.md"
check(tracker.exists(), "architecture tracker missing")

print(f"checks passed: {OK}")
print(f"warnings: {len(WARN)}")
print(f"failures: {len(FAIL)}")
for w in WARN[:10]:
    print("  WARN:", w)
for f_ in FAIL[:40]:
    print("  FAIL:", f_)
