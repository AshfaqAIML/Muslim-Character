# ADR 0005: Interim administration access (access key + signed session)

Date: 2026-12-17
Status: Accepted (superseded by Phase 10 accounts)

## Context

The CMS (Phase 8) must be role-gated, but user accounts with credentials
arrive in Phase 10. The database already has the full RBAC model
(User, Role, UserRole, Permission, RolePermission — seeded in Phase 3
with the seven roles and a starter permission set).

## Decision

An **interim access model** with three layers:

1. **Authentication (interim):** one access key held in the
   `ADMIN_ACCESS_KEY` environment variable. The sign-in page
   (`/admin/login`) compares it in constant time (hash-then-compare).
   When either `ADMIN_ACCESS_KEY` or `SESSION_SECRET` is missing the
   area is locked — the page shows an honest "not configured" state and
   no session can be created.
2. **Session:** a successful sign-in issues an HMAC-SHA256-signed cookie
   (`tmg_admin_session`, 12-hour expiry) bound to the **seeded system
   administrator user** (`platform-admin`, an unusable password hash —
   key access only). Every session check loads the live user and their
   roles from the database.
3. **Authorisation (permanent):** all permission checks are real
   database lookups (role → permission), the same checks Phase 10 will
   perform for credential logins. Actions call `requirePermission`
   (session scope) and CMS services re-verify with
   `requirePermissionAs(actorId, key)`.

**Edge enforcement:** because Cache Components/PPR streams a route's
static shell (HTTP 200) before the layout's session check resolves, the
session cookie is verified in the **proxy** (`src/proxy.ts`) with Web
Crypto before routing — anonymous `/admin/**` requests are redirected
with a 307 and **zero admin bytes served**. The proxy is the outer
fence; the layout and every server action re-check server-side.

Every login attempt (success and failure) is written to the audit log.

## Consequences

- The administration area is protected end-to-end today, without
  pulling Phase 10 forward.
- Phase 10 replaces only layer 1: credential sign-in issues the same
  signed session; layers 2–3 and the proxy fence stay unchanged.
- The access key must be rotated if leaked; it is never stored in the
  repository (`.env` locally, Vercel environment variables in
  production).
- One administrator identity (no per-user attribution) until Phase 10 —
  acceptable for a single-owner deployment and clearly documented in the
  UI.
