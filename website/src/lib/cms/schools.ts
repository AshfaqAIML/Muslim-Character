/**
 * School management (Phase 8) — schools are seeded structural data; the
 * CMS edits their presentation fields. Deletion is refused while courses
 * still reference the school (the database restricts it).
 */
import type { Prisma } from "@prisma/client";
import { prisma } from "../db";
import { requirePermissionAs } from "../auth";
import { CmsError } from "./service-utils";
import { writeAudit } from "./audit";
import { serializeStringList } from "../validation/common";
import type { z } from "zod";
import type { schoolInputSchema } from "./schemas";
type SchoolInput = z.infer<typeof schoolInputSchema>;

export async function listSchools() {
  return prisma.school.findMany({
    where: { deletedAt: null },
    orderBy: { order: "asc" },
    include: { _count: { select: { courses: true } } },
  });
}

export async function updateSchool(
  actorId: string,
  schoolId: string,
  input: SchoolInput,
): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");

  const existing = await prisma.school.findFirst({
    where: { id: schoolId, deletedAt: null },
  });
  if (!existing) throw new CmsError("That school no longer exists.");

  await prisma.school.update({
    where: { id: schoolId },
    data: {
      code: input.code,
      slug: input.slug,
      title: input.title,
      focus: input.focus,
      introduction: input.introduction,
      progression: input.progression,
      objectives: serializeStringList(input.objectives),
      outcomes: serializeStringList(input.outcomes),
      order: input.order,
    },
  });

  await writeAudit({
    actorId,
    action: "school.update",
    entityType: "school",
    entityId: schoolId,
    metadata: { title: input.title },
  });
}

export async function setSchoolStatus(
  actorId: string,
  schoolId: string,
  status: Prisma.SchoolUpdateInput["status"],
): Promise<void> {
  await requirePermissionAs(actorId, "content.publish");
  await prisma.school.update({ where: { id: schoolId }, data: { status: status as string } });
  await writeAudit({
    actorId,
    action: "school.status",
    entityType: "school",
    entityId: schoolId,
    metadata: { to: status },
  });
}

export async function deleteSchool(actorId: string, schoolId: string): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const courses = await prisma.course.count({ where: { schoolId, deletedAt: null } });
  if (courses > 0) {
    throw new CmsError(
      `This school still has ${courses} course${courses === 1 ? "" : "s"} assigned. Move or archive them first.`,
    );
  }
  await prisma.school.update({ where: { id: schoolId }, data: { deletedAt: new Date() } });
  await writeAudit({
    actorId,
    action: "school.delete",
    entityType: "school",
    entityId: schoolId,
  });
}
