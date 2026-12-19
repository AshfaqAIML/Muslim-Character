/**
 * Learning pathway management (Phase 8). Pathways are seeded structural
 * data; the CMS edits their presentation fields. Deletion is refused
 * while courses or books still reference the pathway.
 */
import { prisma } from "../db";
import { requirePermissionAs } from "../auth";
import { CmsError } from "./service-utils";
import { writeAudit } from "./audit";
import type { z } from "zod";
import type { pathwayInputSchema } from "./schemas";

type PathwayInput = z.infer<typeof pathwayInputSchema>;

export async function listPathways() {
  return prisma.learningPathway.findMany({
    where: { deletedAt: null },
    orderBy: { order: "asc" },
    include: {
      _count: { select: { courses: true, books: true } },
    },
  });
}

export async function updatePathway(
  actorId: string,
  pathwayId: string,
  input: PathwayInput,
): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  if (input.ageMin !== undefined && input.ageMax !== undefined && input.ageMin > input.ageMax) {
    throw new CmsError("Minimum age cannot be greater than maximum age.");
  }
  const existing = await prisma.learningPathway.findFirst({
    where: { id: pathwayId, deletedAt: null },
  });
  if (!existing) throw new CmsError("That pathway no longer exists.");

  await prisma.learningPathway.update({
    where: { id: pathwayId },
    data: {
      code: input.code,
      slug: input.slug,
      title: input.title,
      description: input.description,
      guardianNote: input.guardianNote,
      ageMin: input.ageMin,
      ageMax: input.ageMax,
      order: input.order,
    },
  });

  await writeAudit({
    actorId,
    action: "pathway.update",
    entityType: "pathway",
    entityId: pathwayId,
    metadata: { title: input.title },
  });
}

export async function deletePathway(actorId: string, pathwayId: string): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const [courses, books] = await Promise.all([
    prisma.coursePathway.count({ where: { pathwayId } }),
    prisma.book.count({ where: { pathwayId, deletedAt: null } }),
  ]);
  if (courses > 0 || books > 0) {
    throw new CmsError(
      `This pathway is still used by ${courses} course and ${books} book mappings. Remove those first.`,
    );
  }
  await prisma.learningPathway.update({
    where: { id: pathwayId },
    data: { deletedAt: new Date() },
  });
  await writeAudit({
    actorId,
    action: "pathway.delete",
    entityType: "pathway",
    entityId: pathwayId,
  });
}
