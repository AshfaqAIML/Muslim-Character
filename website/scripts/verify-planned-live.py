#!/usr/bin/env python3
"""
Live verification — planned-catalogue placeholders and the YE-03 / YE-04
manuscript syncs on the production site.

Run after the deployment that ships the YE-04 manuscript-sync seed:
  python3 website/scripts/verify-planned-live.py

Checks (all against https://muslim-character.vercel.app):
  1. Public regressions: home, library, the four readable manuscripts.
  2. Library placeholder scope: "Reading now" / "In preparation" grouping,
     the 95-book / 541-chapter catalogue stats with 4 readable titles,
     links to placeholder pages.
  3. YE-03 public draft: Urdu title, editorial-draft banner, all twelve
     drafted chapters readable (chapters 7-12 upgraded from planned rows
     after the full YE-03 first-draft delivery), A07 course link.
  4. YE-04 public draft: book page with the "Draft chapters" badge and the
     honest scholarly-review banner, all twelve drafted chapters linked
     into the reader, chapter 1 opens with its Urdu title and the
     editorial-draft banner, and the A02 course crosswalk link.
  5. A05 course-level multi-volume placeholder: English title, volume plan,
     13 planned outline rows.
  6. Course pages assemble teaching outlines from placeholders (A07) and
     link their pathway editions.
  7. Pathway pages list their full planned book lists (Young Explorers).
  8. Honesty gates: a planned chapter never opens in the reader (the
     branded not-found body inside the PPR 200 shell), the drafted
     chapters keep their honest banner, non-drafted chapter slugs never
     open in the reader, and remaining planned rows (A05) stay clearly
     planned.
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
    # React splits text segments with comment markers; strip them so
    # literal substring assertions work on the rendered prose.
    text = r.text.replace("<!-- -->", "")
    return r.status_code, text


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
    status, body = get("/library/ye-04")
    check(
        "YE-04 is a readable editorial draft",
        status == 200 and "Editorial draft" in body and "اسلام کی پہچان" in body,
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
        "library carries the full catalogue stats (95 books, 541 chapters, 4 readable)",
        "95 books in the catalogue" in body
        and "541 chapters listed" in body
        and "4 titles readable now" in body,
    )
    check(
        "library links placeholder pages (ye-03, ye-04, a05, a01-01, af-14)",
        all(
            f'href="/library/{slug}"' in body
            for slug in ["ye-03", "ye-04", "a05", "a01-01", "af-14"]
        ),
    )
    check(
        "library keeps the readable manuscripts first",
        body.find('href="/library/ye-01"') < body.find('href="/library/a01-01"'),
    )

    # ---- 3. YE-03 public draft (CAT-03 manuscript sync) ------------------
    status, body = get("/library/ye-03")
    check("GET /library/ye-03 -> 200", status == 200, f"status={status}")
    check(
        "YE-03 shows the Urdu title with the draft-chapters badge",
        "میرے محبوب نبی حضرت محمد ﷺ" in body and "Draft chapters" in body,
    )
    check(
        "YE-03 shows the editorial-draft banner under scholarly review",
        "under scholarly review" in body,
    )
    check(
        "YE-03 links all twelve drafted chapters into the reader",
        body.count(">Editorial draft<") >= 12
        and 'href="/read/ye-03/arab-and-makkah"' in body
        and 'href="/read/ye-03/youth-honesty-and-trust"' in body
        and 'href="/read/ye-03/khadijah-marriage-and-support"' in body
        and 'href="/read/ye-03/cave-hira-first-revelation"' in body
        and 'href="/read/ye-03/beginning-of-islamic-call"' in body
        and 'href="/read/ye-03/trials-in-makkah-and-migration-to-abyssinia"' in body,
    )
    check(
        "YE-03 shows no planned rows left (chapters 7-12 now editorial drafts)",
        body.count(">Planned<") == 0
        and body.count(">Editorial draft<") >= 12
        and "مکہ میں آزمائشیں اور ہجرتِ حبشہ" in body,
    )
    check(
        "YE-03 offers the Start reading button",
        "Start reading" in body,
    )
    check(
        "YE-03 links to parent course A07 (working crosswalk)",
        'href="/courses/a07-seerah-and-shamail"' in body,
    )

    # ---- 4. YE-04 public draft (CAT-04 manuscript sync) ------------------
    status, body = get("/library/ye-04")
    check("GET /library/ye-04 -> 200", status == 200, f"status={status}")
    ye04_book_body = body
    check(
        "YE-04 shows the title with the draft-chapters badge",
        "Discovering Islam: My First Islamic Beliefs" in body
        and "Draft chapters" in body,
    )
    check(
        "YE-04 shows the editorial-draft banner under scholarly review",
        "under scholarly review" in body,
    )
    ye04_slugs = [
        "what-is-islam-and-iman",
        "shahadah-witness-of-islam",
        "belief-in-allah",
        "belief-in-angels",
        "revealed-books",
        "belief-in-prophets",
        "finality-of-prophethood",
        "belief-in-akhirah",
        "jannah-jahannam-mercy-justice",
        "qadar-and-effort",
        "five-pillars-of-islam",
        "iman-revision-learning-plan",
    ]
    check(
        "YE-04 links all twelve drafted chapters into the reader",
        body.count(">Editorial draft<") >= 12
        and all(f'href="/read/ye-04/{s}"' in body for s in ye04_slugs),
    )
    check(
        "YE-04 offers the Start reading button",
        "Start reading" in body,
    )
    check(
        "YE-04 links to parent course A02 (working crosswalk)",
        'href="/courses/a02-foundations-of-iman"' in body,
    )
    status, body = get("/read/ye-04/what-is-islam-and-iman")
    check(
        "YE-04 chapter 1 opens with the honest editorial-draft banner",
        status == 200
        and "Editorial draft" in body
        and "اسلام کیا ہے اور ایمان کیا ہے؟" in body,
    )
    check(
        "YE-04 book page is honest about scholarship",
        "qualified scholarly review" in ye04_book_body
        or "scholarly review" in ye04_book_body,
    )

    # ---- 5. A05 course-level placeholder ---------------------------------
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

    # ---- 6. Course page outline -------------------------------------------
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

    # ---- 7. Pathway listing ------------------------------------------------
    status, body = get("/pathways/young-explorers")
    check(
        "Young Explorers pathway lists all 8 titles",
        status == 200
        and all(f'href="/library/ye-0{n}"' in body for n in range(1, 9)),
    )

    # ---- 8. Honesty gates ---------------------------------------------------
    status, body = get("/read/ye-03/trials-in-makkah-and-hijrah-to-abyssinia")
    check(
        "a non-drafted chapter slug never opens in the reader (branded not-found body)",
        status == 200 and "Page not found" in body,  # PPR 200 shell, documented
    )
    status, body = get("/read/ye-03/cave-hira-first-revelation")
    check(
        "drafted YE-03 chapter 5 opens with the first-revelation verses",
        status == 200
        and "Editorial draft" in body
        and "غارِ حرا اور پہلی وحی" in body
        and "ٱقْرَأْ" in body,
    )
    status, body = get("/read/ye-03/arab-and-makkah")
    check(
        "drafted YE-03 chapter 1 opens with the honest editorial-draft banner",
        status == 200 and "Editorial draft" in body and "عرب کا تعارف اور مکہ مکرمہ" in body,
    )
    status, body = get("/read/ye-03/khadijah-marriage-and-support")
    check(
        "drafted YE-03 chapter 4 opens and cites its sources",
        status == 200 and "حوالہ: صحیح البخاری" in body and "sunnah.com" in body,
    )
    status, body = get("/read/ye-03/trials-in-makkah-and-migration-to-abyssinia")
    check(
        "drafted YE-03 chapter 7 opens with the honest editorial-draft banner",
        status == 200
        and "Editorial draft" in body
        and "مکہ میں آزمائشیں اور ہجرتِ حبشہ" in body,
    )
    status, body = get("/library/ye-03")
    check(
        "the YE-03 page is honest about scholarship",
        "qualified scholarly review" in body or "scholarly review" in body,
    )

    print(f"\n{passes} passed, {failures} failed (planned-catalogue live checks)")
    if failures:
        sys.exit(1)


if __name__ == "__main__":
    main()
