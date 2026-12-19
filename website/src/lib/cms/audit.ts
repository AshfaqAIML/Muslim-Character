/**
 * Audit trail for CMS mutations (Phase 8).
 *
 * Every create/update/delete/status change performed through the admin
 * services writes an AuditLog row with the acting administrator, the
 * entity touched and a small before/after context. The trail is shown on
 * the administration overview and becomes the review audit trail in
 * Phase 9.
 */
import { prisma } from "../db";

export async function writeAudit(entry: {
  actorId: string | null;
  action: string;
  entityType?: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: entry.actorId,
        action: entry.action,
        ...(entry.entityType ? { entityType: entry.entityType } : {}),
        ...(entry.entityId ? { entityId: entry.entityId } : {}),
        ...(entry.metadata ? { metadata: JSON.stringify(entry.metadata) } : {}),
      },
    });
  } catch (error) {
    // The audit trail must never take a successful content change down
    // with it — log to stderr and continue.
    console.error("audit write failed", error);
  }
}

export async function listRecentAudit(limit = 20) {
  return prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    include: { actor: { select: { username: true, displayName: true } } },
  });
}
