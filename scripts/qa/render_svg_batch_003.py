#!/usr/bin/env python3
"""Render the B01-B06 SVG set for human visual QA; do not auto-approve artwork."""
from __future__ import annotations
import json, re, subprocess, sys, traceback
from pathlib import Path
from xml.etree import ElementTree as ET
from PIL import Image, ImageDraw, ImageFont

PREFIXES = ("B01-", "B02-", "B03-", "B04-", "B05-", "B06-")
OUT = Path("qa-output/svg-batch-003")
EXPECTED_FILES = 154
RENDERS = OUT / "renders"
SHEETS = OUT / "contact-sheets"
RENDERS.mkdir(parents=True, exist_ok=True)
SHEETS.mkdir(parents=True, exist_ok=True)

def local(tag: str) -> str:
    return tag.rsplit("}", 1)[-1].lower()

def main() -> int:
    files = sorted(p for p in Path("courses").glob("B0[1-6]-*") for p in p.rglob("*.svg"))
    records = []
    render_errors = []
    for i, path in enumerate(files, 1):
        rec = {"path": str(path), "course": path.parts[1][:3], "render": "pending"}
        try:
            root = ET.parse(path).getroot()
            tags = [local(e.tag) for e in root.iter()]
            rec.update({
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
                "rtl_chars": bool(re.search(r"[\u0600-\u06FF]", path.read_text(encoding="utf-8"))),
            })
            if not rec["viewBox"]:
                rec.setdefault("warnings", []).append("missing viewBox")
            if rec["title_count"] == 0:
                rec.setdefault("warnings", []).append("missing SVG title")
            if rec["desc_count"] == 0:
                rec.setdefault("warnings", []).append("missing SVG description")
            if rec["script_count"]:
                rec.setdefault("warnings", []).append("contains script element")
            if rec["foreign_object_count"]:
                rec.setdefault("warnings", []).append("contains foreignObject")
            png = RENDERS / f"{i:03d}-{path.stem}.png"
            cmd = ["inkscape", str(path), "--export-type=png", "--export-width=1200", f"--export-filename={png}"]
            run = subprocess.run(cmd, capture_output=True, text=True, timeout=90)
            if run.returncode != 0 or not png.exists():
                raise RuntimeError((run.stderr or run.stdout or "Inkscape render failed")[-2000:])
            with Image.open(png) as im:
                rec["rendered_size"] = list(im.size)
            rec["render"] = "success"
            rec["render_file"] = str(png)
        except Exception as exc:
            rec["render"] = "failed"
            rec["error"] = str(exc)
            render_errors.append({"path": str(path), "error": str(exc)})
        records.append(rec)

    # Four-image review sheets: two columns x two rows. Full renders are retained.
    font = ImageFont.load_default()
    tile_w, tile_h = 720, 500
    groups = [records[i:i+4] for i in range(0, len(records), 4)]
    for page, group in enumerate(groups, 1):
        sheet = Image.new("RGB", (tile_w*2, tile_h*2), "#f3f4f6")
        draw = ImageDraw.Draw(sheet)
        for j, rec in enumerate(group):
            x, y = (j % 2) * tile_w, (j // 2) * tile_h
            draw.rectangle((x+5, y+5, x+tile_w-5, y+tile_h-5), fill="white", outline="#9ca3af", width=2)
            title = f'{rec["course"]} | {Path(rec["path"]).name}'
            draw.text((x+14, y+12), title[:100], fill="#111827", font=font)
            if rec["render"] == "success":
                p = Path(rec["render_file"])
                with Image.open(p) as im:
                    im = im.convert("RGB")
                    im.thumbnail((tile_w-28, tile_h-54), Image.Resampling.LANCZOS)
                    px = x + (tile_w-im.width)//2
                    py = y + 40 + (tile_h-54-im.height)//2
                    sheet.paste(im, (px, py))
            else:
                draw.text((x+20, y+70), "RENDER FAILED: " + rec.get("error", "")[:180], fill="#b91c1c", font=font)
        sheet.save(SHEETS / f"contact-sheet-{page:02d}.jpg", quality=90, optimize=True)

    summary = {
        "batch": "003",
        "scope": "B01-B06",
        "files_found": len(files),
        "expected_files": EXPECTED_FILES,
        "count_matches": len(files) == EXPECTED_FILES,
        "render_success": sum(r["render"] == "success" for r in records),
        "render_failed": len(render_errors),
        "xml_invalid": sum(not r.get("xml_valid", False) for r in records),
        "missing_viewBox": sum(not r.get("viewBox") for r in records),
        "missing_title": sum(r.get("title_count", 0) == 0 for r in records),
        "missing_desc": sum(r.get("desc_count", 0) == 0 for r in records),
        "scripts": sum(r.get("script_count", 0) > 0 for r in records),
        "foreignObjects": sum(r.get("foreign_object_count", 0) > 0 for r in records),
        "contact_sheets": len(groups),
        "render_errors": render_errors,
        "records": records,
        "note": "A successful render is not visual approval. Human inspection is required."
    }
    (OUT / "manifest.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    lines = [
        "# SVG Visual QA — Batch 003 (B01–B06)",
        "",
        f'- Files discovered: **{len(files)} / {EXPECTED_FILES} expected**',
        f'- Scope count matches: **{summary["count_matches"]}**',
        f'- Inkscape renders successful: **{summary["render_success"]}**',
        f'- Inkscape renders failed: **{summary["render_failed"]}**',
        f'- Invalid XML: **{summary["xml_invalid"]}**',
        f'- Missing viewBox: **{summary["missing_viewBox"]}**',
        f'- Missing SVG title / description: **{summary["missing_title"]} / {summary["missing_desc"]}**',
        f'- Contact sheets: **{len(groups)}** (four files per sheet, except final sheet)',
        "",
        "**Important:** This report checks parsing and rendering only. It does not approve visual quality, Urdu/Arabic shaping, factual accuracy, accessibility, mobile layout or print legibility.",
        "",
        "## Per-file warnings",
    ]
    for rec in records:
        warnings = rec.get("warnings", [])
        if rec["render"] == "failed" or warnings:
            lines.append(f'- `{rec["path"]}`: render={rec["render"]}; ' + (", ".join(warnings) if warnings else rec.get("error", "")))
    if not any(r.get("warnings") or r["render"] == "failed" for r in records):
        lines.append("- No structural warnings or render failures recorded.")
    (OUT / "report.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(json.dumps({k:v for k,v in summary.items() if k not in ("records","render_errors")}, ensure_ascii=False))
    return 1 if render_errors or len(files) != EXPECTED_FILES else 0

if __name__ == "__main__":
    sys.exit(main())
