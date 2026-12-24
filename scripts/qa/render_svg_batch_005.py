#!/usr/bin/env python3
"""Render D01-D08 SVGs after XML, RTL, group-shadow and D08 card text-layout corrections; never auto-approve."""
from __future__ import annotations

import json
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree as ET

from PIL import Image, ImageDraw, ImageFont

COURSE_EXPECTED = {
    "D01": 24,
    "D02": 32,
    "D03": 28,
    "D04": 32,
    "D05": 30,
    "D06": 30,
    "D07": 28,
    "D08": 28,
}
EXPECTED_FILES = sum(COURSE_EXPECTED.values())
OUT = Path("qa-output/svg-batch-005")
RENDERS = OUT / "renders"
SHEETS = OUT / "contact-sheets"
RENDERS.mkdir(parents=True, exist_ok=True)
SHEETS.mkdir(parents=True, exist_ok=True)


def local(tag: str) -> str:
    return tag.rsplit("}", 1)[-1].lower()


def main() -> int:
    files = sorted(
        path
        for path in Path("courses").glob("D0[1-8]-*")
        for path in path.rglob("*.svg")
    )
    counts = Counter(path.parts[1][:3] for path in files)
    count_matches = len(files) == EXPECTED_FILES and all(
        counts.get(course, 0) == expected
        for course, expected in COURSE_EXPECTED.items()
    )

    records = []
    render_errors = []
    for index, path in enumerate(files, 1):
        course = path.parts[1][:3]
        record = {
            "path": str(path),
            "course": course,
            "render": "pending",
        }
        try:
            root = ET.parse(path).getroot()
            tags = [local(element.tag) for element in root.iter()]
            source = path.read_text(encoding="utf-8")
            record.update({
                "xml_valid": True,
                "viewBox": root.attrib.get("viewBox"),
                "width": root.attrib.get("width"),
                "height": root.attrib.get("height"),
                "title_count": tags.count("title"),
                "desc_count": tags.count("desc"),
                "text_nodes": tags.count("text"),
                "script_count": tags.count("script"),
                "foreign_object_count": tags.count("foreignobject"),
                "embedded_image_count": tags.count("image"),
                "rtl_chars": bool(re.search(r"[\u0600-\u06FF]", source)),
            })
            if not record["viewBox"]:
                record.setdefault("warnings", []).append("missing viewBox")
            if record["title_count"] == 0:
                record.setdefault("warnings", []).append("missing SVG title")
            if record["desc_count"] == 0:
                record.setdefault("warnings", []).append("missing SVG description")
            if record["script_count"]:
                record.setdefault("warnings", []).append("contains script element")
            if record["foreign_object_count"]:
                record.setdefault("warnings", []).append("contains foreignObject")

            png = RENDERS / f"{index:03d}-{path.stem}.png"
            command = [
                "inkscape", str(path), "--export-type=png",
                "--export-width=1200", f"--export-filename={png}",
            ]
            result = subprocess.run(
                command, capture_output=True, text=True, timeout=90
            )
            if result.returncode != 0 or not png.exists():
                raise RuntimeError(
                    (result.stderr or result.stdout or "Inkscape render failed")[-2000:]
                )
            with Image.open(png) as rendered:
                record["rendered_size"] = list(rendered.size)
            record["render"] = "success"
            record["render_file"] = str(png)
        except Exception as exc:
            record["render"] = "failed"
            record["error"] = str(exc)
            render_errors.append({"path": str(path), "error": str(exc)})
        records.append(record)

    # Review sheets contain four thumbnails each; original PNG renders are retained.
    font = ImageFont.load_default()
    tile_width, tile_height = 720, 500
    groups = [records[index:index + 4] for index in range(0, len(records), 4)]
    for page, group in enumerate(groups, 1):
        sheet = Image.new("RGB", (tile_width * 2, tile_height * 2), "#f3f4f6")
        draw = ImageDraw.Draw(sheet)
        for position, record in enumerate(group):
            x = (position % 2) * tile_width
            y = (position // 2) * tile_height
            draw.rectangle(
                (x + 5, y + 5, x + tile_width - 5, y + tile_height - 5),
                fill="white", outline="#9ca3af", width=2,
            )
            title = f'{record["course"]} | {Path(record["path"]).name}'
            draw.text((x + 14, y + 12), title[:100], fill="#111827", font=font)
            if record["render"] == "success":
                with Image.open(record["render_file"]) as rendered:
                    rendered = rendered.convert("RGB")
                    rendered.thumbnail(
                        (tile_width - 28, tile_height - 54),
                        Image.Resampling.LANCZOS,
                    )
                    px = x + (tile_width - rendered.width) // 2
                    py = y + 40 + (tile_height - 54 - rendered.height) // 2
                    sheet.paste(rendered, (px, py))
            else:
                message = "RENDER FAILED: " + record.get("error", "")
                draw.text((x + 20, y + 70), message[:180], fill="#b91c1c", font=font)
        sheet.save(
            SHEETS / f"contact-sheet-{page:02d}.jpg",
            quality=90, optimize=True,
        )

    summary = {
        "batch": "005",
        "scope": "D01-D08",
        "files_found": len(files),
        "expected_files": EXPECTED_FILES,
        "course_expected": COURSE_EXPECTED,
        "course_found": {course: counts.get(course, 0) for course in COURSE_EXPECTED},
        "count_matches": count_matches,
        "render_success": sum(item["render"] == "success" for item in records),
        "render_failed": len(render_errors),
        "xml_invalid": sum(not item.get("xml_valid", False) for item in records),
        "missing_viewBox": sum(not item.get("viewBox") for item in records),
        "missing_title": sum(item.get("title_count", 0) == 0 for item in records),
        "missing_desc": sum(item.get("desc_count", 0) == 0 for item in records),
        "scripts": sum(item.get("script_count", 0) > 0 for item in records),
        "foreignObjects": sum(item.get("foreign_object_count", 0) > 0 for item in records),
        "contact_sheets": len(groups),
        "render_errors": render_errors,
        "records": records,
        "note": "A successful render is not visual approval. Human inspection is required.",
    }
    (OUT / "manifest.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    lines = [
        "# SVG Visual QA — Batch 005 (D01–D08)",
        "",
        f"- Files discovered: **{len(files)} / {EXPECTED_FILES} expected**",
        f"- Strict total and per-course count check: **{count_matches}**",
        f"- Inkscape renders successful: **{summary['render_success']}**",
        f"- Inkscape renders failed: **{summary['render_failed']}**",
        f"- Invalid XML: **{summary['xml_invalid']}**",
        f"- Missing viewBox: **{summary['missing_viewBox']}**",
        f"- Missing SVG title / description: **{summary['missing_title']} / {summary['missing_desc']}**",
        f"- Contact sheets: **{len(groups)}** (four files per sheet, except final sheet)",
        "",
        "## Per-course inventory",
        "",
    ]
    for course, expected in COURSE_EXPECTED.items():
        lines.append(
            f"- {course}: {counts.get(course, 0)} / {expected} SVG files"
        )
    lines += [
        "",
        "**Important:** This report checks XML structure and Inkscape rendering. It does not approve visual quality, Urdu/Arabic shaping, factual accuracy, accessibility, responsive/mobile layout or print legibility.",
        "",
        "## Per-file warnings",
    ]
    warning_count = 0
    for record in records:
        warnings = record.get("warnings", [])
        if record["render"] == "failed" or warnings:
            warning_count += 1
            path_label = chr(96) + record["path"] + chr(96)
            details = ", ".join(warnings) if warnings else record.get("error", "")
            lines.append(
                f"- {path_label}: render={record['render']}; {details}"
            )
    if warning_count == 0:
        lines.append("- No structural warnings or render failures recorded.")
    (OUT / "report.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    printable = {key: value for key, value in summary.items()
                 if key not in ("records", "render_errors")}
    print(json.dumps(printable, ensure_ascii=False))
    return 1 if render_errors or not count_matches else 0


if __name__ == "__main__":
    sys.exit(main())
