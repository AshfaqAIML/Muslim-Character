/**
 * Course management (Phase 8) — CRUD plus pathway mapping. Courses hold
 * the catalogue presentation; teaching content (volumes → chapters) is
 * reached through books. Status changes and version snapshots are
 * handled by cms/status.ts.
 */
import { prisma } from "../db";
import { requirePermissionAs } from "../auth";
import { CmsError } from "./service-utils";
import { writeAudit } from "./audit";
import { serializeStringList } from "../validation/common";
import type { z } from "zod";
import type { courseInputSchema } from "./schemas";

type CourseInput = z.infer<typeof courseInputSchema>;

const URDU_LANGUAGE = "ur";

export async function listCourses(options?: {
  schoolId?: string;
  status?: string;
  search?: string;
}) {
  return prisma.course.findMany({
    where: {
      deletedAt: null,
      ...(options?.schoolId ? { schoolId: options.schoolId } : {}),
      ...(options?.status ? { status: options.status } : {}),
      ...(options?.search
        ? {
            OR: [
              { code: { contains: options.search, mode: "insensitive" } },
              { title: { contains: options.search, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: [{ school: { order: "asc" } }, { order: "asc" }],
    include: {
      school: { select: { code: true, title: true } },
      _count: { select: { books: true } },
    },
  });
}

export async function getCourseDetail(courseId: string) {
  const course = await prisma.course.findFirst({
    where: { id: courseId, deletedAt: null },
    include: {
      school: true,
      pathways: { include: { pathway: true } },
      primaryLanguage: true,
      books: {
        where: { deletedAt: null },
        orderBy: { order: "asc" },
        select: { id: true, code: true, slug: true, title: true, status: true },
      },
      _count: { select: { enrollments: true } },
    },
  });
  return course;
}

export async function createCourse(
  actorId: string,
  schoolId: string,
  input: CourseInput,
  pathwayIds: string[],
): Promise<string> {
  await requirePermissionAs(actorId, "content.create");
  const school = await prisma.school.findFirst({
    where: { id: schoolId, deletedAt: null },
  });
  if (!school) throw new CmsError("Choose a valid school for the course.");

  const urdu = await prisma.language.findUnique({ where: { id: URDU_LANGUAGE } });

  const course = await prisma.course.create({
    data: {
      schoolId,
      code: input.code,
      slug: input.slug,
      title: input.title,
      summary: input.summary,
      description: input.description,
      objectives: serializeStringList(input.objectives),
      completionRequirements: serializeStringList(input.completionRequirements),
      difficulty: input.difficulty,
      targetAgeNote: input.targetAgeNote,
      primaryLanguageId: urdu?.id,
      order: input.order,
      status: "PLANNED",
      pathways: {
        create: pathwayIds.map((pathwayId) => ({ pathwayId })),
      },
    },
    select: { id: true },
  });

  await writeAudit({
    actorId,
    action: "course.create",
    entityType: "course",
    entityId: course.id,
    metadata: { code: input.code, title: input.title },
  });
  return course.id;
}

export async function updateCourse(
  actorId: string,
  courseId: string,
  input: CourseInput,
  pathwayIds: string[],
): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const existing = await prisma.course.findFirst({
    where: { id: courseId, deletedAt: null },
  });
  if (!existing) throw new CmsError("That course no longer exists.");

  await prisma.$transaction(async (tx) => {
    await tx.course.update({
      where: { id: courseId },
      data: {
        code: input.code,
        slug: input.slug,
        title: input.title,
        summary: input.summary,
        description: input.description,
        objectives: serializeStringList(input.objectives),
        completionRequirements: serializeStringList(input.completionRequirements),
        difficulty: input.difficulty,
        targetAgeNote: input.targetAgeNote,
        order: input.order,
      },
    });

    const current = await tx.coursePathway.findMany({
      where: { courseId },
      select: { pathwayId: true },
    });
    const currentIds = new Set(current.map((m) => m.pathwayId));
    const nextIds = new Set(pathwayIds);
    await tx.coursePathway.deleteMany({
      where: { courseId, pathwayId: { notIn: pathwayIds } },
    });
    for (const pathwayId of pathwayIds) {
      if (!currentIds.has(pathwayId)) {
        await tx.coursePathway.create({ data: { courseId, pathwayId } });
      }
    }
    void nextIds;
  });

  await writeAudit({
    actorId,
    action: "course.update",
    entityType: "course",
    entityId: courseId,
    metadata: { code: input.code, pathways: pathwayIds.length },
  });
}

export async function deleteCourse(actorId: string, courseId: string): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const books = await prisma.book.count({
    where: { courseId, deletedAt: null },
  });
  if (books > 0) {
    throw new CmsError(
      `This course still has ${books} book${books === 1 ? "" : "s"} assigned. Move or archive them first.`,
    );
  }
  await prisma.course.update({
    where: { id: courseId },
    data: { deletedAt: new Date() },
  });
  await writeAudit({
    actorId,
    action: "course.delete",
    entityType: "course",
    entityId: courseId,
  });
}

/** All pathways for the edit form's mapping checkboxes. */
export async function listPathwaysForForm() {
  return prisma.learningPathway.findMany({
    where: { deletedAt: null },
    orderBy: { order: "asc" },
    select: { id: true, title: true, code: true },
  });
}
