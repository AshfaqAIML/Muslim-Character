"use server";

/**
 * Session-scoped actions for the administration shell.
 */
import { redirect } from "next/navigation";
import { destroyAdminSession, getAdminSession } from "@/lib/auth";
import { writeAudit } from "@/lib/cms/audit";

export async function logoutAction(): Promise<void> {
  const session = await getAdminSession();
  if (session) {
    await writeAudit({ actorId: session.userId, action: "admin.logout" });
  }
  await destroyAdminSession();
  redirect("/admin/login");
}
