"use server";

/**
 * Administration sign-in (Phase 8, decision
 * progress-status/00-project-foundation/decisions/0005-interim-admin-access.md).
 *
 * One access key (ADMIN_ACCESS_KEY) opens the administration area. The
 * key check is constant-time; every attempt is audited; successful
 * sign-in issues a signed session cookie bound to the seeded system
 * administrator user, after which all permissions come from the database
 * roles. Replaced by credential authentication in Phase 10.
 */
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import {
  createAdminSession,
  isAdminAccessConfigured,
  verifyAccessKey,
  SYSTEM_ADMIN_USERNAME,
} from "@/lib/auth";
import { writeAudit } from "@/lib/cms/audit";
import type { ActionResult } from "@/lib/cms/service-utils";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function loginAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  if (!isAdminAccessConfigured()) {
    return {
      ok: false,
      error:
        "Administration access is not configured on this deployment (ADMIN_ACCESS_KEY / SESSION_SECRET missing).",
    };
  }

  const key = (formData.get("key") as string | null)?.trim() ?? "";
  if (!key) {
    return { ok: false, error: "Enter the administration access key." };
  }

  if (!verifyAccessKey(key)) {
    await delay(500); // constant work regardless of the mismatch reason
    await writeAudit({ actorId: null, action: "admin.login.failed" });
    return { ok: false, error: "That access key is not correct." };
  }

  const admin = await prisma.user.findFirst({
    where: {
      username: SYSTEM_ADMIN_USERNAME,
      isActive: true,
      deletedAt: null,
      roles: { some: { role: { key: "admin" } } },
    },
    select: { id: true },
  });
  if (!admin) {
    await writeAudit({ actorId: null, action: "admin.login.failed", metadata: { reason: "no-system-admin" } });
    return {
      ok: false,
      error: "The system administrator account is missing — run the database seed (npm run build).",
    };
  }

  await createAdminSession(admin.id);
  await writeAudit({ actorId: admin.id, action: "admin.login" });
  redirect("/admin");
}
