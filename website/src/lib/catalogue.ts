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
 *    as honest "coming soon" entries (progress-status/00-project-foundation/platform/CONTENT_ARCHITECTURE.md §3).
 */
import { prisma } from "./db";
import type { Prisma } from "@prisma/client";
import { parseStringList } from "./validation/common";
import type { PublishingStatus } from "./validation/common";
import { PUBLISHING_STATUSES } from "./validation/common";

/** Statuses shown in public catalogue listings. */
const CATALOGUE_STATUSES: PublishingStatus[] = ["PLANNED", "PUBLISHED"];

/**
 * Book visibility on catalogue pages: a book in progress (public editorial
 * draft, Phase 7 decision progress-status/00-project-foundation/decisions/0003-public-draft-reading.md) is listed and linked like a
 * planned or published book — with honest labelling on its library page.
 */
const BOOK_STATUSES: PublishingStatus[] = ["PLANNED", "IN_PROGRESS", "PUBLISHED"];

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
        where: { ...notDeleted, status: { in: BOOK_STATUSES } },
        orderBy: { order: "asc" as const },
        include: {
          course: true,
          chapters: { where: notDeleted, orderBy: { order: "asc" as const } },
        },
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
            where: { ...notDeleted, status: { in: BOOK_STATUSES } },
            orderBy: { order: "asc" as const },
          },
        },
      },
    },
  },
  books: {
    where: { ...notDeleted, status: { in: BOOK_STATUSES } },
    orderBy: { order: "asc" as const },
    include: {
      course: true,
      chapters: { where: notDeleted, orderBy: { order: "asc" as const } },
    },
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
    where: { ...notDeleted, status: { in: BOOK_STATUSES } },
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

/**
 * Deep include for the course page: adds the books' table of contents
 * (volumes → units → chapters → lessons) and published learning resources.
 */
const courseOutlineBookInclude = {
  where: { deletedAt: null, status: { in: BOOK_STATUSES } },
  orderBy: { order: "asc" as const },
  include: {
    pathway: true,
    volumes: {
      orderBy: { order: "asc" as const },
      include: { units: { orderBy: { order: "asc" as const } } },
    },
    units: { orderBy: { order: "asc" as const } },
    chapters: {
      where: { deletedAt: null },
      orderBy: { order: "asc" as const },
      include: {
        lessons: { where: { deletedAt: null }, orderBy: { order: "asc" as const } },
      },
    },
  },
};

const courseDetailInclude = {
  school: true,
  primaryLanguage: true,
  pathways: { include: { pathway: true } },
  books: courseOutlineBookInclude,
  resources: {
    where: { deletedAt: null, status: "PUBLISHED" },
    orderBy: { order: "asc" as const },
  },
  assessments: {
    where: { ...notDeleted, status: "PUBLISHED" },
    select: { id: true, type: true, title: true, passingScore: true },
  },
} as const;

export type CoursePageData = Prisma.CourseGetPayload<{
  include: typeof courseDetailInclude;
}>;

/** Public catalogue status filter values (course listing UI). */
export const COURSE_STATUS_FILTERS = ["all", "published", "planned"] as const;
export type CourseStatusFilter = (typeof COURSE_STATUS_FILTERS)[number];

export interface CourseFilter {
  schoolSlug?: string;
  pathwaySlug?: string;
  /** Language id (e.g. "ur") — filters on the course's primary language. */
  languageId?: string;
  /** Free-text search across code, title and summary. */
  search?: string;
  /** "all" (default) | "published" | "planned" */
  status?: CourseStatusFilter;
  /** PLANNED entries are always included in listings (rendered as coming soon) */
  includePlanned?: boolean;
  includeUnpublished?: boolean;
}

/** Trim and clamp a raw search string for use as a catalogue query. */
export function normaliseSearch(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed.slice(0, 100) : undefined;
}

export async function listCourses(
  filter: CourseFilter = {},
): Promise<CourseDetail[]> {
  const statuses: PublishingStatus[] = filter.includeUnpublished
    ? [...PUBLISHING_STATUSES]
    : filter.status === "published"
      ? ["PUBLISHED"]
      : filter.status === "planned"
        ? ["PLANNED"]
        : filter.includePlanned === false
          ? ["PUBLISHED"]
          : CATALOGUE_STATUSES;

  const search = normaliseSearch(filter.search);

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
      ...(filter.languageId ? { primaryLanguageId: filter.languageId } : {}),
      ...(search
        ? {
            OR: [
              // PostgreSQL LIKE is case-sensitive by default (SQLite was not)
              // — `mode: "insensitive"` keeps catalogue search forgiving.
              { code: { contains: search, mode: "insensitive" } },
              { title: { contains: search, mode: "insensitive" } },
              { summary: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    // School order first, then the course's position inside its school —
    // `order` alone is per-school and would interleave the catalogue.
    orderBy: [{ school: { order: "asc" } }, { order: "asc" }],
    include: courseInclude,
  });
}

export async function getCourseBySlug(
  slug: string,
  options?: { includeUnpublished?: boolean },
): Promise<CoursePageData | null> {
  return prisma.course.findFirst({
    where: {
      slug,
      ...notDeleted,
      ...(options?.includeUnpublished ? {} : { status: { in: CATALOGUE_STATUSES } }),
    },
    include: courseDetailInclude,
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

/** Parsed view of a course page payload (adds description paragraphs). */
export function coursePageView(course: CoursePageData) {
  return {
    ...course,
    objectivesList: parseStringList(course.objectives),
    completionRequirementsList: parseStringList(course.completionRequirements),
    pathwayList: course.pathways.map((cp) => cp.pathway),
    descriptionParagraphs: (course.description ?? "")
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0),
  };
}

// ---------------------------------------------------------------------------
// Languages (filter options)
// ---------------------------------------------------------------------------

export interface LanguageOption {
  id: string;
  name: string;
  nameNative: string;
  direction: string;
}

export async function listActiveLanguages(): Promise<LanguageOption[]> {
  return prisma.language.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
    select: { id: true, name: true, nameNative: true, direction: true },
  });
}
