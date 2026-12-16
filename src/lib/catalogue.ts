/**
 * Catalogue service — schools, pathways and courses.
 *
 * Read queries used by the public website (Phases 5–6) and the
 * administration area (Phase 8). Mutations arrive with the CMS.
 *
 * Rules:
 *  - Soft-deleted rows are always filtered out.
 *  - By default only PUBLISHED rows are returned; `includeUnpublished`
 *    exists for admin/preview use behind role checks.
 *  - PLANNED entries are never hidden from catalogue listings — they render
 *    as honest "coming soon" entries (CONTENT_ARCHITECTURE.md §3).
 */
import { prisma } from "./db";
import type { Prisma } from "@prisma/client";
import { parseStringList } from "./validation/common";
import type { PublishingStatus } from "./validation/common";
import { PUBLISHING_STATUSES } from "./validation/common";

/** Statuses shown in public catalogue listings. */
const CATALOGUE_STATUSES: PublishingStatus[] = ["PLANNED", "PUBLISHED"];

const notDeleted = { deletedAt: null } as const;

// ---------------------------------------------------------------------------
// Schools
// ---------------------------------------------------------------------------

export const schoolInclude = {
  courses: {
    where: { ...notDeleted, status: { in: CATALOGUE_STATUSES } },
    orderBy: { order: "asc" as const },
    include: {
      pathways: { include: { pathway: true } },
      books: {
        where: { ...notDeleted, status: { in: CATALOGUE_STATUSES } },
        orderBy: { order: "asc" as const },
        include: { course: true },
      },
    },
  },
} as const;

export type SchoolWithCourses = Prisma.SchoolGetPayload<{
  include: typeof schoolInclude;
}>;

export async function listSchools(options?: {
  includeUnpublished?: boolean;
}): Promise<SchoolWithCourses[]> {
  return prisma.school.findMany({
    where: {
      ...notDeleted,
      ...(options?.includeUnpublished ? {} : { status: "PUBLISHED" }),
    },
    orderBy: { order: "asc" },
    include: schoolInclude,
  });
}

export async function getSchoolBySlug(
  slug: string,
  options?: { includeUnpublished?: boolean },
): Promise<SchoolWithCourses | null> {
  return prisma.school.findFirst({
    where: {
      slug,
      ...notDeleted,
      ...(options?.includeUnpublished ? {} : { status: "PUBLISHED" }),
    },
    include: schoolInclude,
  });
}

/** Parsed view of a school for rendering (objectives/outcomes lists). */
export function schoolView(school: SchoolWithCourses) {
  return {
    ...school,
    objectivesList: parseStringList(school.objectives),
    outcomesList: parseStringList(school.outcomes),
  };
}

// ---------------------------------------------------------------------------
// Pathways
// ---------------------------------------------------------------------------

export const pathwayInclude = {
  courses: {
    include: {
      course: {
        include: {
          school: true,
          pathways: { include: { pathway: true } },
          books: {
            where: { ...notDeleted, status: { in: CATALOGUE_STATUSES } },
            orderBy: { order: "asc" as const },
          },
        },
      },
    },
  },
  books: {
    where: { ...notDeleted, status: { in: CATALOGUE_STATUSES } },
    orderBy: { order: "asc" as const },
    include: { course: true },
  },
} as const;

export type PathwayWithCourses = Prisma.LearningPathwayGetPayload<{
  include: typeof pathwayInclude;
}>;

export async function listPathways(options?: {
  includeUnpublished?: boolean;
}): Promise<PathwayWithCourses[]> {
  return prisma.learningPathway.findMany({
    where: {
      ...notDeleted,
      ...(options?.includeUnpublished ? {} : { status: "PUBLISHED" }),
    },
    orderBy: { order: "asc" },
    include: pathwayInclude,
  });
}

export async function getPathwayBySlug(
  slug: string,
): Promise<PathwayWithCourses | null> {
  return prisma.learningPathway.findFirst({
    where: { slug, ...notDeleted, status: "PUBLISHED" },
    include: pathwayInclude,
  });
}

// ---------------------------------------------------------------------------
// Courses
// ---------------------------------------------------------------------------

export const courseInclude = {
  school: true,
  primaryLanguage: true,
  pathways: { include: { pathway: true } },
  books: {
    where: { ...notDeleted, status: { in: CATALOGUE_STATUSES } },
    orderBy: { order: "asc" },
  },
  assessments: {
    where: { ...notDeleted, status: "PUBLISHED" },
    select: { id: true, type: true, title: true, passingScore: true },
  },
} as const;

export type CourseDetail = Prisma.CourseGetPayload<{
  include: typeof courseInclude;
}>;

export interface CourseFilter {
  schoolSlug?: string;
  pathwaySlug?: string;
  /** PLANNED entries are always included in listings (rendered as coming soon) */
  includePlanned?: boolean;
  includeUnpublished?: boolean;
}

export async function listCourses(
  filter: CourseFilter = {},
): Promise<CourseDetail[]> {
  const statuses: PublishingStatus[] = filter.includeUnpublished
    ? [...PUBLISHING_STATUSES]
    : filter.includePlanned === false
      ? ["PUBLISHED"]
      : CATALOGUE_STATUSES;

  return prisma.course.findMany({
    where: {
      ...notDeleted,
      status: { in: statuses },
      ...(filter.schoolSlug
        ? { school: { slug: filter.schoolSlug } }
        : {}),
      ...(filter.pathwaySlug
        ? { pathways: { some: { pathway: { slug: filter.pathwaySlug } } } }
        : {}),
    },
    orderBy: { order: "asc" },
    include: courseInclude,
  });
}

export async function getCourseBySlug(
  slug: string,
  options?: { includeUnpublished?: boolean },
): Promise<CourseDetail | null> {
  return prisma.course.findFirst({
    where: {
      slug,
      ...notDeleted,
      ...(options?.includeUnpublished ? {} : { status: { in: CATALOGUE_STATUSES } }),
    },
    include: courseInclude,
  });
}

/** Parsed view of a course for rendering. */
export function courseView(course: CourseDetail) {
  return {
    ...course,
    objectivesList: parseStringList(course.objectives),
    completionRequirementsList: parseStringList(course.completionRequirements),
    pathwayList: course.pathways.map((cp) => cp.pathway),
  };
}
