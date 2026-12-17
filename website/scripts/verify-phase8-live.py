#!/usr/bin/env python3
"""Live (deployed) verification of Phase 8 — CMS administration.

Run against the production deployment after a release:

    python3 website/scripts/verify-phase8-live.py [base-url]

The administration access key is read from the environment
(ADMIN_ACCESS_KEY) or from cache/admin-env.txt at the repository root
(git-ignored). The key and the session cookie value are never printed.

Checks (mirrors the local scripts/verify-phase8.ts at the HTTP level):
  1. Public route regressions (/, /courses, /library, book, reader).
  2. Anonymous administration paths are 307-redirected to /admin/login
     by the proxy with no admin bytes in the body.
  3. The sign-in page renders its configured state (access key form,
     not the "not configured" lock) and is noindexed.
  4. A wrong access key is refused without a session cookie.
  5. The real access key signs in through the deployed server action
     and issues a signed cookie (HttpOnly, Secure, SameSite=Lax).
  6. A tampered cookie is rejected (proxy signature check).
  7. Authenticated administration pages render with admin content and
     carry the noindex robots policy.
"""

from __future__ import annotations

import html
import os
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

import requests

BASE = (sys.argv[1] if len(sys.argv) > 1 else "https://muslim-character.vercel.app").rstrip("/")
PASS: list[str] = []
FAIL: list[str] = []


def check(ok: bool, label: str, detail: str = "") -> None:
    (PASS if ok else FAIL).append(label)
    print(f"  [{'PASS' if ok else 'FAIL'}] {label}" + (f" — {detail}" if detail and not ok else ""))


def load_access_key() -> str:
    env = os.environ.get("ADMIN_ACCESS_KEY")
    if env:
        return env.strip()
    keyfile = Path(__file__).resolve().parents[2] / "cache" / "admin-env.txt"
    if keyfile.exists():
        for line in keyfile.read_text(encoding="utf-8").splitlines():
            if line.startswith("ADMIN_ACCESS_KEY="):
                return line.split("=", 1)[1].strip()
    return ""


# Authenticated page checks: (path, h1 marker that only renders when the
# dashboard shell serves the page — the login page never contains these).
ADMIN_AUTH_PAGES = [
    ("/admin", "Overview"),
    ("/admin/courses", "Courses"),
    ("/admin/books", "volumes"),
    ("/admin/content", "Content editor"),
    ("/admin/media", "Media library"),
    ("/admin/settings", "Settings"),
    ("/admin/workflow", "Publishing workflow"),
    ("/admin/verification", "Source verification"),
]

ADMIN_ANON_PATHS = [
    "/admin",
    "/admin/courses",
    "/admin/courses/new",
    "/admin/courses/some-id",
    "/admin/books",
    "/admin/books/new",
    "/admin/chapters",
    "/admin/content",
    "/admin/media",
    "/admin/pathways",
    "/admin/reports",
    "/admin/schools",
    "/admin/settings",
    "/admin/users",
    "/admin/verification",
    "/admin/workflow",
    "/admin/assessments",
]

PUBLIC_PATHS = [
    "/",
    "/courses",
    "/library",
    "/library/a02-01",
    "/read/a02-01/what-is-iman",
]

ADMIN_MARKERS = ["Administration", "The Muslim Generation"]


