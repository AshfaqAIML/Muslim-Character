#!/usr/bin/env python3
"""
extract-ye03-book-seed.py — convert the preserved YE-03 textbook chapters
into structured seed data for the digital library (CAT-03: the YE-03
manuscript sync into the reader).

Source of truth (never modified, never invented):
  curriculum/textbooks/YE-03-MY-BELOVED-PROPHET-MUHAMMAD/chapters/
  CHAPTER-01…NN.md
  (the owner's first-pass Urdu editorial drafts; answer keys live
  separately in chapters/answer-keys/ as teacher material and are not
  part of the reader)

Planned outline rows (chapters beyond the drafted set) come verbatim from
the approved twelve-chapter TOC in the book specification:
  curriculum/textbooks/YE-03-MY-BELOVED-PROPHET-MUHAMMAD/
  BOOK_SPECIFICATION_AND_PROPOSED_TOC_v1.0.md
using the same hand-mapped slugs as the planned-books catalogue
(scripts/extract-planned-books-seed.py) so placeholder rows upgrade in
place when later chapters are drafted.

Output:
  website/prisma/seed-data/ye03-book.ts — the YE-03 book record (code
  matches the existing catalogue row) with drafted chapters as DRAFT
  content blocks and the remaining TOC chapters as PLANNED outline rows.

The YE-03 manuscript dialect extends the YE-01 converter
(extract-ye01-book-seed.py) with:
  - Front-matter labels: کتابی شناخت and باب are skipped alongside the
    YE-01 labels; موضوع remains the chapter summary
  - Arabic lead-in labels „**عربی آیت:**“ / „**حدیث کا عربی متن:**“:
    the label stays a verbatim paragraph and the following bare Arabic
    line becomes an arabic_text block
  - Objectives lead-in line („اس باب کے آخر تک آپ:“) kept verbatim as a
    paragraph before the learning_objectives block
  - Vocabulary title „نئے الفاظ“ in addition to the YE-01 titles
  - Activities: the level-2 „## سرگرمی…“ sections become activity
    blocks (YE-03 places activities at level 2, unlike YE-01's level 3)
  - References sections: „## ماخذی نوٹ اور تدوینی احتیاط“ and
    „## آن لائن ابتدائی locators“ enter citation mode; bullets that are
    markdown locator links „[label](url)“ become citations carrying
    „label: url“
  - Markdown images become validated image blocks with accessible alt
    text, captions and approved Wikimedia / repository asset URLs

Re-run after the owner drafts further chapters; the drafted set and the
planned outline rows follow the files present (chapters are matched by
order, and the manuscript's own slug takes over the provisional TOC slug
through the seed's placeholder-upgrade rule).

Run from website/:  python3 ../scripts/extract-ye03-book-seed.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

REPO = Path(__file__).resolve().parent.parent.parent      # …/Muslim-Character
TEXTBOOK_DIR = (
    REPO / "curriculum" / "textbooks" / "YE-03-MY-BELOVED-PROPHET-MUHAMMAD"
)
CHAPTERS_DIR = TEXTBOOK_DIR / "chapters"
SPEC_FILE = TEXTBOOK_DIR / "BOOK_SPECIFICATION_AND_PROPOSED_TOC_v1.0.md"
OUT_FILE = REPO / "website" / "prisma" / "seed-data" / "ye03-book.ts"

ARABIC_RE = re.compile(r"[\u0600-\u06FF]")
# Arabic diacritics and Quranic annotation marks — dense in Qur'anic and
# Hadith quotations, absent from everyday Urdu prose. This separates the
# two Arabic-script languages better than script detection alone.
DIACRITIC_RE = re.compile(r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]")
BOLD_LINE_RE = re.compile(r"^\*\*(.+?)\*\*$")
BOLD_LABEL_RE = re.compile(r"^\*\*([^*]+?):\*\*\s*(.*)$")
HEADING_RE = re.compile(r"^(#{1,4})\s+(.*)$")
BULLET_RE = re.compile(r"^\s*[-*]\s+(.*)$")
NUMBERED_RE = re.compile(r"^(\d+)[.)]\s+(.*)$")
URL_RE = re.compile(r"^https?://\S+$")
MD_LINK_RE = re.compile(r"^\[([^\]]+)\]\((https?://\S+)\)$")
IMAGE_RE = re.compile(r'^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$')
ITALIC_LINE_RE = re.compile(r"^\*([^*].*?)\*$")
TABLE_SEP_RE = re.compile(r"^\s*\|[\s:|-]+\|\s*$")

# Objectives heading: „اس باب میں ہم کیا سیکھیں گے؟“ and its lead-in line.
OBJECTIVES_RE = re.compile(r"باب میں ہم کیا سیکھیں گے\؟$")
OBJECTIVES_LEAD_RE = re.compile(r"^اس باب کے آخر تک")
VOCAB_TITLES = {"اہم اصطلاحات", "اہم الفاظ", "نئے الفاظ", "یاد رکھنے کے لیے اہم الفاظ"}
# YE-03 activities sit at heading level 2 („## سرگرمی“ / „## سرگرمی — …“).
ACTIVITY_RE = re.compile(r"^سرگرمی\b")
# References sections (enter citation mode).
REFS_ENTER = {
    "مزید سیکھنے کے لیے",
    "مزید مطالعہ",
    "ماخذی نوٹ اور تدوینی احتیاط",
    "آن لائن ابتدائی locators",
}
# Arabic lead-in labels: the next non-empty line is the Arabic passage.
ARABIC_LEAD_LABELS = {"عربی آیت", "حدیث کا عربی متن", "عربی متن", "قرآنی آیت"}
# Front-matter metadata labels — book-level data, already in the database.
FRONT_LABELS = {
    "کتاب",
    "کتابی شناخت",
    "کورس",
    "کتابی سلسلہ",
    "تعلیمی مرحلہ",
    "عمر",
    "زبان",
    "نوعیت",
    "حیثیت",
    "باب",
    "اداریاتی حیثیت",
    "ادارتی حیثیت",
    "بنیادی موضوع",
    "موضوع",
}

# Approved twelve-chapter TOC (hand-mapped slugs, identical to the
# planned-books catalogue so placeholder rows upgrade in place).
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
TOTAL_CHAPTERS = 12

# WPM for fluent Urdu Nastaliq reading (deliberately conservative).
READING_WPM = 120


def is_arabic(text: str) -> bool:
    arabic = len(ARABIC_RE.findall(text))
    return arabic > 0 and arabic / max(len(text), 1) > 0.35


def is_quranic_arabic(text: str) -> bool:
    """Arabic script AND densely diacritised — a Qur'anic/Hadith quotation
    rather than bold Urdu prose (both share the Arabic script)."""
    if not is_arabic(text):
        return False
    arabic = len(ARABIC_RE.findall(text))
    diacritics = len(DIACRITIC_RE.findall(text))
    return diacritics / max(arabic, 1) >= 0.15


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


def resolve_image_url(chapter_path: Path, raw_url: str) -> str:
    """Resolve a Markdown image to a safe HTTPS URL for the reader."""
    if raw_url.startswith("https://"):
        host = urlparse(raw_url).hostname
        if host != "upload.wikimedia.org":
            raise ValueError(f"{chapter_path.name}: unapproved external image host {host}")
        return raw_url

    local_path = (chapter_path.parent / raw_url).resolve()
    try:
        relative_path = local_path.relative_to(REPO.resolve())
    except ValueError as exc:
        raise ValueError(f"{chapter_path.name}: image path escapes the repository: {raw_url}") from exc
    if not local_path.is_file():
        raise FileNotFoundError(f"{chapter_path.name}: referenced image does not exist: {raw_url}")
    return (
        "https://raw.githubusercontent.com/AshfaqAIML/Muslim-Character/main/"
        + relative_path.as_posix()
    )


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
    #    skipped; any other prose is kept verbatim as a leading paragraph.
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

    def objectives_from(idx: int) -> tuple[list[dict], int]:
        """The objectives block plus its verbatim lead-in paragraph."""
        lead_lines: list[str] = []
        items = []
        while idx < len(lines):
            line = lines[idx]
            if line.startswith("#") or IMAGE_RE.match(line.strip()):
                # Stop before a visual section so the main parser can turn
                # the image and its caption into a reader image block.
                break
            m = BULLET_RE.match(line)
            if m:
                items.append(strip_md(m.group(1)))
            else:
                text = strip_md(line)
                if text and OBJECTIVES_LEAD_RE.match(text):
                    lead_lines.append(text)
            idx += 1
        out: list[dict] = []
        if lead_lines:
            out.append(
                {
                    "type": "paragraph",
                    "data": {"text": "\n".join(lead_lines), "language": "ur"},
                }
            )
        out.append({"type": "learning_objectives", "data": {"items": items}})
        return out, idx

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

    def arabic_following(idx: int) -> tuple[dict | None, int]:
        """Consecutive Qur'anic/Hadith Arabic lines after a lead-in label,
        joined with newlines (verse sequences may be separated by blanks).
        The first line is accepted on the label's structural context
        (Arabic script); continuation lines must be densely diacritised —
        Urdu prose shares the Arabic script but is not vocalised, so the
        diacritic check ends the quotation before the following labels."""
        j = idx
        pieces: list[str] = []
        while j < len(lines):
            raw = lines[j]
            if not raw.strip():
                j += 1
                continue
            if raw.startswith("#"):
                break
            text = strip_md(raw)
            ok = is_arabic(text) if not pieces else is_quranic_arabic(text)
            if not ok:
                break
            if pieces:
                pieces.append("\n")
            pieces.append(text)
            j += 1
        if not pieces:
            return None, idx
        return ({"type": "arabic_text", "data": {"text": "".join(pieces)}}), j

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
                out_blocks, i = objectives_from(i + 1)
                blocks.extend(out_blocks)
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
            if level == 2 and ACTIVITY_RE.match(text):
                # YE-03 activities are level-2 „سرگرمی“ sections
                block, i = activity_from(i + 1, text)
                blocks.append(block)
                continue
            if level == 2:
                in_references = text in REFS_ENTER
            elif level == 3:
                in_references = text in REFS_ENTER

            blocks.append(
                {"type": "heading", "data": {"text": text, "level": min(level, 4)}}
            )
            i += 1
            continue

        # ---- markdown images -------------------------------------------------
        image_match = IMAGE_RE.match(line.strip())
        if image_match:
            flush_paragraph(para_buf)
            alt = strip_md(image_match.group(1)) or "تعلیمی تصویر"
            raw_url = image_match.group(2).strip()
            caption = strip_md(image_match.group(3)) if image_match.group(3) else ""
            next_idx = i + 1
            if next_idx < len(lines):
                italic_match = ITALIC_LINE_RE.match(lines[next_idx].strip())
                if italic_match:
                    caption = strip_md(italic_match.group(1))
                    next_idx += 1
            blocks.append(
                {
                    "type": "image",
                    "data": {
                        "url": resolve_image_url(path, raw_url),
                        "alt": alt,
                        "caption": caption or alt,
                        "align": "center",
                    },
                }
            )
            i = next_idx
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
            elif label in ARABIC_LEAD_LABELS:
                # verbatim label paragraph (with any inline content, e.g.
                # „عربی متن: سورۃ العلق، آیات 1–5“), then the Arabic passage
                blocks.append(
                    {
                        "type": "paragraph",
                        "data": {
                            "text": f"{label}: {rest}" if rest else f"{label}:",
                            "language": "ur",
                        },
                    }
                )
                arabic_block, j = arabic_following(i + 1)
                if arabic_block is not None:
                    blocks.append(arabic_block)
                    i = j - 1  # the branch ends with i += 1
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
            # „**عربی متن: سورۃ العلق، آیات 1–5**“ — a lead-in label whose
            # content sits inside the bold span (no BOLD_LABEL_RE match).
            lead_label = next(
                (lb for lb in ARABIC_LEAD_LABELS if text.startswith(lb + ":")),
                None,
            )
            if lead_label:
                blocks.append(
                    {
                        "type": "paragraph",
                        "data": {"text": strip_md(text), "language": "ur"},
                    }
                )
                arabic_block, j = arabic_following(i + 1)
                if arabic_block is not None:
                    blocks.append(arabic_block)
                    i = j - 1  # the branch ends with i += 1
            elif is_quranic_arabic(text):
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
            content = bl.group(1)
            if in_references:
                lkm = MD_LINK_RE.match(content.strip())
                if lkm:
                    # locator link bullet: citation „label: url“
                    blocks.append(cite([f"{lkm.group(1).strip()}: {lkm.group(2).strip()}"]))
                else:
                    blocks.append(cite([strip_md(content)]))
            else:
                blocks.append(
                    {
                        "type": "paragraph",
                        "data": {"text": strip_md(content), "language": "ur"},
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


def parse_toc_outline() -> list[dict]:
    """The approved twelve-chapter TOC (title + provisional slug per order)."""
    chapters: list[str] = []
    in_toc = False
    for line in SPEC_FILE.read_text(encoding="utf-8").splitlines():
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
            chapters.append(title)
    if len(chapters) != TOTAL_CHAPTERS:
        sys.exit(f"YE-03 TOC parse error: expected {TOTAL_CHAPTERS} chapters, got {len(chapters)}")
    return [
        {"order": i + 1, "slug": YE03_SLUGS[i], "title": t}
        for i, t in enumerate(chapters)
    ]


def main() -> None:
    chapter_files = sorted(CHAPTERS_DIR.glob("CHAPTER-*.md"))
    if not chapter_files:
        raise SystemExit(f"no chapter manuscripts found in {CHAPTERS_DIR}")
    if len(chapter_files) > TOTAL_CHAPTERS:
        raise SystemExit(
            f"expected at most {TOTAL_CHAPTERS} chapter files, found {len(chapter_files)}"
        )

    outline = parse_toc_outline()
    drafted_orders: set[int] = set()

    chapters = []
    for idx, path in enumerate(chapter_files, start=1):
        parsed = parse_chapter(path)
        # Manuscript slugs derive from the file names (the placeholder's
        # provisional TOC slug yields to the manuscript's own through the
        # seed's placeholder-upgrade rule).
        slug = re.sub(r"^chapter-\d+-", "", path.stem.lower()).replace("_", "-")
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
        drafted_orders.add(idx)

    # Planned outline rows for the chapters not yet drafted (approved TOC).
    for entry in outline:
        if entry["order"] in drafted_orders:
            continue
        chapters.append(
            {
                "order": entry["order"],
                "slug": entry["slug"],
                "title": entry["title"],
                "summary": None,
                "readingMinutes": None,
                "status": "PLANNED",
                "blocks": [],
            }
        )
    chapters.sort(key=lambda c: c["order"])

    drafted = len(drafted_orders)
    remaining = TOTAL_CHAPTERS - drafted
    if drafted > 0:
        drafted_part = (
            f"Chapters 1–{drafted} are shared as clearly-labelled editorial "
            "drafts — first-pass rewrites with the answer keys recorded "
            "separately as teacher material — and "
        )
        drafted_desc = (
            f"chapters 1–{drafted} here are first-pass Urdu editorial drafts "
            "with separate answer keys kept as teacher material, and "
        )
    else:
        drafted_part = (
            "No chapter manuscript has been drafted yet; the twelve-chapter "
            "outline is carried as planned entries. "
        )
        drafted_desc = "no chapter manuscript exists yet; "
    if remaining > 0:
        outline_part = (
            f"chapters {drafted + 1}–{TOTAL_CHAPTERS} carry the approved "
            "twelve-chapter outline as planned entries."
        )
        outline_desc = (
            f"chapters {drafted + 1}–{TOTAL_CHAPTERS} are planned entries "
            "carrying the approved outline only."
        )
    else:
        outline_part = "the full twelve-chapter outline is drafted."
        outline_desc = "the full first drafting pass exists."

    summary = (
        "The A07 course's Young Explorers Seerah book, in Urdu. "
        + drafted_part
        + outline_part
        + " Printed-source collation, educational and qualified scholarly "
        "review are still outstanding."
    )
    description = (
        "میرے محبوب نبی حضرت محمد ﷺ introduces Young Explorers (ages 7–10) "
        "to the blessed life of Prophet Muhammad ﷺ — his call, the major "
        "events of his life, his mercy, truthfulness, trustworthiness, "
        "worship, family conduct and beautiful character — placed in Year "
        "One, Term Three of the pathway. The twelve-chapter outline is an "
        "approved editorial proposal: "
        + drafted_desc
        + outline_desc
        + " Nothing in this book has been verified against printed editions "
        "or reviewed by qualified scholars. Course mapping follows the "
        "documented working crosswalk to A07 (Seerah and Shama'il)."
    )

    book = {
        "code": "YE-03",
        "slug": "ye-03",
        "title": "میرے محبوب نبی حضرت محمد ﷺ",
        "titleEn": "My Beloved Prophet Muhammad ﷺ",
        "summary": summary,
        "description": description,
        "chapters": chapters,
    }

    # ---- validation guards ------------------------------------------------
    long_citations = [
        (c["order"], len(b["data"]["citationText"]))
        for c in chapters
        for b in c["blocks"]
        if b["type"] == "reference_citation" and len(b["data"]["citationText"]) > 1000
    ]
    if long_citations:
        raise SystemExit(f"citations exceed 1000 chars: {long_citations[:3]}")
    long_objectives = [
        (c["order"], len(item))
        for c in chapters
        for b in c["blocks"]
        if b["type"] == "learning_objectives"
        for item in b["data"]["items"]
        if len(item) > 500
    ]
    if long_objectives:
        raise SystemExit(f"objective items exceed 500 chars: {long_objectives[:3]}")
    invalid_images = [
        (chapter["order"], block["data"])
        for chapter in chapters
        for block in chapter["blocks"]
        if block["type"] == "image"
        and (
            not block["data"].get("url", "").startswith("https://")
            or not block["data"].get("alt")
            or len(block["data"].get("alt", "")) > 500
            or not block["data"].get("caption")
            or len(block["data"].get("caption", "")) > 500
        )
    ]
    if invalid_images:
        raise SystemExit(f"invalid image blocks (URL, alt or caption): {invalid_images[:3]}")

    # ---- report -----------------------------------------------------------
    print(f"chapters: {drafted} drafted, {remaining} planned outline rows")
    for ch in chapters:
        types: dict[str, int] = {}
        for b in ch["blocks"]:
            types[b["type"]] = types.get(b["type"], 0) + 1
        print(
            f"  {ch['order']:>2}. [{ch['status']:<7}] {ch['slug']:<44} "
            f"{len(ch['blocks']):>3} blocks · {str(ch['readingMinutes']):>4} min · "
            f"{', '.join(f'{k}:{v}' for k, v in sorted(types.items())) or '—'}"
        )

    # ---- emit TS ------------------------------------------------------------
    lines = [
        "/**",
        " * YE-03 book seed — My Beloved Prophet Muhammad ﷺ (Urdu, Young",
        " * Explorers introductory Seerah book, working crosswalk to course",
        " * A07 — Seerah and Shama'il).",
        " *",
        " * GENERATED by scripts/extract-ye03-book-seed.py — do not edit by hand.",
        " * Sources: curriculum/textbooks/YE-03-MY-BELOVED-PROPHET-MUHAMMAD/chapters/",
        f" * CHAPTER-01…{drafted:02d}.md (first-pass Urdu editorial drafts converted verbatim;",
        " * Markdown image blocks retain approved image URLs, alt text and",
        " * captions; answer keys stay out of the reader. TOC from the approved",
        " * twelve-chapter TOC in BOOK_SPECIFICATION_AND_PROPOSED_TOC_v1.0.md",
        " * (planned outline rows for the chapters not yet drafted).",
        " *",
        " * Chapter status: DRAFT chapters are readable in the public-draft",
        " * reader with an honest banner; PLANNED rows carry the approved",
        " * outline only. Printed-source collation, educational and",
        " * scholarly review are outstanding for the whole book.",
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
        '  status: "DRAFT" | "PLANNED";',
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
        f"export const ye03Book: SeedBook = {json.dumps(book, ensure_ascii=False, indent=2)};",
        "",
    ]
    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {OUT_FILE.relative_to(REPO)}")


if __name__ == "__main__":
    main()
)
ITALIC_LINE_RE = re.compile(r"^\*([^*].*?)\*$")
TABLE_ROW_RE = re.compile(r"^\s*\|(.+)\|\s*$")
TABLE_SEP_RE = re.compile(r"^\s*\|[\s:|-]+\|\s*$")

# Objectives heading: „اس باب میں ہم کیا سیکھیں گے؟“ and its lead-in line.
OBJECTIVES_RE = re.compile(r"باب میں ہم کیا سیکھیں گے\؟$")
OBJECTIVES_LEAD_RE = re.compile(r"^اس باب کے آخر تک")
VOCAB_TITLES = {"اہم اصطلاحات", "اہم الفاظ", "نئے الفاظ", "یاد رکھنے کے لیے اہم الفاظ"}
# YE-03 activities sit at heading level 2 („## سرگرمی“ / „## سرگرمی — …“).
ACTIVITY_RE = re.compile(r"^سرگرمی\b")
# References sections (enter citation mode).
REFS_ENTER = {
    "مزید سیکھنے کے لیے",
    "مزید مطالعہ",
    "ماخذی نوٹ اور تدوینی احتیاط",
    "آن لائن ابتدائی locators",
}
# Arabic lead-in labels: the next non-empty line is the Arabic passage.
ARABIC_LEAD_LABELS = {"عربی آیت", "حدیث کا عربی متن", "عربی متن", "قرآنی آیت"}
# Front-matter metadata labels — book-level data, already in the database.
FRONT_LABELS = {
    "کتاب",
    "کتابی شناخت",
    "کورس",
    "کتابی سلسلہ",
    "تعلیمی مرحلہ",
    "عمر",
    "زبان",
    "نوعیت",
    "حیثیت",
    "باب",
    "اداریاتی حیثیت",
    "ادارتی حیثیت",
    "بنیادی موضوع",
    "موضوع",
}

# Approved twelve-chapter TOC (hand-mapped slugs, identical to the
# planned-books catalogue so placeholder rows upgrade in place).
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
TOTAL_CHAPTERS = 12

# WPM for fluent Urdu Nastaliq reading (deliberately conservative).
READING_WPM = 120


def is_arabic(text: str) -> bool:
    arabic = len(ARABIC_RE.findall(text))
    return arabic > 0 and arabic / max(len(text), 1) > 0.35


def is_quranic_arabic(text: str) -> bool:
    """Arabic script AND densely diacritised — a Qur'anic/Hadith quotation
    rather than bold Urdu prose (both share the Arabic script)."""
    if not is_arabic(text):
        return False
    arabic = len(ARABIC_RE.findall(text))
    diacritics = len(DIACRITIC_RE.findall(text))
    return diacritics / max(arabic, 1) >= 0.15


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


def resolve_image_url(chapter_path: Path, raw_url: str) -> str:
    """Resolve a Markdown image to a safe HTTPS URL for the reader."""
    if raw_url.startswith("https://"):
        host = urlparse(raw_url).hostname
        if host != "upload.wikimedia.org":
            raise ValueError(f"{chapter_path.name}: unapproved external image host {host}")
        return raw_url

    local_path = (chapter_path.parent / raw_url).resolve()
    try:
        relative_path = local_path.relative_to(REPO.resolve())
    except ValueError as exc:
        raise ValueError(f"{chapter_path.name}: image path escapes the repository: {raw_url}") from exc
    if not local_path.is_file():
        raise FileNotFoundError(f"{chapter_path.name}: referenced image does not exist: {raw_url}")
    return (
        "https://raw.githubusercontent.com/AshfaqAIML/Muslim-Character/main/"
        + relative_path.as_posix()
    )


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
    #    skipped; any other prose is kept verbatim as a leading paragraph.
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

    def objectives_from(idx: int) -> tuple[list[dict], int]:
        """The objectives block plus its verbatim lead-in paragraph."""
        lead_lines: list[str] = []
        items = []
        while idx < len(lines):
            line = lines[idx]
            if line.startswith("#"):
                break
            m = BULLET_RE.match(line)
            if m:
                items.append(strip_md(m.group(1)))
            else:
                text = strip_md(line)
                if text and OBJECTIVES_LEAD_RE.match(text):
                    lead_lines.append(text)
            idx += 1
        out: list[dict] = []
        if lead_lines:
            out.append(
                {
                    "type": "paragraph",
                    "data": {"text": "\n".join(lead_lines), "language": "ur"},
                }
            )
        out.append({"type": "learning_objectives", "data": {"items": items}})
        return out, idx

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

    def arabic_following(idx: int) -> tuple[dict | None, int]:
        """Consecutive Qur'anic/Hadith Arabic lines after a lead-in label,
        joined with newlines (verse sequences may be separated by blanks).
        The first line is accepted on the label's structural context
        (Arabic script); continuation lines must be densely diacritised —
        Urdu prose shares the Arabic script but is not vocalised, so the
        diacritic check ends the quotation before the following labels."""
        j = idx
        pieces: list[str] = []
        while j < len(lines):
            raw = lines[j]
            if not raw.strip():
                j += 1
                continue
            if raw.startswith("#"):
                break
            text = strip_md(raw)
            ok = is_arabic(text) if not pieces else is_quranic_arabic(text)
            if not ok:
                break
            if pieces:
                pieces.append("\n")
            pieces.append(text)
            j += 1
        if not pieces:
            return None, idx
        return ({"type": "arabic_text", "data": {"text": "".join(pieces)}}), j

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
                out_blocks, i = objectives_from(i + 1)
                blocks.extend(out_blocks)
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
            if level == 2 and ACTIVITY_RE.match(text):
                # YE-03 activities are level-2 „سرگرمی“ sections
                block, i = activity_from(i + 1, text)
                blocks.append(block)
                continue
            if level == 2:
                in_references = text in REFS_ENTER
            elif level == 3:
                in_references = text in REFS_ENTER

            blocks.append(
                {"type": "heading", "data": {"text": text, "level": min(level, 4)}}
            )
            i += 1
            continue

        # ---- markdown images -------------------------------------------------
        image_match = IMAGE_RE.match(line.strip())
        if image_match:
            flush_paragraph(para_buf)
            alt = strip_md(image_match.group(1)) or "تعلیمی تصویر"
            raw_url = image_match.group(2).strip()
            caption = strip_md(image_match.group(3)) if image_match.group(3) else ""
            next_idx = i + 1
            if next_idx < len(lines):
                italic_match = ITALIC_LINE_RE.match(lines[next_idx].strip())
                if italic_match:
                    caption = strip_md(italic_match.group(1))
                    next_idx += 1
            blocks.append(
                {
                    "type": "image",
                    "data": {
                        "url": resolve_image_url(path, raw_url),
                        "alt": alt,
                        "caption": caption or alt,
                        "align": "center",
                    },
                }
            )
            i = next_idx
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
            elif label in ARABIC_LEAD_LABELS:
                # verbatim label paragraph (with any inline content, e.g.
                # „عربی متن: سورۃ العلق، آیات 1–5“), then the Arabic passage
                blocks.append(
                    {
                        "type": "paragraph",
                        "data": {
                            "text": f"{label}: {rest}" if rest else f"{label}:",
                            "language": "ur",
                        },
                    }
                )
                arabic_block, j = arabic_following(i + 1)
                if arabic_block is not None:
                    blocks.append(arabic_block)
                    i = j - 1  # the branch ends with i += 1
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
            # „**عربی متن: سورۃ العلق، آیات 1–5**“ — a lead-in label whose
            # content sits inside the bold span (no BOLD_LABEL_RE match).
            lead_label = next(
                (lb for lb in ARABIC_LEAD_LABELS if text.startswith(lb + ":")),
                None,
            )
            if lead_label:
                blocks.append(
                    {
                        "type": "paragraph",
                        "data": {"text": strip_md(text), "language": "ur"},
                    }
                )
                arabic_block, j = arabic_following(i + 1)
                if arabic_block is not None:
                    blocks.append(arabic_block)
                    i = j - 1  # the branch ends with i += 1
            elif is_quranic_arabic(text):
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
            content = bl.group(1)
            if in_references:
                lkm = MD_LINK_RE.match(content.strip())
                if lkm:
                    # locator link bullet: citation „label: url“
                    blocks.append(cite([f"{lkm.group(1).strip()}: {lkm.group(2).strip()}"]))
                else:
                    blocks.append(cite([strip_md(content)]))
            else:
                blocks.append(
                    {
                        "type": "paragraph",
                        "data": {"text": strip_md(content), "language": "ur"},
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


def parse_toc_outline() -> list[dict]:
    """The approved twelve-chapter TOC (title + provisional slug per order)."""
    chapters: list[str] = []
    in_toc = False
    for line in SPEC_FILE.read_text(encoding="utf-8").splitlines():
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
            chapters.append(title)
    if len(chapters) != TOTAL_CHAPTERS:
        sys.exit(f"YE-03 TOC parse error: expected {TOTAL_CHAPTERS} chapters, got {len(chapters)}")
    return [
        {"order": i + 1, "slug": YE03_SLUGS[i], "title": t}
        for i, t in enumerate(chapters)
    ]


def main() -> None:
    chapter_files = sorted(CHAPTERS_DIR.glob("CHAPTER-*.md"))
    if not chapter_files:
        raise SystemExit(f"no chapter manuscripts found in {CHAPTERS_DIR}")
    if len(chapter_files) > TOTAL_CHAPTERS:
        raise SystemExit(
            f"expected at most {TOTAL_CHAPTERS} chapter files, found {len(chapter_files)}"
        )

    outline = parse_toc_outline()
    drafted_orders: set[int] = set()

    chapters = []
    for idx, path in enumerate(chapter_files, start=1):
        parsed = parse_chapter(path)
        # Manuscript slugs derive from the file names (the placeholder's
        # provisional TOC slug yields to the manuscript's own through the
        # seed's placeholder-upgrade rule).
        slug = re.sub(r"^chapter-\d+-", "", path.stem.lower()).replace("_", "-")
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
        drafted_orders.add(idx)

    # Planned outline rows for the chapters not yet drafted (approved TOC).
    for entry in outline:
        if entry["order"] in drafted_orders:
            continue
        chapters.append(
            {
                "order": entry["order"],
                "slug": entry["slug"],
                "title": entry["title"],
                "summary": None,
                "readingMinutes": None,
                "status": "PLANNED",
                "blocks": [],
            }
        )
    chapters.sort(key=lambda c: c["order"])

    drafted = len(drafted_orders)
    remaining = TOTAL_CHAPTERS - drafted
    if drafted > 0:
        drafted_part = (
            f"Chapters 1–{drafted} are shared as clearly-labelled editorial "
            "drafts — first-pass rewrites with the answer keys recorded "
            "separately as teacher material — and "
        )
        drafted_desc = (
            f"chapters 1–{drafted} here are first-pass Urdu editorial drafts "
            "with separate answer keys kept as teacher material, and "
        )
    else:
        drafted_part = (
            "No chapter manuscript has been drafted yet; the twelve-chapter "
            "outline is carried as planned entries. "
        )
        drafted_desc = "no chapter manuscript exists yet; "
    if remaining > 0:
        outline_part = (
            f"chapters {drafted + 1}–{TOTAL_CHAPTERS} carry the approved "
            "twelve-chapter outline as planned entries."
        )
        outline_desc = (
            f"chapters {drafted + 1}–{TOTAL_CHAPTERS} are planned entries "
            "carrying the approved outline only."
        )
    else:
        outline_part = "the full twelve-chapter outline is drafted."
        outline_desc = "the full first drafting pass exists."

    summary = (
        "The A07 course's Young Explorers Seerah book, in Urdu. "
        + drafted_part
        + outline_part
        + " Printed-source collation, educational and qualified scholarly "
        "review are still outstanding."
    )
    description = (
        "میرے محبوب نبی حضرت محمد ﷺ introduces Young Explorers (ages 7–10) "
        "to the blessed life of Prophet Muhammad ﷺ — his call, the major "
        "events of his life, his mercy, truthfulness, trustworthiness, "
        "worship, family conduct and beautiful character — placed in Year "
        "One, Term Three of the pathway. The twelve-chapter outline is an "
        "approved editorial proposal: "
        + drafted_desc
        + outline_desc
        + " Nothing in this book has been verified against printed editions "
        "or reviewed by qualified scholars. Course mapping follows the "
        "documented working crosswalk to A07 (Seerah and Shama'il)."
    )

    book = {
        "code": "YE-03",
        "slug": "ye-03",
        "title": "میرے محبوب نبی حضرت محمد ﷺ",
        "titleEn": "My Beloved Prophet Muhammad ﷺ",
        "summary": summary,
        "description": description,
        "chapters": chapters,
    }

    # ---- validation guards ------------------------------------------------
    long_citations = [
        (c["order"], len(b["data"]["citationText"]))
        for c in chapters
        for b in c["blocks"]
        if b["type"] == "reference_citation" and len(b["data"]["citationText"]) > 1000
    ]
    if long_citations:
        raise SystemExit(f"citations exceed 1000 chars: {long_citations[:3]}")
    long_objectives = [
        (c["order"], len(item))
        for c in chapters
        for b in c["blocks"]
        if b["type"] == "learning_objectives"
        for item in b["data"]["items"]
        if len(item) > 500
    ]
    if long_objectives:
        raise SystemExit(f"objective items exceed 500 chars: {long_objectives[:3]}")

    # ---- report -----------------------------------------------------------
    print(f"chapters: {drafted} drafted, {remaining} planned outline rows")
    for ch in chapters:
        types: dict[str, int] = {}
        for b in ch["blocks"]:
            types[b["type"]] = types.get(b["type"], 0) + 1
        print(
            f"  {ch['order']:>2}. [{ch['status']:<7}] {ch['slug']:<44} "
            f"{len(ch['blocks']):>3} blocks · {str(ch['readingMinutes']):>4} min · "
            f"{', '.join(f'{k}:{v}' for k, v in sorted(types.items())) or '—'}"
        )

    # ---- emit TS ------------------------------------------------------------
    lines = [
        "/**",
        " * YE-03 book seed — My Beloved Prophet Muhammad ﷺ (Urdu, Young",
        " * Explorers introductory Seerah book, working crosswalk to course",
        " * A07 — Seerah and Shama'il).",
        " *",
        " * GENERATED by scripts/extract-ye03-book-seed.py — do not edit by hand.",
        " * Sources: curriculum/textbooks/YE-03-MY-BELOVED-PROPHET-MUHAMMAD/chapters/",
        f" * CHAPTER-01…{drafted:02d}.md (first-pass Urdu editorial drafts converted verbatim;"
        " * Markdown image blocks retain approved image URLs, alt text and",
        " * captions; answer keys stay out of the reader. TOC from the approved",
        " * twelve-chapter TOC in BOOK_SPECIFICATION_AND_PROPOSED_TOC_v1.0.md",
        " * (planned outline rows for the chapters not yet drafted).",
        " *",
        " * Chapter status: DRAFT chapters are readable in the public-draft",
        " * reader with an honest banner; PLANNED rows carry the approved",
        " * outline only. Printed-source collation, educational and",
        " * scholarly review are outstanding for the whole book.",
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
        '  status: "DRAFT" | "PLANNED";',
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
        f"export const ye03Book: SeedBook = {json.dumps(book, ensure_ascii=False, indent=2)};",
        "",
    ]
    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {OUT_FILE.relative_to(REPO)}")


if __name__ == "__main__":
    main()
