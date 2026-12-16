import { NextResponse, type NextRequest } from "next/server";

/**
 * Proxy (Next 16's middleware convention) — syntax gate for the catalogue's
 * dynamic slug routes.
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
 */

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function proxy(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);

  // Directory listings (/schools, /pathways) and deeper paths are the
  // router's business — only gate the slug segment itself.
  if (segments.length !== 2) return NextResponse.next();

  const slug = segments[1];
  if (!SLUG_PATTERN.test(slug)) {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/schools/:path*", "/pathways/:path*", "/courses/:path*"],
};
