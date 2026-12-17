/**
 * Interim administration access (Phase 8, decision
 * progress-status/00-project-foundation/decisions/0005-interim-admin-access.md).
 *
 * Until accounts arrive in Phase 10, the administration area is entered
 * with a single access key held in the ADMIN_ACCESS_KEY environment
 * variable. A successful login issues a signed session cookie bound to
 * the seeded system administrator user, so every authorisation check
 * after login is a real role/permission lookup against the database —
 * the same checks Phase 10 will perform for credential logins.
 *
 * Security properties:
 * - The access key is compared in constant time (hash-then-compare).
 * - The session cookie is HMAC-SHA256 signed with SESSION_SECRET and
 *   carries an absolute expiry; it cannot be forged or extended without
 *   the secret.
 * - Both the key and the secret are optional: when either is missing the
 *   administration area is locked (login shows an honest "not configured"
 *   state) rather than falling back to an insecure default.
 * - Every login attempt (success and failure) is written to the audit log.
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
/** Server-side module (imported by server components, actions and the
 * verification script — never from client components).
 */
import { prisma } from "./db";

/** Username of the seeded system administrator (see prisma/seed.ts). */
export const SYSTEM_ADMIN_USERNAME = "platform-admin";

const COOKIE_NAME = "tmg_admin_session";
/** Session lifetime: 12 hours. */
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

export class AdminAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AdminAuthError";
  }
}

/** Whether the deployment has the access control environment configured. */
export function isAdminAccessConfigured(): boolean {
  return Boolean(process.env.ADMIN_ACCESS_KEY && process.env.SESSION_SECRET);
}

/** The identity of the signed-in administrator (session + user + roles). */
export interface AdminSession {
  userId: string;
  username: string;
  displayName: string;
  roleKeys: string[];
}

// ---------------------------------------------------------------------------
// Signing
// ---------------------------------------------------------------------------

function sign(payload: string): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new AdminAuthError("SESSION_SECRET is not configured");
  return createHmac("sha256", secret).update(payload).digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/** Constant-time access key check (hash first so length never leaks). */
export function verifyAccessKey(candidate: string): boolean {
  const expected = process.env.ADMIN_ACCESS_KEY;
  if (!expected || !process.env.SESSION_SECRET) return false;
  return safeEqualHex(candidate, expected);
}

// ---------------------------------------------------------------------------
// Session cookie
// ---------------------------------------------------------------------------

export async function createAdminSession(userId: string): Promise<void> {
  const expires = Date.now() + SESSION_TTL_MS;
  const payload = `${userId}.${expires}`;
  const token = `${payload}.${sign(payload)}`;
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  });
}

export async function destroyAdminSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

/** Verify the cookie signature and expiry, then load the live user. */
export async function getAdminSession(): Promise<AdminSession | null> {
  if (!process.env.SESSION_SECRET) return null;
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [userId, expiresRaw, signature] = parts;
  const payload = `${userId}.${expiresRaw}`;
  if (!safeEqualHex(signature, sign(payload))) return null;
  const expires = Number(expiresRaw);
  if (!Number.isFinite(expires) || Date.now() > expires) return null;

  const user = await prisma.user.findFirst({
    where: {
      id: userId,
      isActive: true,
      deletedAt: null,
      roles: { some: { role: { key: { in: ["admin", "editor", "author", "scholar"] } } } },
    },
    select: {
      id: true,
      username: true,
      displayName: true,
      roles: { select: { role: { select: { key: true } } } },
    },
  });
  if (!user) return null;
  return {
    userId: user.id,
    username: user.username ?? "",
    displayName: user.displayName ?? user.username ?? "Administrator",
    roleKeys: user.roles.map((r) => r.role.key),
  };
}

// ---------------------------------------------------------------------------
// Permission checks
// ---------------------------------------------------------------------------

/**
 * Whether the session user holds a permission through one of their roles.
 * The administration roles (admin/editor/author/scholar) carry the starter
 * permission set seeded in Phase 3.
 */
export async function sessionHasPermission(
  session: AdminSession,
  permissionKey: string,
): Promise<boolean> {
  const count = await prisma.rolePermission.count({
    where: {
      permission: { key: permissionKey },
      role: { key: { in: session.roleKeys } },
    },
  });
  return count > 0;
}

/**
 * Guard for server actions. Throws AdminAuthError when there is no session
 * or the permission is missing — actions catch it and return a safe error
 * state; the message never reveals which check failed.
 */
export async function requirePermission(
  permissionKey: string,
): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) throw new AdminAuthError("Not signed in");
  const allowed = await sessionHasPermission(session, permissionKey);
  if (!allowed) throw new AdminAuthError("Not permitted");
  return session;
}

/**
 * Permission check for a known actor (no request scope): the CMS services
 * verify the acting user's roles straight from the database. Server
 * actions authenticate the session first (requirePermission) and pass the
 * actor id down; services re-verify permissions against the database —
 * the same checks run in request scope and in the verification script.
 */
export async function requirePermissionAs(
  actorId: string,
  permissionKey: string,
): Promise<void> {
  const user = await prisma.user.findFirst({
    where: { id: actorId, isActive: true, deletedAt: null },
    select: { roles: { select: { role: { select: { key: true } } } } },
  });
  if (!user) throw new AdminAuthError("Not signed in");
  const roleKeys = user.roles.map((r) => r.role.key);
  const count = await prisma.rolePermission.count({
    where: {
      permission: { key: permissionKey },
      role: { key: { in: roleKeys } },
    },
  });
  if (count === 0) throw new AdminAuthError("Not permitted");
}
