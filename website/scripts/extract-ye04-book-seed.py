#!/usr/bin/env python3
"""
extract-ye04-book-seed.py — convert the preserved YE-04 textbook chapters
into structured seed data for the digital library (CAT-04: the YE-04
manuscript sync into the reader; same treatment as YE-01/YE-03 before it).

Source of truth (never modified, never invented):
  courses/YE-04-DISCOVERING-ISLAM-MY-FIRST-ISLAMIC-BELIEFS/chapters/
  CHAPTER-01…12.md
  (the owner's first-pass Urdu editorial drafts; answer keys live
  separately in chapters/answer-keys/ as teacher material and are not
  part of the reader)

All twelve chapters of the approved twelve-chapter TOC are drafted, so the
seed carries twelve DRAFT chapters and no planned outline rows. The former
bare planned-books placeholder for YE-04 (which claimed "no specification,
manuscript or chapter outline exists yet") is retired by adding YE-04 to
the planned-books generator's SKIP_CODES.

The YE-04 manuscript dialect (compared with YE-03):
  - Front-matter labels are English: **Book:**, **Pathway:**,
    **Chapter status:**, **Primary language:** — skipped as book-level data
  - No Urdu front-matter labels and no chapter summary line (summary=None)
  - Objectives heading „اس باب میں ہم کیا سیکھیں گے؟“ with the lead-in
    „اس باب کے بعد آپ:“ — identical handling to YE-03
  - Vocabulary title „اہم الفاظ“ with a two-column table — identical
  - Activities at level 2 („## سرگریمی — …“) — identical
  - „## بصری خاکہ — …“ image sections with original SVG visuals in
    ../assets/YE04-CHNN-*.svg — resolved to raw.githubusercontent URLs
  - Assessment section „## اپنی سمجھ جانچیں“ with level-3 subsections
    (سوالات، درست یا غلط، ملائیں) — level-3 headings kept as headings
  - References section „## حوالہ جات اور مزید مطالعہ“ with NUMBERED
    entries carrying inline markdown locator links; each numbered entry
    becomes a reference citation with its URL made explicit, and the
    closing **ماخذی احتیاط:** note is preserved as a citation

Run from website/:  python3 ../scripts/extract-ye04-book-seed.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

REPO = Path(__file__).resolve().parent.parent.parent
TEXTBOOK_DIR = REPO / "courses" / "YE-04-DISCOVERING-ISLAM-MY-FIRST-ISLAMIC-BELIEFS"
CHAPTERS_DIR = TEXTBOOK_DIR / "chapters"
OUT_FILE = REPO / "website" / "prisma" / "seed-data" / "ye04-book.ts"

ARABIC_RE = re.compile(r"[\u0600-\u06FF]")
DIACRITIC_RE = re.compile(r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]")
BOLD_LABEL_RE = re.compile(r"^\*\*([^*]+?):?\*\*\s*(.*)$")
HEADING_RE = re.compile(r"^(#{1,4})\s+(.*)$")
BULLET_RE = re.compile(r"^\s*[-*]\s+(.*)$")
NUMBERED_RE = re.compile(r"^(\d+)[.)]\s+(.*)$")
URL_RE = re.compile(r"^https?://\S+$")
MD_LINK_RE = re.compile(r"\[([^\]]+)\]\((https?://[^\s)]+)\)")
IMAGE_RE = re.compile(r'^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$')
ITALIC_LINE_RE = re.compile(r"^\*([^*].*?)\*$")
TABLE_ROW_RE = re.compile(r"^\s*\|(.+)\|\s*$")
TABLE_SEP_RE = re.compile(r"^\s*\|[\s:|-]+\|\s*$")

OBJECTIVES_RE = re.compile(r"باب میں ہم کیا سیکھیں گے\؟$")
OBJECTIVES_LEAD_RE = re.compile(r"^اس باب کے بعد")
VOCAB_TITLES = {"اہم الفاظ", "اہم اصطلاحات", "نئے الفاظ"}
ACTIVITY_RE = re.compile(r"^سرگرمی\b")
REFS_ENTER = {"حوالہ جات اور مزید مطالعہ", "مزید سیکھنے کے لیے", "مزید مطالعہ"}
CAUTION_LABEL = "ماخذی احتیاط"
# Front-matter metadata labels — book-level data, skipped in the reader.
# YE-04 uses English labels; the YE-03 Urdu set is kept for safety.
FRONT_LABELS = {
    # English labels (chapters 1-4 dialect)
    "Book", "Pathway", "Chapter status", "Primary language",
    # Urdu labels (later chapters' dialect)
    "کتاب", "کتابی شناخت", "کورس", "کتابی سلسلہ", "تعلیمی مرحلہ",
    "عمر", "زبان", "نوعیت", "حیثیت", "باب", "اداریاتی حیثیت",
    "ادارتی حیثیت", "بنیادی موضوع", "موضوع",
    "انگریزی عنوان", "راستہ",
}

TOTAL_CHAPTERS = 12
READING_WPM = 120  # conservative Urdu Nastaliq reading speed


def is_arabic(text: str) -> bool:
    arabic = len(ARABIC_RE.findall(text))
    return arabic > 0 and arabic / max(len(text), 1) > 0.35


def is_quranic_arabic(text: str) -> bool:
    if not is_arabic(text):
        return False
    arabic = len(ARABIC_RE.findall(text))
    diacritics = len(DIACRITIC_RE.findall(text))
    return diacritics / max(arabic, 1) >= 0.15


def strip_md(text: str) -> str:
    return (
        text.replace("**", "").replace("__", "").replace("*", "").strip()
    )


def parse_table_row(line: str) -> list[str]:
    return [c.strip() for c in line.strip().strip("|").split("|")]


def resolve_image_url(chapter_path: Path, raw_url: str) -> str:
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


def visible_chars(blocks: list[dict]) -> int:
    """Urdu characters for the reading-time estimate."""
    n = 0
    for b in blocks:
        d = b["data"]
        if b["type"] in ("paragraph", "arabic_text"):
            n += len(d.get("text", ""))
        elif b["type"] == "learning_objectives":
            n += sum(len(x) for x in d.get("items", []))
        elif b["type"] == "vocabulary":
            n += sum(len(x.get("term", "")) + len(x.get("meaning", "")) for x in d.get("items", []))
        elif b["type"] == "table":
            n += sum(len(c) for row in d.get("rows", []) for c in row)
        elif b["type"] == "activity":
            n += len(d.get("instructions", ""))
        elif b["type"] == "reference_citation":
            n += len(d.get("citationText", ""))
    return n


def parse_chapter(path: Path) -> dict:
    lines = path.read_text(encoding="utf-8").splitlines()
    blocks: list[dict] = []

    i = 0
    while i < len(lines) and not lines[i].startswith("# "):
        i += 1
    if i >= len(lines):
        raise ValueError(f"{path.name}: no H1 title")
    title = strip_md(lines[i][2:])
    i += 1

    # Front matter before the first ##: metadata labels skipped (YE-04's
    # are book-level English labels); no summary line exists in this
    # manuscript dialect, so summary stays None.
    summary = None
    while i < len(lines) and not lines[i].startswith("##"):
        line = lines[i]
        if line.startswith("> "):
            line = line[2:]
        elif line.strip() == ">":
            i += 1
            continue
        m = BOLD_LABEL_RE.match(line)
        if m and (m.group(1).strip() in FRONT_LABELS):
            i += 1
            continue
        if m and m.group(1).strip() == "باب کا موضوع":
            summary = strip_md(m.group(2)) or None
            i += 1
            continue
        text = strip_md(line)
        if text:
            blocks.append({"type": "paragraph", "data": {"text": text, "language": "ur"}})
        i += 1

    in_references = False

    def flush_paragraph(buf: list[str]) -> None:
        text = "\n".join(strip_md(l) for l in buf if strip_md(l))
        if text:
            blocks.append({"type": "paragraph", "data": {"text": text, "language": "ur"}})
        buf.clear()

    def objectives_from(idx: int) -> tuple[list[dict], int]:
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
            out.append({"type": "paragraph", "data": {"text": "\n".join(lead_lines), "language": "ur"}})
        out.append({"type": "learning_objectives", "data": {"items": items}})
        return out, idx

    def activity_from(idx: int, title_text: str) -> tuple[dict, int]:
        raw: list[str] = []
        while idx < len(lines) and not lines[idx].startswith("#"):
            raw.append(lines[idx])
            idx += 1
        instructions = "\n".join(strip_md(l) for l in raw if strip_md(l))
        return (
            {"type": "activity", "data": {"title": strip_md(title_text), "instructions": instructions, "materials": []}},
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

    def citation_from_numbered(text: str) -> dict:
        """A references-section numbered entry: keep the text verbatim with
        markdown link targets made explicit (label: url)."""
        parts: list[str] = []
        last = 0
        for m in MD_LINK_RE.finditer(text):
            parts.append(text[last:m.start()])
            parts.append(f"{m.group(1)}: {m.group(2)}")
            last = m.end()
        parts.append(text[last:])
        citation_text = "".join(parts)
        return {"type": "reference_citation", "data": {"citationText": citation_text}}

    para_buf: list[str] = []
    while i < len(lines):
        line = lines[i]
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
                        blocks.append({"type": "heading", "data": {"text": text, "level": level}})
                        blocks.append({"type": "vocabulary", "data": {"items": items}})
                        i = k
                        continue
            if level == 2 and ACTIVITY_RE.match(text):
                block, i = activity_from(i + 1, text)
                blocks.append(block)
                continue
            if level == 2:
                in_references = text in REFS_ENTER
            elif level == 3:
                in_references = text in REFS_ENTER

            blocks.append({"type": "heading", "data": {"text": text, "level": min(level, 4)}})
            i += 1
            continue

        # ---- markdown images ----------------------------------------------
        image_match = IMAGE_RE.match(line.strip())
        if image_match:
            flush_paragraph(para_buf)
            alt = strip_md(image_match.group(1)) or "تعلیمی خاکہ"
            raw_url = image_match.group(2).strip()
            caption = strip_md(image_match.group(3)) if image_match.group(3) else ""
            next_idx = i + 1
            caption_idx = next_idx
            while caption_idx < len(lines) and not lines[caption_idx].strip():
                caption_idx += 1
            if caption_idx < len(lines):
                italic_match = ITALIC_LINE_RE.match(lines[caption_idx].strip())
                if italic_match:
                    caption = strip_md(italic_match.group(1))
                    next_idx = caption_idx + 1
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

        # ---- tables -------------------------------------------------------
        if TABLE_ROW_RE.match(line):
            flush_paragraph(para_buf)
            tbl, i = table_from(i)
            blocks.append(tbl)
            continue

        # ---- blank lines / rules ------------------------------------------
        if not line.strip():
            flush_paragraph(para_buf)
            i += 1
            continue
        if re.match(r"^\s*---+\s*$", line):
            flush_paragraph(para_buf)
            i += 1
            continue

        # ---- references mode ----------------------------------------------
        if in_references:
            flush_paragraph(para_buf)
            nm = NUMBERED_RE.match(line.strip())
            bm = BOLD_LABEL_RE.match(line)
            if nm:
                blocks.append(citation_from_numbered(strip_md(nm.group(2))))
                i += 1
                continue
            if bm and bm.group(1).strip() == CAUTION_LABEL:
                rest = strip_md(bm.group(2))
                blocks.append(
                    {"type": "reference_citation", "data": {"citationText": f"ماخذی احتیاط: {rest}" if rest else "ماخذی احتیاط"}}
                )
                i += 1
                continue
            text = strip_md(line)
            if text:
                blocks.append(citation_from_numbered(text))
            i += 1
            continue

        # ---- standalone Arabic quotation lines ------------------------------
        # YE-04 quotes Qur'anic and Kalimah text as bare (sometimes bold-
        # wrapped) lines. A densely diacritised Arabic line is a quotation;
        # undiacritised Arabic-script lines are ordinary Urdu prose and
        # stay paragraphs. Consecutive quotation lines join.
        text_candidate = strip_md(line)
        if is_quranic_arabic(text_candidate):
            flush_paragraph(para_buf)
            pieces = [text_candidate]
            j = i + 1
            while j < len(lines):
                nxt = lines[j]
                if not nxt.strip():
                    j += 1
                    continue
                if nxt.startswith("#") or IMAGE_RE.match(nxt.strip()):
                    break
                nxt_text = strip_md(nxt)
                if not is_quranic_arabic(nxt_text):
                    break
                pieces.append("\n")
                pieces.append(nxt_text)
                j += 1
            blocks.append({"type": "arabic_text", "data": {"text": "".join(pieces)}})
            i = j
            continue

        # ---- plain paragraph text ------------------------------------------
        para_buf.append(line)
        i += 1

    flush_paragraph(para_buf)

    minutes = max(1, round(visible_chars(blocks) / (READING_WPM * 4)))
    return {"title": title, "summary": summary, "readingMinutes": minutes, "blocks": blocks}


def main() -> None:
    chapter_files = sorted(CHAPTERS_DIR.glob("CHAPTER-*.md"))
    if not chapter_files:
        raise SystemExit(f"no chapter manuscripts found in {CHAPTERS_DIR}")
    if len(chapter_files) != TOTAL_CHAPTERS:
        raise SystemExit(
            f"expected {TOTAL_CHAPTERS} chapter files, found {len(chapter_files)}"
        )

    chapters = []
    for idx, path in enumerate(chapter_files, start=1):
        parsed = parse_chapter(path)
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

    summary = (
        "The A02 course's child-level pathway edition, in Urdu. All twelve "
        "chapters are shared as clearly-labelled editorial drafts — first-pass "
        "manuscripts with the answer keys recorded separately as teacher "
        "material. Printed-source collation, educational and qualified "
        "scholarly review are still outstanding."
    )
    description = (
        "اسلام کی پہچان: میرے پہلے اسلامی عقائد introduces Young Explorers "
        "(ages 7–10) to Islam's essential beliefs in simple Urdu: what Islam "
        "and Iman are, the Shahadah, and the six articles of Iman — belief in "
        "Allah, His angels, His revealed books, His prophets, the Last Day and "
        "Divine decree — together with the five pillars and a closing revision "
        "plan. It is placed in Year One, Term Four of the pathway as the "
        "child-level edition of the A02 parent course (The Foundations of "
        "Iman), following the documented working crosswalk. All twelve "
        "chapters here are first-pass Urdu editorial drafts with separate "
        "answer keys kept as teacher material. Nothing in this book has been "
        "verified against printed editions or reviewed by qualified scholars, "
        "so every chapter is clearly labelled as an editorial draft."
    )

    seed = {
        "code": "YE-04",
        "slug": "ye-04",
        "title": "Discovering Islam: My First Islamic Beliefs",
        "summary": summary,
        "description": description,
        "chapters": chapters,
    }

    def ts(value, indent: int = 0) -> str:
        pad = "  " * indent
        if isinstance(value, dict):
            inner = ",\n".join(f"{pad}  {json.dumps(k)}: {ts(v, indent + 1)}" for k, v in value.items())
            return "{\n" + inner + f"\n{pad}}}"
        if isinstance(value, list):
            if not value:
                return "[]"
            inner = ",\n".join(f"{pad}  {ts(v, indent + 1)}" for v in value)
            return "[\n" + inner + f"\n{pad}]"
        return json.dumps(value, ensure_ascii=False)

    header = '''/**
 * YE-04 — Discovering Islam: My First Islamic Beliefs (seed data).
 * Generated file, do not edit by hand.
 * Generated by scripts/extract-ye04-book-seed.py from the preserved
 * manuscript:
 *   courses/YE-04-DISCOVERING-ISLAM-MY-FIRST-ISLAMIC-BELIEFS/chapters/
 *   (the owner's first-pass Urdu editorial drafts; the separate answer
 *   keys in chapters/answer-keys/ are teacher material and are not part
 *   of the reader).
 *
 * All twelve chapters of the approved twelve-chapter TOC are drafted and
 * seeded here as DRAFT with the honest editorial-draft banner (decision
 * progress-status/00-project-foundation/decisions/0003-public-draft-reading.md).
 * Nothing in this book is verified against printed editions or reviewed
 * by qualified scholars. The former bare planned-books placeholder for
 * YE-04 is retired (the placeholder's "no manuscript exists yet" copy
 * became false once the owner completed the drafts).
 *
 * Course mapping: A02 (The Foundations of Iman) — child-level pathway
 * edition, per the documented working crosswalk. Pathway: Young
 * Explorers, Year One, Term Four.
 */

'''
    body = "export const ye04Book = " + ts(seed) + ";\n"
    body = body.replace('"code"', '"code"').replace("'code'", '"code"')
    OUT_FILE.write_text(header + body, encoding="utf-8")

    n_blocks = sum(len(c["blocks"]) for c in chapters)
    n_images = sum(
        1 for c in chapters for b in c["blocks"] if b["type"] == "image"
    )
    n_cites = sum(
        1 for c in chapters for b in c["blocks"] if b["type"] == "reference_citation"
    )
    print(f"YE-04 seed written: 12 DRAFT chapters, {n_blocks} blocks, {n_images} images, {n_cites} citations")
    print(f"-> {OUT_FILE}")


if __name__ == "__main__":
    main()
