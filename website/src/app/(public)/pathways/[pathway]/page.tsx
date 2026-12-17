import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";

import { BookCard } from "@/components/domain/book-card";
import { CourseCard } from "@/components/domain/course-card";
import { PageHeader } from "@/components/site/page-header";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { getPathwayBySlug } from "@/lib/catalogue";
import { titleLangFor } from "@/lib/library";
import { slugSchema } from "@/lib/validation/common";

interface PathwayPageProps {
  params: Promise<{ pathway: string }>;
}

/**
 * Fully request-time rendering: the route reads live catalogue data and
 * must 404 with the correct status before any HTML streams.
 */
export const instant = false;

export async function generateMetadata({ params }: PathwayPageProps): Promise<Metadata> {
  const { pathway: slug } = await params;
  // Validation + lookup happen here so an unknown slug 404s before the
  // response starts streaming (a notFound() in the page body would leave
  // the already-committed 200 shell in place).
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) notFound();
  const pathway = await getPathwayBySlug(parsed.data);
  if (!pathway) notFound();
  return {
    title: pathway.title,
    description: pathway.description ?? undefined,
  };
}

export default async function PathwayPage({ params }: PathwayPageProps) {
  const { pathway: slug } = await params;
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) notFound();

  const pathway = await getPathwayBySlug(parsed.data);
  if (!pathway) notFound();

  const ageLabel =
    pathway.ageMin !== null && pathway.ageMax !== null
      ? `Ages ${pathway.ageMin}–${pathway.ageMax}`
      : "Adults and families";

  // Courses visible to the public: planned entries included, honestly labelled.
  const courses = pathway.courses
    .filter((cp) => ["PLANNED", "PUBLISHED"].includes(cp.course.status))
    .map((cp) => cp.course);

  const books = pathway.books;

  return (
    <>
      <PageHeader
        eyebrow={`Learning pathway · ${pathway.code}`}
        title={pathway.title}
        lede={pathway.description ?? undefined}
      >
        <p className="mt-2 text-sm font-medium text-muted-foreground">{ageLabel}</p>
      </PageHeader>

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-14 sm:px-6 md:py-16">
        {/* Guardian guidance (youth pathways) */}
        {pathway.guardianNote ? (
          <aside
            aria-label="Guidance for guardians"
            className="flex max-w-3xl items-start gap-3.5 rounded-lg border border-border bg-card p-5"
          >
            <ShieldCheck
              className="mt-0.5 size-5 shrink-0 text-gold-600 dark:text-gold-400"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold text-foreground">Guidance for guardians</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {pathway.guardianNote}
              </p>
            </div>
          </aside>
        ) : null}

        {/* Courses */}
        <section aria-labelledby="courses-heading" className="mt-14">
          <SectionHeading title="Courses in this pathway" />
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
                    schoolName={course.school.title}
                    status={course.status as "PLANNED" | "PUBLISHED"}
                    bookCount={course.books.length}
                    href={`/courses/${course.slug}`}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              No courses are mapped to this pathway yet. As courses are written, they appear here —
              planned entries first, published when reviewed and ready.
            </p>
          )}
        </section>

        {/* Books */}
        {books.length > 0 ? (
          <section aria-labelledby="books-heading" className="mt-14">
            <SectionHeading title="Books in this pathway" />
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

        <div className="mt-12 flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link href="/pathways">All pathways</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/schools">Browse the schools</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
