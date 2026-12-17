import { NextResponse, type NextRequest } from "next/server";

/**
 * Proxy (Next 16's middleware convention) — syntax gate for the catalogue's
 * and library's dynamic slug routes.
 *
 * Under Cache Components / PPR, a dynamic route streams its static shell
 * (HTTP 200) before the page runs, so a notFound() inside the page can no
 * longer change the status code. The complete fix (existence checks that 404
 * before routing) is being worked on by the Next.js team — see
 * github.com/vercel/next.js/discussions/98310.
 *
 * Until then this proxy implements the cheap half of the recommended
 * pattern: obviously invalid slug syntax (scanner junk such as `.env`,
 * `.php` probes, uppercase paths) is answered with a bare 404 before it
 * ever reaches the route — no database, no render. Plausible slugs fall
 * through to the page, which renders the branded not-found boundary for
 * unknown entries; that boundary is marked noindex so search engines never
 * index an invalid URL (see (public)/not-found.tsx).
 *
 * Phase 7: /library/[book] (depth 2) and /read/[book]/[chapter] (depth 3)
 * join the gate — every slug segment of a matched route must be a plain
 * kebab-case slug.
 */

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Route families whose trailing segments are all slug-position. */
const GATED_ROUTES: Record<string, number> = {
  // path prefix (no leading slash) → number of slug segments after it
  schools: 1,
  pathways: 1,
  courses: 1,
  library: 1,
  read: 2,
};

export function proxy(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const prefix = segments[0];

  // Directory listings (/schools, /library, …) and unknown prefixes are the
  // router's business — only gate slug positions of known families.
  const expected = prefix ? GATED_ROUTES[prefix] : undefined;
  if (expected === undefined) return NextResponse.next();

  if (segments.length !== expected + 1) return NextResponse.next();

  const slugSegments = segments.slice(1);
  if (slugSegments.some((slug) => !SLUG_PATTERN.test(slug))) {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/schools/:path*",
    "/pathways/:path*",
    "/courses/:path*",
    "/library/:path*",
    "/read/:path*",
  ],
};
