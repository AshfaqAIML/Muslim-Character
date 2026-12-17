#!/usr/bin/env python3
"""
extract-ye01-book-seed.py — convert the preserved YE-01 textbook chapters
into structured seed data for the digital library.

Source of truth (never modified, never invented):
  progress-status/02-books-and-learning-content/textbooks/YE-01-MY-FIRST-JOURNEY-TO-KNOWING-ALLAH/
  edition-drafts/CHAPTER-01…12.md
  (the owner's first-pass Urdu-first editorial rewrites, all twelve
  chapters complete; answer keys live separately as teacher materials
  and are not part of the reader)

Output:
  prisma/seed-data/ye01-book.ts — the YE-01 book record (code matches the
  existing catalogue row) and 12 DRAFT chapters with verbatim content
  blocks.

The YE-01 manuscript dialect extends the A02 converter
(extract-book-seed.py) with:
  - Objectives heading variants („… باب میں ہم کیا سیکھیں گے؟“)
  - Front-matter blockquote notes kept verbatim as leading paragraphs
    (the honest Kanz-ul-Iman translation note); metadata labels skipped
  - Markdown locator links  „[متن](url)“  folded into the preceding
    citation as „ — متن: url“ (A02 folded bare URL sub-lines the same way)
  - Vocabulary titles  „یاد رکھنے کے لیے اہم الفاظ“ / „اہم الفاظ“
  - Activities:  „### سرگری N: …“  and  „### عملی سرگرمی — …“
    (chapters 11–12); the level-2 „## میری عملی سرگرمی…“ section stays a
    heading with rich body blocks (its tables render as tables)
  - References sections: „## مزید سیکھنے کے لیے“ and „### مزید مطالعہ“
    enter citation mode; „### گھر میں گفتگو“ leaves it (discussion
    prompts are paragraphs, not citations)
  - Numbered quiz items each start their own paragraph block (options
    fold in; the paragraph renderer preserves line breaks)

Run from website/:  python3 ../scripts/extract-ye01-book-seed.py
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
    / "YE-01-MY-FIRST-JOURNEY-TO-KNOWING-ALLAH"
    / "edition-drafts"
)
OUT_FILE = REPO / "website" / "prisma" / "seed-data" / "ye01-book.ts"

ARABIC_RE = re.compile(r"[\u0600-\u06FF]")
BOLD_LINE_RE = re.compile(r"^\*\*(.+?)\*\*$")
BOLD_LABEL_RE = re.compile(r"^\*\*([^*]+?):\*\*\s*(.*)$")
HEADING_RE = re.compile(r"^(#{1,4})\s+(.*)$")
BULLET_RE = re.compile(r"^\s*[-*]\s+(.*)$")
NUMBERED_RE = re.compile(r"^(\d+)[.)]\s+(.*)$")
URL_RE = re.compile(r"^https?://\S+$")
MD_LINK_RE = re.compile(r"^\[([^\]]+)\]\((https?://\S+)\)$")
TABLE_ROW_RE = re.compile(r"^\s*\|(.+)\|\s*$")
TABLE_SEP_RE = re.compile(r"^\s*\|[\s:|-]+\|\s*$")

# Objectives heading: „اس باب میں …“ / „اس آخری باب میں …“ variants
OBJECTIVES_RE = re.compile(r"باب میں ہم کیا سیکھیں گے\؟$")
VOCAB_TITLES = {"اہم اصطلاحات", "اہم الفاظ", "یاد رکھنے کے لیے اہم الفاظ"}
ACTIVITY_RE = re.compile(r"^سرگرمی\s*\d+\s*[:：]\s*(.*)$")
PRACTICAL_RE = re.compile(r"^عملی\s+سرگرمی\s*[—–:-]\s*(.*)$")
# References sections (enter citation mode); discussion prompts (leave it)
REFS_ENTER = {"مزید سیکھنے کے لیے", "مزید مطالعہ"}
REFS_DISCUSS = {"گھر میں گفتگو"}
# Front-matter metadata labels — book-level data, already in the database
FRONT_LABELS = {
    "کتاب",
    "کورس",
    "کتابی سلسلہ",
    "تعلیمی مرحلہ",
    "عمر",
    "زبان",
    "نوعیت",
    "حیثیت",
    "اداریاتی حیثیت",
    "ادارتی حیثیت",
    "بنیادی موضوع",
    "موضوع",
}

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
    # -- front matter: until the H1 is found
    while i < len(lines) and not lines[i].startswith("# "):
        i += 1
    if i >= len(lines):
        raise ValueError(f"{path.name}: no H1 title")
    title = strip_md(lines[i][2:])
    i += 1

    # -- front matter region (before the first ##): metadata labels are
    #    skipped; the honest translation note (blockquote) and any other
    #    prose is kept verbatim as a leading paragraph.
    while i < len(lines) and not lines[i].startswith("##"):
        line = lines[i]
        if line.startswith("> "):
            line = line[2:]
        elif line.strip() == ">":
            i += 1
            continue
        m = BOLD_LABEL_RE.match(line)
        if m and m.group(1).strip() in FRONT_LABELS:
            if m.group(1).strip() in ("بنیادی موضوع", "موضوع"):
                summary = strip_md(m.group(2)) or None
            i += 1
            continue
        text = strip_md(line)
        if text:
            blocks.append(
                {"type": "paragraph", "data": {"text": text, "language": "ur"}}
            )
        i += 1

    # -- body
    in_references = False

    def flush_paragraph(buf: list[str]) -> None:
        text = "\n".join(strip_md(l) for l in buf if strip_md(l))
        if text:
            blocks.append({"type": "paragraph", "data": {"text": text, "language": "ur"}})
        buf.clear()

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

    def cite(parts: list[str]) -> dict:
        return {
            "type": "reference_citation",
            "data": {"citationText": " — ".join(p for p in parts if p)},
        }

    para_buf: list[str] = []

    while i < len(lines):
        line = lines[i]
        # blockquote note lines (e.g. > **نوٹ:** …) lose their marker
        if line.startswith("> "):
            lines[i] = line = line[2:]
        elif line.strip() == ">":
            i += 1
            continue

        # ---- headings ---------------------------------------------------
        hm = HEADING_RE.match(line)
        if hm:
            flush_paragraph(para_buf)
            level = len(hm.group(1))
            text = strip_md(hm.group(2))

            if level == 2 and OBJECTIVES_RE.search(text):
                block, i = objectives_from(i + 1)
                blocks.append(block)
                continue
            if text in VOCAB_TITLES:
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
                            {"type": "heading", "data": {"text": text, "level": level}}
                        )
                        blocks.append({"type": "vocabulary", "data": {"items": items}})
                        i = k
                        continue
                # fall through: render as a normal heading
            if level == 3:
                am = ACTIVITY_RE.match(text)
                pm = PRACTICAL_RE.match(text)
                if am or pm:
                    block, i = activity_from(i + 1, text)
                    blocks.append(block)
                    continue
            if level == 2:
                in_references = text in REFS_ENTER
            elif level == 3 and in_references:
                if text in REFS_DISCUSS:
                    in_references = False
                elif text in REFS_ENTER:
                    in_references = True

            blocks.append(
                {"type": "heading", "data": {"text": text, "level": min(level, 4)}}
            )
            i += 1
            continue

        # ---- tables -----------------------------------------------------
        if TABLE_ROW_RE.match(line):
            flush_paragraph(para_buf)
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

        # ---- markdown locator links ------------------------------------------
        lm = MD_LINK_RE.match(line.strip())
        if lm:
            link_text, url = lm.group(1).strip(), lm.group(2).strip()
            flush_paragraph(para_buf)
            # fold into the preceding citation (A02 folded URL sub-lines)
            if blocks and blocks[-1]["type"] == "reference_citation":
                blocks[-1]["data"]["citationText"] += f" — {link_text}: {url}"
            else:
                blocks.append(
                    {
                        "type": "paragraph",
                        "data": {"text": f"{link_text}: {url}", "language": "ur"},
                    }
                )
            i += 1
            continue

        # ---- references section: numbered items ------------------------------
        nm = NUMBERED_RE.match(line)
        if nm and in_references and not line.startswith("   "):
            flush_paragraph(para_buf)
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

        # ---- numbered quiz items in the body: each opens its own paragraph --
        if nm and not line.startswith("   "):
            flush_paragraph(para_buf)
            para_buf.append(nm.group(1) + ". " + nm.group(2))
            i += 1
            continue

        # ---- URL lines -------------------------------------------------------
        if URL_RE.match(line.strip()):
            flush_paragraph(para_buf)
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
                # reference bullets (Qur'an/Hadith study lists)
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


def main() -> None:
    chapter_files = sorted(CHAPTERS_DIR.glob("CHAPTER-*.md"))
    if len(chapter_files) != 12:
        raise SystemExit(f"expected 12 chapter files, found {len(chapter_files)}")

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

    book = {
        "code": "YE-01",
        "slug": "ye-01",
        "title": "میرا پہلا سفر: اللہ تعالیٰ کی معرفت",
        "titleEn": "My First Journey: Knowing Allah",
        "summary": (
            "The A01 course's Young Explorers book, in Urdu. All twelve "
            "chapters are shared as clearly-labelled editorial drafts — "
            "first-pass rewrites with the answer keys recorded separately as "
            "teacher material; printed-source collation, educational and "
            "qualified scholarly review are still outstanding."
        ),
        "description": (
            "میرا پہلا سفر: اللہ تعالیٰ کی معرفت is the Young Explorers "
            "(ages 7–10) edition of the A01 course Knowing Allah: who Allah "
            "is, His creation, His oneness, His Lordship and provision, His "
            "beautiful Names, His hearing and seeing, love of Him, reverence "
            "and hope, the purpose of life, becoming His good servant, and a "
            "child's covenant with Allah. The twelve-chapter child edition is "
            "a working editorial structure under the A01 parent course; the "
            "chapters here are first-pass Urdu editorial drafts pending "
            "printed-source collation and qualified review, so every chapter "
            "is clearly labelled as an editorial draft."
        ),
        "chapters": chapters,
    }

    # ---- report -----------------------------------------------------------
    print(f"chapters: {len(chapters)} (all drafted)")
    for ch in chapters:
        types: dict[str, int] = {}
        for b in ch["blocks"]:
            types[b["type"]] = types.get(b["type"], 0) + 1
        print(
            f"  {ch['order']:>2}. {ch['slug']:<42} "
            f"{len(ch['blocks']):>3} blocks · {ch['readingMinutes']:>3} min · "
            f"{', '.join(f'{k}:{v}' for k, v in sorted(types.items()))}"
        )

    # ---- emit TS ------------------------------------------------------------
    lines = [
        "/**",
        " * YE-01 book seed — My First Journey: Knowing Allah (Urdu, Young",
        " * Explorers edition of the A01 course).",
        " *",
        " * GENERATED by scripts/extract-ye01-book-seed.py — do not edit by hand.",
        " * Source: progress-status/02-books-and-learning-content/textbooks/YE-01-MY-FIRST-JOURNEY-TO-KNOWING-",
        " * ALLAH/edition-drafts/CHAPTER-01…12.md — the owner's first-pass",
        " * Urdu-first editorial rewrites, converted verbatim. Content is never",
        " * rewritten here; the converter only maps markdown constructs onto",
        " * the platform's content blocks.",
        " *",
        " * Chapter status: DRAFT (editorial draft — readable in the public-",
        " * draft reader with an honest banner; printed-source collation,",
        " * educational and scholarly review outstanding).",
        " * Answer keys are teacher material and are not part of the reader.",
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
        "export const ye01Book: SeedBook = "
        + json.dumps(book, ensure_ascii=False, indent=2)
        + ";",
        "",
    ]

    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
    print(f"\nwrote {OUT_FILE.relative_to(REPO)} "
          f"({OUT_FILE.stat().st_size / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
