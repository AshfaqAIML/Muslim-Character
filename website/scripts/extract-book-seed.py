#!/usr/bin/env python3
"""
extract-book-seed.py — convert the preserved A02 textbook chapters into
structured seed data for the digital library (Phase 7).

Source of truth (never modified, never invented):
  curriculum/textbooks/A02-FOUNDATIONS-IMAN/chapters/CHAPTER-01…09.md
  (editorial drafts pushed by the curriculum owner; every chapter carries
  its own status and reference notes)

Output:
  prisma/seed-data/a02-book.ts — the book record, 9 DRAFT chapters with
  verbatim content blocks, and the 3 PLANNED catalogue entries (10–12)
  taken from the approved 12-chapter sequence in the A02 README.

Conversion rules (verbatim-preserving):
  - Chapter H1                      → Chapter.title
  - Front-matter labels             → summary (بنیادی موضوع) only; the rest
                                      is book-level metadata already in the DB
  - "اس باب میں ہم کیا سیکھیں گے؟"  → learning_objectives block
  - ## / ### headings               → heading blocks (level 2 / 3)
  - Whole-line bold Arabic          → arabic_text block
  - "**حوالہ:** …"                  → reference_citation (inline citation)
  - Bold-labelled explanatory notes → paragraph (label text kept verbatim)
  - Tables                          → table blocks (dir rtl);
                                      "اہم اصطلاحات/اہم الفاظ" tables →
                                      vocabulary blocks
  - "سرگرمی N: …" (###)             → activity blocks (instructions verbatim)
  - References-section numbered
    items (+URL/+حیثیت sub-lines)   → reference_citation blocks
  - Lists / remaining paragraphs    → paragraph blocks

Run from website/:  python3 ../scripts/extract-book-seed.py
(adjust path below if run from the repository root)
"""

from __future__ import annotations

import json
import re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent      # …/Muslim-Character
CHAPTERS_DIR = (
    REPO
    / "curriculum"
    / "textbooks"
    / "A02-FOUNDATIONS-OF-IMAN"
    / "chapters"
)
OUT_FILE = REPO / "website" / "prisma" / "seed-data" / "a02-book.ts"

ARABIC_RE = re.compile(r"[\u0600-\u06FF]")
BOLD_LINE_RE = re.compile(r"^\*\*(.+?)\*\*$")
BOLD_LABEL_RE = re.compile(r"^\*\*([^*]+?):\*\*\s*(.*)$")
HEADING_RE = re.compile(r"^(#{1,4})\s+(.*)$")
BULLET_RE = re.compile(r"^\s*[-*]\s+(.*)$")
NUMBERED_RE = re.compile(r"^\s*(\d+)[.)]\s+(.*)$")
URL_RE = re.compile(r"^https?://\S+$")
TABLE_ROW_RE = re.compile(r"^\s*\|(.+)\|\s*$")
TABLE_SEP_RE = re.compile(r"^\s*\|[\s:|-]+\|\s*$")

OBJECTIVES_TITLE = "اس باب میں ہم کیا سیکھیں گے؟"
VOCAB_TITLES = {"اہم اصطلاحات", "اہم الفاظ"}
ACTIVITY_RE = re.compile(r"^سرگرمی\s*\d+\s*:")

# WPM for fluent Urdu Nastaliq reading (deliberately conservative).
READING_WPM = 120


def is_arabic(text: str) -> bool:
    arabic = len(ARABIC_RE.findall(text))
    return arabic > 0 and arabic / max(len(text), 1) > 0.35


def strip_md(text: str) -> str:
    """Remove markdown emphasis markers, keeping the words verbatim."""
    return (
        text.replace("**", "")
        .replace("__", "")
        .replace("*", "")
        .strip()
    )


def parse_table_row(line: str) -> list[str]:
    return [c.strip() for c in line.strip().strip("|").split("|")]