def main() -> int:
    key = load_access_key()
    if not key:
        print("No ADMIN_ACCESS_KEY available (env or cache/admin-env.txt).")
        return 2

    session = requests.Session()
    session.headers["User-Agent"] = "tmg-phase8-live-verifier/1.0"

    print(f"Live Phase 8 verification against {BASE}\n")

    # ------------------------------------------------------------------
    print("1. Public route regressions")
    # ------------------------------------------------------------------
    for path in PUBLIC_PATHS:
        try:
            r = session.get(BASE + path, allow_redirects=False, timeout=30)
            check(r.status_code == 200, f"GET {path} -> 200", f"got {r.status_code}")
        except requests.RequestException as exc:
            check(False, f"GET {path} -> 200", str(exc))

    # ------------------------------------------------------------------
    print("\n2. Anonymous administration paths are gated by the proxy")
    # ------------------------------------------------------------------
    for path in ADMIN_ANON_PATHS:
        try:
            r = session.get(BASE + path, allow_redirects=False, timeout=30)
            ok = (
                r.status_code in (307, 303)
                and urlparse(r.headers.get("Location", "")).path == "/admin/login"
                and len(r.content or b"") < 500
            )
            check(ok, f"GET {path} anonymous -> 307 /admin/login, no admin bytes",
                  f"status {r.status_code}, location {r.headers.get('Location')}, {len(r.content or b'')} bytes")
        except requests.RequestException as exc:
            check(False, f"GET {path} anonymous -> 307 /admin/login", str(exc))

    # ------------------------------------------------------------------
    print("\n3. Sign-in page renders the configured state")
    # ------------------------------------------------------------------
    r = session.get(BASE + "/admin/login", timeout=30)
    body = r.text
    check(r.status_code == 200, "GET /admin/login -> 200", f"got {r.status_code}")
    check("Administration access key" in body, "configured state (access-key form shown)")
    check("Administration is locked" not in body, "no 'not configured' lock state")
    check('<meta name="robots" content="noindex' in body or "noindex" in body,
          "login page is noindexed")

    # ------------------------------------------------------------------
    print("\n4. Wrong access key is refused")
    # ------------------------------------------------------------------
    m = re.search(r"<form[^>]*>(.*?)</form>", body, re.S)
    hidden: dict[str, str] = {}
    if m:
        for tag in re.findall(r'<input[^>]*type="hidden"[^>]*>', m.group(1)):
            name = re.search(r'name="([^"]*)"', tag)
            value = re.search(r'value="([^"]*)"', tag)
            if name:
                hidden[html.unescape(name.group(1))] = html.unescape(value.group(1)) if value else ""
    check(bool(hidden), "progressive-enhancement action fields present in the form",
          "no hidden $ACTION fields found")

    wrong = dict(hidden)
    wrong["key"] = "definitely-not-the-access-key"
    # Server actions accept multipart form data; the Origin header is
    # required by the server-action CSRF check.
    r = session.post(BASE + "/admin/login",
                     files={k: (None, v) for k, v in wrong.items()},
                     headers={"Origin": BASE},
                     allow_redirects=False, timeout=60)
    check(r.status_code == 200, "wrong key POST re-renders the page", f"got {r.status_code}")
    check("That access key is not correct." in r.text, "wrong key refused with the safe error message")
    check("tmg_admin_session" not in r.headers.get("Set-Cookie", ""),
          "no session cookie issued for a wrong key")

    # ------------------------------------------------------------------
    print("\n5. Correct access key signs in through the deployed action")
    # ------------------------------------------------------------------
    good = dict(hidden)
    good["key"] = key
    r = session.post(BASE + "/admin/login",
                     files={k: (None, v) for k, v in good.items()},
                     headers={"Origin": BASE},
                     allow_redirects=False, timeout=60)
    set_cookie = r.headers.get("Set-Cookie", "")
    check(r.status_code in (303, 307), "login POST redirects to the dashboard",
          f"got {r.status_code}")
    check(urlparse(r.headers.get("Location", "")).path == "/admin",
          "redirect target is /admin", f"got {r.headers.get('Location')}")
    check("tmg_admin_session=" in set_cookie, "signed session cookie issued")
    check("HttpOnly" in set_cookie, "session cookie is HttpOnly")
    check("Secure" in set_cookie, "session cookie is Secure")
    check("SameSite=Lax" in set_cookie or "SameSite=lax" in set_cookie, "session cookie is SameSite=Lax")

    # ------------------------------------------------------------------
    print("\n6. A tampered session cookie is rejected")
    # ------------------------------------------------------------------
    token = session.cookies.get("tmg_admin_session")
    if token:
        tampered = requests.get(
            BASE + "/admin",
            cookies={"tmg_admin_session": token[:-2] + ("00" if token[-2:] != "00" else "11")},
            allow_redirects=False,
            timeout=30,
        )
        check(tampered.status_code in (307, 303), "tampered cookie -> 307 /admin/login",
              f"got {tampered.status_code}")
    else:
        check(False, "tampered cookie -> 307 /admin/login", "no session cookie to tamper with")

    # ------------------------------------------------------------------
    print("\n7. Authenticated administration pages render")
    # ------------------------------------------------------------------
    for path, marker in ADMIN_AUTH_PAGES:
        try:
            # No redirect following: an unauthenticated response would be a
            # 307 to the sign-in page and must count as a failure here.
            r = session.get(BASE + path, allow_redirects=False, timeout=60)
            ok = r.status_code == 200 and marker in r.text and "noindex" in r.text
            check(ok, f"GET {path} authenticated -> 200, h1 '{marker}', noindex",
                  f"status {r.status_code}")
        except requests.RequestException as exc:
            check(False, f"GET {path} authenticated -> 200", str(exc))

    r = session.get(BASE + "/admin/books", allow_redirects=False, timeout=60)
    check("A02-01" in r.text or "Foundations of Iman" in r.text,
          "seeded A02-01 book visible in the administration book list")

    # ------------------------------------------------------------------
    print(f"\n{len(PASS)} passed, {len(FAIL)} failed")
    # ------------------------------------------------------------------
    if FAIL:
        print("Failed checks:")
        for label in FAIL:
            print(f"  - {label}")
        return 1
    print("All live Phase 8 checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
