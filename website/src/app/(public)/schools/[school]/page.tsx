import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BookCard } from "@/components/domain/book-card";
import { CourseCard } from "@/components/domain/course-card";
import { PageHeader } from "@/components/site/page-header";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { getSchoolBySlug, schoolView } from "@/lib/catalogue";
import { titleLangFor } from "@/lib/library";
import { slugSchema } from "@/lib/validation/common";

interface SchoolPageProps {
  params: Promise<{ school: string }>;
}

/**
 * Fully request-time rendering: the route reads live catalogue data and
 * must 404 with the correct status before any HTML streams.
 */
export const instant = false;

export async function generateMetadata({ params }: SchoolPageProps): Promise<Metadata> {
  const { school: slug } = await params;
  // Validation + lookup happen here so an unknown slug 404s before the
  // response starts streaming (a notFound() in the page body would leave
  // the already-committed 200 shell in place).
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) notFound();
  const school = await getSchoolBySlug(parsed.data);
  if (!school) notFound();
  return {
    title: school.title,
    description: school.focus ?? school.introduction ?? undefined,
  };
}

export default async function SchoolPage({ params }: SchoolPageProps) {
  const { school: slug } = await params;
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) notFound();

  const school = await getSchoolBySlug(parsed.data);
  if (!school) notFound();

  const view = schoolView(school);
  const courses = view.courses;
  const published = courses.filter((course) => course.status === "PUBLISHED");
  const planned = courses.filter((course) => course.status === "PLANNED");

  // Unique pathways served by this school's courses (derived, honest).
  const pathways = Array.from(
    new Map(
      courses.flatMap((course) => course.pathways.map((cp) => cp.pathway)).map((p) => [p.id, p]),
    ).values(),
  );

  const books = courses.flatMap((course) => course.books);

  return (
    <>
      <PageHeader
        eyebrow={`School ${view.code} of A–E`}
        title={view.title}
        lede={view.focus ?? undefined}
      >
        {pathways.length > 0 ? (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Serving:
            </span>
            {pathways.map((pathway) => (
              <Badge key={pathway.id} variant="outline">
                {pathway.title}
              </Badge>
            ))}
          </div>
        ) : null}
      </PageHeader>

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-14 sm:px-6 md:py-16">
        {/* Introduction */}
        {view.introduction ? (
          <p className="max-w-3xl text-base leading-relaxed text-foreground/90">
            {view.introduction}
          </p>
        ) : null}

        {/* Learning objectives (from the CMS; only when written) */}
        {view.objectivesList.length > 0 ? (
          <section aria-labelledby="objectives-heading" className="mt-14">
            <SectionHeading title="Learning objectives" />
            <ol className="mt-6 flex max-w-3xl flex-col gap-3">
              {view.objectivesList.map((objective, index) => (
                <li key={objective} className="flex items-start gap-3.5">
                  <span className="mt-0.5 font-mono text-sm tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-relaxed text-foreground/90">{objective}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* Courses */}
        <section aria-labelledby="courses-heading" className="mt-14">
          <SectionHeading title="Courses in this school" />
          {courses.length > 0 ? (
            <ul
              className={
                courses.length === 1
                  ? "mt-8 flex max-w-xl flex-col gap-5"
                  : "mt-8 grid gap-5 sm:grid-cols-2"
              }
            >
              {courses.map((course) => (
                <li key={course.id} className="h-full">
                  <CourseCard
                    code={course.code}
                    title={course.title}
                    description={course.summary ?? undefined}
                    pathwayNames={course.pathways.map((cp) => cp.pathway.title)}
                    status={course.status as "PLANNED" | "PUBLISHED"}
                    bookCount={course.books.length}
                    href={`/courses/${course.slug}`}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              No courses have been added to this school yet. Entries appear here as soon as they
              are created in the content management system — planned first, published when ready.
            </p>
          )}
          {published.length === 0 && planned.length > 0 ? (
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              This school opens with its first course now in preparation.
            </p>
          ) : null}
        </section>

        {/* Books */}
        {books.length > 0 ? (
          <section aria-labelledby="books-heading" className="mt-14">
            <SectionHeading title="Books from this school" />
            <ul className="mt-8 flex flex-col gap-5">
              {books.map((book) => (
                <li key={book.id}>
                  <BookCard
                    code={book.code}
                    title={book.title}
                    titleLang={titleLangFor(book.title)}
                    summary={book.summary ?? undefined}
                    status={book.status as "PLANNED" | "IN_PROGRESS" | "PUBLISHED"}
                    courseName={book.course ? `${book.course.code} · ${book.course.title}` : null}
                    chapterCount={book.chapters.length}
                    href={`/library/${book.slug}`}
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Learning outcomes (from the CMS; only when written) */}
        {view.outcomesList.length > 0 ? (
          <section aria-labelledby="outcomes-heading" className="mt-14">
            <SectionHeading title="Learning outcomes" />
            <ol className="mt-6 flex max-w-3xl flex-col gap-3">
              {view.outcomesList.map((outcome, index) => (
                <li key={outcome} className="flex items-start gap-3.5">
                  <span className="mt-0.5 font-mono text-sm tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-relaxed text-foreground/90">{outcome}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* Course progression (from the CMS; only when written) */}
        {view.progression ? (
          <section aria-labelledby="progression-heading" className="mt-14">
            <SectionHeading title="Course progression" />
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/90">
              {view.progression}
            </p>
          </section>
        ) : null}
      </div>
    </>
  );
}
