import type { Metadata } from "next";
import Link from "next/link";

import { CourseCard } from "@/components/domain/course-card";
import { CourseFilters } from "@/components/domain/course-filters";
import { PageHeader } from "@/components/site/page-header";
import { Badge } from "@/components/ui/badge";
import {
  listActiveLanguages,
  listCourses,
  listPathways,
  listSchools,
  normaliseSearch,
  type CourseStatusFilter,
} from "@/lib/catalogue";
import { COURSE_STATUS_FILTERS } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Course Catalogue",
  description:
    "Search and filter every course across the five schools of The Muslim Generation — published courses ready to study, planned entries clearly labelled.",
};

/** Live catalogue data — blocking, request-time rendering. */
export const instant = false;

interface CoursesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const params = await searchParams;

  // Fetch the option sets first so filter values can be validated against
  // what actually exists — unknown values are dropped rather than producing
  // a silently empty listing.
  const [schools, pathways, languages] = await Promise.all([
    listSchools(),
    listPathways(),
    listActiveLanguages(),
  ]);

  const schoolSlugs = new Set(schools.map((s) => s.slug));
  const pathwaySlugs = new Set(pathways.map((p) => p.slug));
  const languageIds = new Set(languages.map((l) => l.id));

  const rawStatus = firstValue(params.status);
  const status: CourseStatusFilter = (COURSE_STATUS_FILTERS as readonly string[]).includes(rawStatus)
    ? (rawStatus as CourseStatusFilter)
    : "all";

  const values = {
    q: normaliseSearch(firstValue(params.q)) ?? "",
    school: schoolSlugs.has(firstValue(params.school)) ? firstValue(params.school) : "",
    pathway: pathwaySlugs.has(firstValue(params.pathway)) ? firstValue(params.pathway) : "",
    language: languageIds.has(firstValue(params.language)) ? firstValue(params.language) : "",
    status,
  };

  const [allCourses, courses] = await Promise.all([
    listCourses(),
    listCourses({
      search: values.q || undefined,
      schoolSlug: values.school || undefined,
      pathwaySlug: values.pathway || undefined,
      languageId: values.language || undefined,
      status,
    }),
  ]);

  // Group results by school (schools arrive ordered A–E).
  const groups = schools
    .map((school) => ({
      school,
      courses: courses.filter((course) => course.schoolId === school.id),
    }))
    .filter((group) => group.courses.length > 0);

  const hasFilters =
    values.q !== "" ||
    values.school !== "" ||
    values.pathway !== "" ||
    values.language !== "" ||
    status !== "all";

  const publishedCount = allCourses.filter((c) => c.status === "PUBLISHED").length;

  return (
    <>
      <PageHeader
        eyebrow="The catalogue"
        title="Course catalogue"
        lede="Every course in the programme, across all five schools — thirty-six planned courses carrying the approved curriculum structure. Search, filter, and watch the catalogue publish course by course."
      />

      <div className="mx-auto w-full max-w-(--container-wide) px-4 py-14 sm:px-6 md:py-16">
        {/* Browse by school — one-click links to the school landing pages */}
        <nav aria-label="Browse by school" className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Browse by school:
          </span>
          {schools.map((school) => (
            <Badge key={school.id} variant="outline" className="px-3 py-1 text-sm">
              <Link href={`/schools/${school.slug}`} className="transition-colors hover:text-primary">
                {school.code} — {school.title}
              </Link>
            </Badge>
          ))}
        </nav>

        {/* Search and filters (server-rendered GET form) */}
        <CourseFilters
          className="mt-8"
          options={{
            schools: schools.map((s) => ({ slug: s.slug, title: s.title, code: s.code })),
            pathways: pathways.map((p) => ({ slug: p.slug, title: p.title })),
            languages,
          }}
          values={values}
        />

        {/* Result summary */}
        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {hasFilters
              ? `Showing ${courses.length} of ${allCourses.length} courses`
              : `${allCourses.length} courses · ${schools.length} schools`}
          </p>
          {publishedCount === 0 && !hasFilters ? (
            <p className="text-sm italic text-muted-foreground">
              Nothing is published yet — every entry below is an honest planned course.
            </p>
          ) : null}
        </div>

        {allCourses.length === 0 ? (
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            The catalogue is empty today. Courses appear here as soon as they are created in the
            content management system — planned entries first, published when reviewed and ready.
          </p>
        ) : courses.length === 0 ? (
          <div className="mt-8 rounded-lg border border-dashed border-border bg-card p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              No courses match your current filters.
              {status === "published"
                ? " Nothing has been published yet — the programme is still being written."
                : ""}
            </p>
            <Link
              href="/courses"
              className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Clear the filters and show every course
            </Link>
          </div>
        ) : (
          groups.map((group) => (
            <section
              key={group.school.id}
              aria-labelledby={`school-group-${group.school.code}`}
              className="mt-12"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2
                  id={`school-group-${group.school.code}`}
                  className="font-serif text-lg font-semibold tracking-tight text-foreground"
                >
                  <span className="me-2 font-mono text-sm font-medium text-muted-foreground">
                    {group.school.code}
                  </span>
                  {group.school.title}
                </h2>
                <span className="text-xs text-muted-foreground">
                  {group.courses.length} {group.courses.length === 1 ? "course" : "courses"}
                </span>
              </div>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.courses.map((course) => (
                  <li key={course.id} className="h-full">
                    <CourseCard
                      code={course.code}
                      title={course.title}
                      description={course.summary ?? undefined}
                      status={course.status as "PLANNED" | "PUBLISHED"}
                      bookCount={course.books.length}
                      href={`/courses/${course.slug}`}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}

        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Planned entries are real courses from the approved curriculum catalogue — their chapters,
          lessons and resources are written and reviewed through the scholarly workflow before they
          appear. Nothing on this platform is published until it has passed review.
        </p>
      </div>
    </>
  );
}
