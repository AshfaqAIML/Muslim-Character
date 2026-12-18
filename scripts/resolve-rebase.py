#!/usr/bin/env python3
"""Resolve rebase conflicts for the architecture push (kept out of the repo tree)."""
import re
import sys


def resolve_a03_readme() -> None:
    path = "courses/A03-UNDERSTANDING-ISLAM/README.md"
    src = open(path).read()
    m = re.search(r"<<<<<<< HEAD\n(.*?)\n=======\n(.*?)\n>>>>>>> [^\n]*\n", src, re.S)
    if not m:
        sys.exit("A03 README: no conflict block found")
    owner = m.group(1)
    arch_section = """
## Architecture documents (planning)

This workspace also carries the A03 course-and-book architecture (planning documents only):

- [Course architecture](COURSE-ARCHITECTURE_v1.0.md) — identity, parts, volumes, sources, pathways, overlaps
- [Volume I specification and proposed TOC](books/VOLUME-01/BOOK-SPECIFICATION-AND-TOC_v1.0.md)
- [Chapter outlines](books/VOLUME-01/chapter-outlines/) — one blueprint per planned chapter (1–12), following the master template
"""
    open(path, "w").write(owner + "\n" + arch_section)
    print("resolved: A03 README (owner content + architecture links)")


def resolve_courses_readme() -> None:
    path = "courses/README.md"
    src = open(path).read()
    m = re.search(r"<<<<<<< HEAD\n(.*?)\n=======\n(.*?)\n>>>>>>> [^\n]*\n", src, re.S)
    if not m:
        sys.exit("courses/README.md: no conflict block found")
    head_rows = m.group(1).split("\n")
    ours_rows = m.group(2).split("\n")
    # Owner's A03 row (current: chapters 1-3) + our architecture rows for A04-A06
    a03_row = next(r for r in head_rows if r.startswith("| A03 |"))
    rest = [r for r in ours_rows if not r.startswith("| A03 |") and r.startswith("|")]
    merged = [a03_row] + rest
    open(path, "w").write(src[: m.start()] + "\n".join(merged) + "\n" + src[m.end():])
    print("resolved: courses/README.md table (owner A03 row + architecture rows)")


if __name__ == "__main__":
    which = sys.argv[1] if len(sys.argv) > 1 else ""
    if which == "a03":
        resolve_a03_readme()
    elif which == "courses":
        resolve_courses_readme()
    else:
        print("usage: resolve-rebase.py [a03|courses]")
