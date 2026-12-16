import type { Metadata } from "next";
import Link from "next/link";

import { CourseCard } from "@/components/domain/course-card";
import { PageHeader } from "@/components/site/page-header";
import { Badge } from "@/components/ui/badge";
import { listCourses, listSchools } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Course Catalogue",
  description:
    "Browse every course across the five schools of The Muslim Generation — published courses ready to study, planned entries clearly labelled.",
};

/** Live catalogue data — blocking, request-time rendering. */
export const instant = false;

export default async function CoursesPage() {
  const [courses, schools] = await Promise.all([listCourses(), listSchools()]);

  return (
    <>
      <PageHeader
        eyebrow="The catalogue"
        title="Course catalogue"
        lede="Every course in the programme, across all five schools. Courses still being written appear as planned entries — clearly labelled, never invented."
      />

      <div className="mx-auto w-full max-w-(--container-wide) px-4 py-14 sm:px-6 md:py-16">
        {/* Browse by school */}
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

        {courses.length > 0 ? (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <li key={course.id} className="h-full">
                <CourseCard
                  code={course.code}
                  title={course.title}
                  description={course.summary ?? undefined}
                  schoolName={course.school.title}
                  pathwayNames={course.pathways.map((cp) => cp.pathway.title)}
                  status={course.status as "PLANNED" | "PUBLISHED"}
                  bookCount={course.books.length}
                  href={course.status === "PUBLISHED" ? `/courses/${course.slug}` : undefined}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            The catalogue is empty today. Courses appear here as soon as they are created in the
            content management system — planned entries first, published when reviewed and ready.
          </p>
        )}

        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          As the catalogue grows, this page gains search and filtering by school, pathway,
          language and status.
        </p>
      </div>
    </>
  );
}