def parse_chapter(path: Path) -> dict:
    lines = path.read_text(encoding="utf-8").splitlines()

    title = None
    summary = None
    blocks: list[dict] = []

    i = 0
    # -- front matter: until the H1 is found, then bold labels until first ##
    while i < len(lines) and not lines[i].startswith("# "):
        i += 1
    if i >= len(lines):
        raise ValueError(f"{path.name}: no H1 title")
    title = strip_md(lines[i][2:])
    i += 1

    while i < len(lines) and not lines[i].startswith("##"):
        m = BOLD_LABEL_RE.match(lines[i])
        if m and m.group(1).strip() == "بنیادی موضوع":
            summary = strip_md(m.group(2)) or None
        i += 1

    # -- body
    in_references = False

    def flush_paragraph(buf: list[str]) -> None:
        text = strip_md(" ".join(buf))
        if text:
            blocks.append({"type": "paragraph", "data": {"text": text, "language": "ur"}})
        buf.clear()

    para_buf: list[str] = []

    def objectives_from(idx: int) -> tuple[dict, int]:
        items = []
        while idx < len(lines):
            line = lines[idx]
            if line.startswith("#"):
                break
            m = BULLET_RE.match(line)
            if m:
                items.append(strip_md(m.group(1)))
            idx += 1
        return (
            {"type": "learning_objectives", "data": {"items": items}},
            idx,
        )

    def activity_from(idx: int, title_text: str) -> tuple[dict, int]:
        raw: list[str] = []
        while idx < len(lines) and not lines[idx].startswith("#"):
            raw.append(lines[idx])
            idx += 1
        instructions = "\n".join(
            strip_md(l) for l in raw if strip_md(l)
        )
        return (
            {
                "type": "activity",
                "data": {
                    "title": strip_md(title_text),
                    "instructions": instructions,
                    "materials": [],
                },
            },
            idx,
        )

    def table_from(idx: int) -> tuple[dict, int]:
        rows: list[list[str]] = []
        while idx < len(lines):
            line = lines[idx]
            if not TABLE_ROW_RE.match(line):
                break
            if TABLE_SEP_RE.match(line):
                idx += 1
                continue
            rows.append([strip_md(c) for c in parse_table_row(line)])
            idx += 1
        if not rows:
            raise ValueError("table parse failed")
        headers, body = rows[0], rows[1:]
        return ({"type": "table", "data": {"headers": headers, "rows": body, "dir": "rtl"}}, idx)

    def references_from(idx: int) -> tuple[list[dict], int]:
        """Parse numbered reference items into reference_citation blocks."""
        out: list[dict] = []
        current: list[str] = []
        while idx < len(lines) and not lines[idx].startswith("#"):
            line = lines[idx]
            m = NUMBERED_RE.match(line)
            if m:
                if current:
                    out.append(cite(current))
                    current = []
                current.append(strip_md(m.group(2)))
            elif line.strip():
                if current:
                    current.append(strip_md(line))
                else:
                    # unnumbered note or bullet in the references section
                    b = BULLET_RE.match(line)
                    text = strip_md(b.group(1)) if b else strip_md(line)
                    out.append(cite([text]))
            idx += 1
        if current:
            out.append(cite(current))
        return out, idx

    def cite(parts: list[str]) -> dict:
        return {
            "type": "reference_citation",
            "data": {"citationText": " — ".join(p for p in parts if p)},
        }

    while i < len(lines):
        line = lines[i]

        # ---- headings ---------------------------------------------------
        hm = HEADING_RE.match(line)
        if hm:
            flush_paragraph(para_buf)
            level = len(hm.group(1))
            text = strip_md(hm.group(2))

            if level == 2 and text == OBJECTIVES_TITLE:
                block, i = objectives_from(i + 1)
                blocks.append(block)
                continue
            if level == 2 and text in VOCAB_TITLES:
                # next non-empty construct should be the vocabulary table
                j = i + 1
                while j < len(lines) and not lines[j].strip():
                    j += 1
                if j < len(lines) and TABLE_ROW_RE.match(lines[j]):
                    tbl, k = table_from(j)
                    headers = tbl["data"]["headers"]
                    if len(headers) == 2:
                        items = [
                            {"term": r[0], "meaning": r[1]}
                            for r in tbl["data"]["rows"]
                            if len(r) >= 2
                        ]
                        blocks.append(
                            {"type": "heading", "data": {"text": text, "level": 2}}
                        )
                        blocks.append({"type": "vocabulary", "data": {"items": items}})
                        i = k
                        continue
                # fall through: render as a normal heading
            if level == 3 and ACTIVITY_RE.match(text):
                block, i = activity_from(i + 1, text)
                blocks.append(block)
                continue
            if level == 2 and "حوالہ جات" in text:
                in_references = True
                blocks.append(
                    {"type": "heading", "data": {"text": text, "level": 2}}
                )
                i += 1
                continue

            blocks.append(
                {"type": "heading", "data": {"text": text, "level": min(level, 4)}}
            )
            if level == 2:
                in_references = False
            i += 1
            continue

        # ---- tables -----------------------------------------------------
        if TABLE_ROW_RE.match(line):
            flush_paragraph(para_buf)
            if in_references:
                tbl, i = table_from(i)
                blocks.append(tbl)
            else:
                tbl, i = table_from(i)
                blocks.append(tbl)
            continue

        # ---- blank lines --------------------------------------------------
        if not line.strip():
            flush_paragraph(para_buf)
            i += 1
            continue

        # ---- horizontal rules ---------------------------------------------
        if re.match(r"^\s*---+\s*$", line):
            flush_paragraph(para_buf)
            i += 1
            continue

        # ---- bold-labelled lines -------------------------------------------
        bm = BOLD_LABEL_RE.match(line)
        if bm:
            label = bm.group(1).strip()
            rest = strip_md(bm.group(2))
            flush_paragraph(para_buf)
            if label == "حوالہ":
                blocks.append(
                    cite([f"حوالہ: {rest}" if rest else "حوالہ:"])
                )
            elif label == "بنیادی موضوع":
                pass  # captured in front matter; body duplicates are skipped
            else:
                text = f"{label}: {rest}" if rest else f"{label}:"
                blocks.append(
                    {"type": "paragraph", "data": {"text": text, "language": "ur"}}
                )
            i += 1
            continue

        # ---- whole-line bold (Arabic quotes and emphasis) -------------------
        wm = BOLD_LINE_RE.match(line.strip())
        if wm:
            text = wm.group(1).strip()
            flush_paragraph(para_buf)
            if is_arabic(text):
                blocks.append({"type": "arabic_text", "data": {"text": text}})
            else:
                blocks.append(
                    {
                        "type": "paragraph",
                        "data": {"text": strip_md(text), "language": "ur"},
                    }
                )
            i += 1
            continue

        # ---- references section: numbered items ------------------------------
        nm = NUMBERED_RE.match(line)
        if nm and in_references and not line.startswith("   "):
            flush_paragraph(para_buf)
            # collect the whole item (continuation + URL + status sub-lines)
            item_lines = [strip_md(nm.group(2))]
            j = i + 1
            while j < len(lines) and not lines[j].startswith("#"):
                nxt = lines[j]
                if NUMBERED_RE.match(nxt) and not nxt.startswith("   "):
                    break
                if nxt.strip():
                    if URL_RE.match(nxt.strip()):
                        item_lines.append(nxt.strip())
                    else:
                        item_lines.append(strip_md(nxt))
                j += 1
            blocks.append(cite(item_lines))
            i = j
            continue

        # ---- URL lines -------------------------------------------------------
        if URL_RE.match(line.strip()):
            flush_paragraph(para_buf)
            # attach to the previous citation when it is one
            if blocks and blocks[-1]["type"] == "reference_citation":
                blocks[-1]["data"]["citationText"] += f" — {line.strip()}"
            else:
                blocks.append(
                    {
                        "type": "paragraph",
                        "data": {"text": line.strip(), "language": "ur"},
                    }
                )
            i += 1
            continue

        # ---- lists in body ----------------------------------------------------
        bl = BULLET_RE.match(line)
        if bl and not line.startswith("   "):
            flush_paragraph(para_buf)
            if in_references:
                # further-reading bullets in the references section
                blocks.append(cite([strip_md(bl.group(1))]))
            else:
                blocks.append(
                    {
                        "type": "paragraph",
                        "data": {"text": strip_md(bl.group(1)), "language": "ur"},
                    }
                )
            i += 1
            continue
        # indented sub-bullets / continuation lines fold into the paragraph
        if line.startswith("   ") or line.startswith("\t"):
            para_buf.append(strip_md(line))
            i += 1
            continue

        # ---- ordinary paragraph line ------------------------------------------
        para_buf.append(line.rstrip())
        i += 1

    flush_paragraph(para_buf)

    urdu_words = sum(
        len(b["data"].get("text", b["data"].get("instructions", "")).split())
        for b in blocks
        if b["type"] in ("paragraph", "arabic_text", "activity", "heading")
    )
    reading_minutes = max(5, round(urdu_words / READING_WPM / 5) * 5)

    return {
        "title": title,
        "summary": summary,
        "blocks": blocks,
        "readingMinutes": reading_minutes,
        "wordEstimate": urdu_words,
    }


