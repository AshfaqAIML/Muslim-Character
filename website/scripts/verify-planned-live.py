#!/usr/bin/env python3
"""
Live verification — planned-catalogue placeholders on the production site.

Run after the deployment that ships the planned-catalogue seed:
  python3 website/scripts/verify-planned-live.py

Checks (all against https://muslim-character.vercel.app):
  1. Public regressions: home, library, the two readable manuscripts.
  2. Library placeholder scope: "Reading now" / "In preparation" grouping,
     the 95-book / 505-chapter catalogue stats, links to placeholder pages.
  3. YE-03 placeholder page: Urdu title, in-preparation banner, 12 planned
     chapters, A07 course link.
  4. A05 course-level multi-volume placeholder: English title, volume plan,
     13 planned outline rows.
  5. Course pages assemble teaching outlines from placeholders (A07) and
     link their pathway editions.
  6. Pathway pages list their full planned book lists (Young Explorers).
  7. Honesty gates: a planned chapter never opens in the reader (the
     branded not-found body inside the PPR 200 shell), and the editorial
     drafts keep their honest banner.
"""

import sys
import re
import requests

BASE = "https://muslim-character.vercel.app"

failures = 0
passes = 0


def check(label, ok, detail=""):
    global failures, passes
    if ok:
        passes += 1
        print(f"PASS  {label}" + (f" — {detail}" if detail else ""))
    else:
        failures += 1
        print(f"FAIL  {label}" + (f" — {detail}" if detail else ""))


def get(path):
    r = requests.get(BASE + path, timeout=60)
    return r.status_code, r.text


def main():
    # ---- 1. Public regressions ------------------------------------------
    for path in ["/", "/library"]:
        status, body = get(path)
        check(f"GET {path} -> 200", status == 200, f"status={status}")

    status, body = get("/library/ye-01")
    check(
        "YE-01 remains a readable editorial draft",
        status == 200 and "Editorial draft" in body and "میرا پہلا سفر" in body,
    )
    status, body = get("/library/a02-01")
    check(
        "A02-01 remains a readable editorial draft",
        status == 200 and "Editorial draft" in body,
    )

    # ---- 2. Library placeholder scope ------------------------------------
    status, body = get("/library")
    check(
        "library groups Reading now / In preparation",
        status == 200
        and "Reading now" in body
        and "In preparation" in body
        and "planned catalogue" in body,
    )
    check(
        "library carries the full catalogue stats (95 books, 505 chapters)",
        "95 books in the catalogue" in body and "505 chapters listed" in body,
    )
    check(
        "library links placeholder pages (ye-03, a05, a01-01, af-14)",
        all(f'href="/library/{slug}"' in body for slug in ["ye-03", "a05", "a01-01", "af-14"]),
    )
    check(
        "library keeps the readable manuscripts first",
        body.find('href="/library/ye-01"') < body.find('href="/library/a01-01"'),
    )

    # ---- 3. YE-03 placeholder --------------------------------------------
    status, body = get("/library/ye-03")
    check("GET /library/ye-03 -> 200", status == 200, f"status={status}")
    check(
        "YE-03 shows the Urdu title and in-preparation banner",
        "میرے محبوب نبی حضرت محمد ﷺ" in body and "In preparation" in body,
    )
    check(
        "YE-03 lists its 12 planned chapters with Urdu titles",
        body.count(">Planned<") >= 12
        and "عرب کا تعارف اور مکہ مکرمہ" in body
        and "فتح مکہ" in body,
    )
    check(
        "YE-03 links to parent course A07 (working crosswalk)",
        'href="/courses/a07-seerah-and-shamail"' in body,
    )
    check(
        "YE-03 offers no Start reading button",
        "Start reading" not in body,
    )

    # ---- 4. A05 course-level placeholder ---------------------------------
    status, body = get("/library/a05")
    check("GET /library/a05 -> 200", status == 200, f"status={status}")
    check(
        "A05 shows the English outline title in preparation",
        "Understanding the Qur&#x27;s: A Guided Journey" in body
        or "Understanding the Qur'an: A Guided Journey" in body,
    )
    check(
        "A05 states the named three-volume plan",
        "Volume I: Foundational Surahs" in body,
    )
    check(
        "A05 lists 13 planned outline rows",
        body.count(">Planned<") >= 13,
    )

    # ---- 5. Course page outline -------------------------------------------
    status, body = get("/courses/a07-seerah-and-shamail")
    check("GET /courses/a07-seerah-and-shamail -> 200", status == 200, f"status={status}")
    check(
        "A07 course page assembles the placeholder teaching outline",
        "Arabia Before the Prophetic Mission" in body and "The Shama" in body,
    )
    check(
        "A07 course page links its four books (core, YE-03, YA-05, AF-03)",
        all(f'href="/library/{slug}"' in body for slug in ["a07", "ye-03", "ya-05", "af-03"]),
    )

    # ---- 6. Pathway listing ------------------------------------------------
    status, body = get("/pathways/young-explorers")
    check(
        "Young Explorers pathway lists all 8 titles",
        status == 200
        and all(f'href="/library/ye-0{n}"' in body for n in range(1, 9)),
    )

    # ---- 7. Honesty gates ---------------------------------------------------
    status, body = get("/read/ye-03/arab-and-makkah")
    check(
        "a planned chapter never opens in the reader (branded not-found body)",
        status == 200 and "Page not found" in body,  # PPR 200 shell, documented
    )
    status, body = get("/library/ye-03")
    check(
        "planned placeholder pages are honest about scholarship",
        "qualified scholarly review" in body or "scholarly review" in body,
    )

    print(f"\n{passes} passed, {failures} failed (planned-catalogue live checks)")
    if failures:
        sys.exit(1)


if __name__ == "__main__":
    main()
