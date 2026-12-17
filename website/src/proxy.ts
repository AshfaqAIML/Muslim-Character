import { NextResponse, type NextRequest } from "next/server";

/**
 * Proxy (Next 16's middleware convention).
 *
 * Two gates run before routing:
 *
 * 1. Slug syntax gate for the public dynamic routes (Phase 5–7).
 *    Under Cache Components / PPR a dynamic route streams its static shell
 *    (HTTP 200) before the page runs, so a notFound() inside the page can no
 *    longer change the status code (github.com/vercel/next.js/discussions/98310).
 *    Obviously invalid slug syntax (scanner junk such as `.env`, `.php`
 *    probes, uppercase paths) is answered with a bare 404 before it ever
 *    reaches the route — no database, no render. Plausible slugs fall
 *    through to the page, which renders the branded noindexed not-found
 *    boundary for unknown entries.
 *
 * 2. Administration session gate (Phase 8). The same PPR behaviour would
 *    stream the admin shell (HTTP 200) before the layout's session check
 *    resolves, so the session cookie is verified HERE, before routing:
 *    requests without a valid signed session are redirected to
 *    /admin/login with no bytes of admin content served. The signature
 *    check (HMAC-SHA256 over "userId.expiry" with SESSION_SECRET) mirrors
 *    src/lib/auth.ts; the database-backed role check still runs in the
 *    (dash) layout and in every server action — the proxy is the outer
 *    fence, never the only one.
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

const ADMIN_COOKIE = "tmg_admin_session";

/** Verify an admin session cookie value: `userId.expiry.hmac`. */
async function isValidAdminSession(token: string | undefined): Promise<boolean> {
  if (!token || !process.env.SESSION_SECRET) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [userId, expires, signature] = parts;
  const expiry = Number(expires);
  if (!Number.isFinite(expiry) || Date.now() > expiry) return false;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(process.env.SESSION_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(`${userId}.${expires}`),
  );
  const expected = Array.from(new Uint8Array(mac))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

  // Constant-time-ish comparison (compare digests, not secrets).
  if (expected.length !== signature.length) return false;
  let mismatch = 0;
  for (let i = 0; i < expected.length; i += 1) {
    mismatch |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  return mismatch === 0;
}

export async function proxy(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const prefix = segments[0];

  // ------------------------------------------------------------------
  // Administration gate (every /admin/** except the sign-in page)
  // ------------------------------------------------------------------
  if (prefix === "admin") {
    const isLoginPage = segments[1] === "login";
    if (!isLoginPage) {
      const valid = await isValidAdminSession(request.cookies.get(ADMIN_COOKIE)?.value);
      if (!valid) {
        const url = request.nextUrl.clone();
        url.pathname = "/admin/login";
        url.search = "";
        return NextResponse.redirect(url);
      }
    }
    return NextResponse.next();
  }

  // ------------------------------------------------------------------
  // Slug syntax gate for public dynamic routes
  // ------------------------------------------------------------------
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
    "/admin/:path*",
  ],
};