PLANNED_CHAPTERS = [
    {
        "order": 10,
        "slug": "jannah-and-jahannam",
        "title": "Jannah and Jahannam",
    },
    {
        "order": 11,
        "slug": "divine-decree-and-human-responsibility",
        "title": "Divine Decree and Human Responsibility",
    },
    {
        "order": 12,
        "slug": "introduction-to-sunni-aqeedah-and-hanafi-maturidi-tradition",
        "title": "Introduction to Sunni Aqeedah and the Hanafi-Maturidi Tradition",
    },
]


def main() -> None:
    chapter_files = sorted(CHAPTERS_DIR.glob("CHAPTER-*.md"))
    if len(chapter_files) != 9:
        raise SystemExit(f"expected 9 chapter files, found {len(chapter_files)}")

    chapters = []
    for idx, path in enumerate(chapter_files, start=1):
        parsed = parse_chapter(path)
        slug = re.sub(
            r"^chapter-\d+-", "", path.stem.lower()
        ).replace("_", "-")
        chapters.append(
            {
                "order": idx,
                "slug": slug,
                "title": parsed["title"],
                "summary": parsed["summary"],
                "readingMinutes": parsed["readingMinutes"],
                "status": "DRAFT",
                "blocks": parsed["blocks"],
            }
        )

    for planned in PLANNED_CHAPTERS:
        chapters.append(
            {
                "order": planned["order"],
                "slug": planned["slug"],
                "title": planned["title"],
                "summary": None,
                "readingMinutes": None,
                "status": "PLANNED",
                "blocks": [],
            }
        )

    book = {
        "code": "A02-01",
        "slug": "a02-01",
        "title": "ایمان کی بنیادیں: مسلمان کیا عقیدہ رکھتے ہیں؟",
        "titleEn": "The Foundations of Iman: What Muslims Believe",
        "summary": (
            "The A02 course book, in Urdu. Chapters 1–9 are shared as clearly-"
            "labelled editorial drafts — chapter-end references are recorded, but "
            "final scholarly review is still outstanding. Chapters 10–12 follow the "
            "approved catalogue sequence and are planned."
        ),
        "description": (
            "ایمان کی بنیادیں presents the six articles of Iman for ages 11–18 in "
            "Urdu: belief in Allah, the angels, the revealed books, the Prophets and "
            "Messengers, the Last Day, and Divine Decree — closing with an "
            "introduction to Sunni Aqeedah in the Hanafi-Maturidi tradition. The "
            "working scholarly orientation is Sunni (Hanafi-Maturidi); formal "
            "scholarly ratification of the manuscript is pending, so every chapter "
            "carries its own references and verification notes."
        ),
        "chapters": chapters,
    }

    # ---- report -----------------------------------------------------------
    print(f"chapters: {len(chapters)} (9 drafted + 3 planned)")
    for ch in chapters:
        if ch["status"] != "DRAFT":
            print(f"  {ch['order']:>2}. [PLANNED] {ch['title']}")
            continue
        types: dict[str, int] = {}
        for b in ch["blocks"]:
            types[b["type"]] = types.get(b["type"], 0) + 1
        print(
            f"  {ch['order']:>2}. {ch['slug']:<46} "
            f"{len(ch['blocks']):>3} blocks · {ch['readingMinutes']:>3} min · "
            f"{', '.join(f'{k}:{v}' for k, v in sorted(types.items()))}"
        )

    # ---- emit TS ------------------------------------------------------------
    def ts_str(value: str) -> str:
        return json.dumps(value, ensure_ascii=False)

    lines = [
        "/**",
        " * A02-01 book seed — The Foundations of Iman (Urdu).",
        " *",
        " * GENERATED by scripts/extract-book-seed.py — do not edit by hand.",
        " * Source: curriculum/textbooks/A02-FOUNDATIONS-OF-IMAN/chapters/",
        " * CHAPTER-01…09.md (preserved editorial drafts, verbatim) and the",
        " * approved 12-chapter sequence from the A02 README for the planned",
        " * entries 10–12. Content is never rewritten here; the converter only",
        " * maps markdown constructs onto the platform's content blocks.",
        " *",
        " * Chapter status: DRAFT (editorial draft — readable in the public-",
        " * draft reader with an honest banner; scholarly review outstanding) or",
        " * PLANNED (catalogue entry only, no content).",
        " */",
        "",
        "export interface SeedBlock {",
        "  type: string;",
        "  data: Record<string, unknown>;",
        "}",
        "",
        "export interface SeedChapter {",
        "  order: number;",
        "  slug: string;",
        "  title: string;",
        "  summary: string | null;",
        "  readingMinutes: number | null;",
        "  status: \"DRAFT\" | \"PLANNED\";",
        "  blocks: SeedBlock[];",
        "}",
        "",
        "export interface SeedBook {",
        "  code: string;",
        "  slug: string;",
        "  title: string;",
        "  titleEn: string;",
        "  summary: string;",
        "  description: string;",
        "  chapters: SeedChapter[];",
        "}",
        "",
        "export const a02Book: SeedBook = "
        + json.dumps(book, ensure_ascii=False, indent=2)
        + ";",
        "",
    ]

    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
    print(f"\nwrote {OUT_FILE.relative_to(REPO)} "
          f"({OUT_FILE.stat().st_size / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
