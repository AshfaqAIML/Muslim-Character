import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Hourglass, Languages, Users } from "lucide-react";

import { BookCard } from "@/components/domain/book-card";
import { TextWithHonorific } from "@/components/domain/honorific-text";
import { PageHeader } from "@/components/site/page-header";
import { SectionHeading } from "@/components/site/section-heading";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { coursePageView, getCourseBySlug } from "@/lib/catalogue";
import { readableChapterStatuses, titleLangFor } from "@/lib/library";
import { slugSchema } from "@/lib/validation/common";
import type { Chapter, Lesson, Unit } from "@prisma/client";

interface CoursePageProps {
  params: Promise<{ course: string }>;
}

/**
 * Fully request-time rendering: the route reads live catalogue data and
 * must 404 with the correct status before any HTML streams.
 */
export const instant = false;

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { course: slug } = await params;
  // Validation + lookup happen here so an unknown slug 404s before the
  // response starts streaming (a notFound() in the page body would leave
  // the already-committed 200 shell in place).
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) notFound();
  const course = await getCourseBySlug(parsed.data);
  if (!course) notFound();
  return {
    title: `${course.code} ${course.title}`,
    description: course.summary ?? undefined,
  };
}

/** Ordered chapter rows of a unit (planned chapters are shown, unlinked). */
function ChapterList({
  chapters,
  bookSlug,
  readable,
}: {
  chapters: Array<Chapter & { lessons: Lesson[] }>;
  /** When set, chapters the visitor may open link into the reader. */
  bookSlug?: string;
  readable?: ReadonlySet<string>;
}) {
  if (chapters.length === 0) return null;
  return (
    <ol className="ms-4 flex flex-col gap-2 border-s border-border ps-4">
      {chapters.map((chapter, index) => {
        const canRead =
          Boolean(bookSlug) && readable?.has(chapter.status) && chapter.status !== "PLANNED";
        const title = (
          <>
            <span className="me-2 font-mono text-xs tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            {chapter.title}
            {chapter.status !== "PUBLISHED" ? (
              <Badge variant="outline" className="ms-2 font-normal">
                {chapter.status === "PLANNED"
                  ? "Planned"
                  : chapter.status === "DRAFT"
                    ? "Editorial draft"
                    : "In production"}
              </Badge>
            ) : null}
            {chapter.readingMinutes ? (
              <span className="ms-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="size-3" aria-hidden="true" />
                {chapter.readingMinutes} min
              </span>
            ) : null}
          </>
        );
        return (
          <li key={chapter.id} className="flex flex-col gap-1">
            {canRead && bookSlug ? (
              <Link
                href={`/read/${bookSlug}/${chapter.slug}`}
                className="text-sm leading-relaxed text-foreground/90 underline-offset-4 transition-colors hover:text-primary hover:underline"
              >
                {title}
              </Link>
            ) : (
              <span className="text-sm leading-relaxed text-foreground/90">{title}</span>
            )}
            {chapter.lessons.length > 0 ? (
              <ul className="ms-6 flex flex-col gap-1">
                {chapter.lessons.map((lesson) => (
                  <li key={lesson.id} className="text-sm leading-relaxed text-muted-foreground">
                    {lesson.title}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

/** A unit with its chapters (units may sit under a volume or the book). */
function UnitBlock({
  unit,
  chaptersByUnitId,
  bookSlug,
  readable,
}: {
  unit: Unit;
  chaptersByUnitId: Map<string, Array<Chapter & { lessons: Lesson[] }>>;
  bookSlug?: string;
  readable?: ReadonlySet<string>;
}) {
  const chapters = chaptersByUnitId.get(unit.id) ?? [];
  return (
    <li className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-foreground">{unit.title}</span>
      {chapters.length > 0 ? (
        <ChapterList chapters={chapters} bookSlug={bookSlug} readable={readable} />
      ) : (
        <p className="ms-8 text-sm italic text-muted-foreground">Chapters to be announced.</p>
      )}
    </li>
  );
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { course: slug } = await params;
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) notFound();

  const course = await getCourseBySlug(parsed.data);
  if (!course) notFound();

  const view = coursePageView(course);
  const isPublished = view.status === "PUBLISHED";
  const isPlanned = view.status === "PLANNED";

  const difficultyLabel =
    view.difficulty === "beginner"
      ? "Beginner"
      : view.difficulty === "intermediate"
        ? "Intermediate"
        : view.difficulty === "advanced"
          ? "Advanced"
          : null;

  // Assemble each book's outline: volumes → units → chapters, standalone
  // units → chapters, and chapters attached directly to the book.
  const outlines = view.books.map((book) => {
    const chaptersByUnitId = new Map<string, Array<Chapter & { lessons: Lesson[] }>>();
    const directChapters: Array<Chapter & { lessons: Lesson[] }> = [];
    for (const chapter of book.chapters) {
      if (chapter.unitId) {
        const list = chaptersByUnitId.get(chapter.unitId) ?? [];
        list.push(chapter);
        chaptersByUnitId.set(chapter.unitId, list);
      } else {
        directChapters.push(chapter);
      }
    }
    const unitsByVolumeId = new Map<string, Unit[]>();
    const standaloneUnits: Unit[] = [];
    for (const unit of book.units) {
      if (unit.volumeId) {
        const list = unitsByVolumeId.get(unit.volumeId) ?? [];
        list.push(unit);
        unitsByVolumeId.set(unit.volumeId, list);
      } else {
        standaloneUnits.push(unit);
      }
    }
    return { book, chaptersByUnitId, directChapters, unitsByVolumeId, standaloneUnits };
  });

  const hasOutlineContent = outlines.some(
    (o) =>
      o.book.volumes.length > 0 ||
      o.standaloneUnits.length > 0 ||
      o.directChapters.length > 0,
  );

  return (
    <>
      <PageHeader
        eyebrow={`Course ${view.code} · School ${view.school.code} of A–E`}
        title={view.title}
      >
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {isPublished ? (
            <Badge variant="success">Published</Badge>
          ) : isPlanned ? (
            <Badge variant="warning">Planned</Badge>
          ) : (
            <Badge variant="secondary">{view.status.toLowerCase().replace("_", " ")}</Badge>
          )}
          <Badge variant="outline" className="px-3 py-1">
            <Link
              href={`/schools/${view.school.slug}`}
              className="transition-colors hover:text-primary"
            >
              {view.school.code} — {view.school.title}
            </Link>
          </Badge>
          {view.pathwayList.map((pathway) => (
            <Badge key={pathway.id} variant="outline" className="px-3 py-1">
              <Link
                href={`/pathways/${pathway.slug}`}
                className="transition-colors hover:text-primary"
              >
                {pathway.title}
              </Link>
            </Badge>
          ))}
        </div>

        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {view.targetAgeNote ? (
            <div className="flex items-center gap-1.5">
              <Users className="size-4 text-gold-600 dark:text-gold-400" aria-hidden="true" />
              <dt className="sr-only">Designed for</dt>
              <dd>Designed for: {view.targetAgeNote}</dd>
            </div>
          ) : null}
          {difficultyLabel ? (
            <div className="flex items-center gap-1.5">
              <Hourglass className="size-4 text-gold-600 dark:text-gold-400" aria-hidden="true" />
              <dt className="sr-only">Level</dt>
              <dd>Level: {difficultyLabel}</dd>
            </div>
          ) : null}
          {view.primaryLanguage ? (
            <div className="flex items-center gap-1.5">
              <Languages className="size-4 text-gold-600 dark:text-gold-400" aria-hidden="true" />
              <dt className="sr-only">Primary language</dt>
              <dd>Primary language: {view.primaryLanguage.name}</dd>
            </div>
          ) : null}
        </dl>
      </PageHeader>

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-14 sm:px-6 md:py-16">
        {/* Honest status banner */}
        {isPlanned ? (
          <Alert variant="warning" className="max-w-3xl">
            <Hourglass aria-hidden="true" />
            <AlertTitle>In preparation</AlertTitle>
            <AlertDescription>
              <p>
                This course is a planned entry from the approved curriculum catalogue. Its books,
                chapters and lessons are being written and will pass scholarly review before
                anything is published. What you read on this page is the course plan — not finished
                teaching material.
              </p>
            </AlertDescription>
          </Alert>
        ) : null}

        {/* About */}
        {view.descriptionParagraphs.length > 0 ? (
          <section aria-labelledby="about-heading" className={isPlanned ? "mt-14" : undefined}>
            <SectionHeading title="About this course" />
            <div className="mt-6 flex max-w-3xl flex-col gap-4">
              {view.descriptionParagraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="text-base leading-relaxed text-foreground/90"
                >
                  <TextWithHonorific text={paragraph} />
                </p>
              ))}
            </div>
          </section>
        ) : null}

        {/* Objectives */}
        {view.objectivesList.length > 0 ? (
          <section aria-labelledby="objectives-heading" className="mt-14">
            <SectionHeading title="Educational objectives" />
            <ol className="mt-6 flex max-w-3xl flex-col gap-3">
              {view.objectivesList.map((objective, index) => (
                <li key={objective} className="flex items-start gap-3.5">
                  <span className="mt-0.5 font-mono text-sm tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-relaxed text-foreground/90">
                    <TextWithHonorific text={objective} />
                  </span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* Books */}
        <section aria-labelledby="books-heading" className="mt-14">
          <SectionHeading title="Books" />
          {view.books.length > 0 ? (
            <ul className="mt-8 flex flex-col gap-5">
              {view.books.map((book) => (
                <li key={book.id}>
                  <BookCard
                    code={book.code}
                    title={book.title}
                    titleLang={titleLangFor(book.title)}
                    summary={book.summary ?? undefined}
                    status={book.status as "PLANNED" | "IN_PROGRESS" | "PUBLISHED"}
                    courseName={null}
                    pathwayName={book.pathway?.title ?? null}
                    chapterCount={book.chapters.length}
                    href={`/library/${book.slug}`}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              No books are attached to this course yet. Books appear here as they are commissioned
              and written — planned first, published when reviewed and ready.
            </p>
          )}
        </section>

        {/* Curriculum outline */}
        <section aria-labelledby="curriculum-heading" className="mt-14">
          <SectionHeading title="Teaching outline" />
          {hasOutlineContent ? (
            <div className="mt-8 flex max-w-3xl flex-col gap-10">
              {outlines.map(
                ({ book, chaptersByUnitId, directChapters, unitsByVolumeId, standaloneUnits }) => {
                  const readable = new Set(readableChapterStatuses(book));
                  return (
                    <article key={book.id} aria-label={`Outline of ${book.code}`}>
                      {(() => {
                        const lang = titleLangFor(book.title);
                        return (
                          <p
                            lang={lang}
                            dir={lang === "ur" ? "rtl" : "ltr"}
                            className={
                              lang === "ur"
                                ? "font-urdu text-2xl leading-[2] text-foreground"
                                : "font-serif text-2xl font-semibold tracking-tight text-foreground"
                            }
                          >
                            {book.title}
                          </p>
                        );
                      })()}
                      <p className="mt-1 font-mono text-xs tracking-wider text-muted-foreground">
                        {book.code}
                      </p>

                      <div className="mt-5 flex flex-col gap-6">
                        {book.volumes.map((volume) => (
                          <div key={volume.id} className="flex flex-col gap-3">
                            <h3 className="font-serif text-base font-semibold text-foreground">
                              {volume.title}
                            </h3>
                            <ul className="flex flex-col gap-4">
                              {(unitsByVolumeId.get(volume.id) ?? []).map((unit) => (
                                <UnitBlock
                                  key={unit.id}
                                  unit={unit}
                                  chaptersByUnitId={chaptersByUnitId}
                                  bookSlug={book.slug}
                                  readable={readable}
                                />
                              ))}
                            </ul>
                          </div>
                        ))}

                        {standaloneUnits.length > 0 ? (
                          <ul className="flex flex-col gap-4">
                            {standaloneUnits.map((unit) => (
                              <UnitBlock
                                key={unit.id}
                                unit={unit}
                                chaptersByUnitId={chaptersByUnitId}
                                bookSlug={book.slug}
                                readable={readable}
                              />
                            ))}
                          </ul>
                        ) : null}

                        {directChapters.length > 0 ? (
                          <ChapterList
                            chapters={directChapters}
                            bookSlug={book.slug}
                            readable={readable}
                          />
                        ) : null}
                      </div>
                    </article>
                  );
                },
              )}
            </div>
          ) : (
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {view.books.length > 0
                ? "The chapter-by-chapter outline appears here as the approved outline enters the content management system."
                : "The teaching outline appears here once the course's books are commissioned and their chapters are written."}
            </p>
          )}
        </section>

        {/* Completion requirements (only when the CMS has defined them) */}
        {view.completionRequirementsList.length > 0 ? (
          <section aria-labelledby="completion-heading" className="mt-14">
            <SectionHeading title="Completion requirements" />
            <ul className="mt-6 flex max-w-3xl flex-col gap-2.5">
              {view.completionRequirementsList.map((requirement) => (
                <li key={requirement} className="flex items-start gap-3">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500"
                    aria-hidden="true"
                  />
                  <span className="text-base leading-relaxed text-foreground/90">
                    {requirement}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Actions */}
        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          {(() => {
            const readableBook = view.books.find(
              (b) => b.status === "PUBLISHED" || b.status === "IN_PROGRESS",
            );
            if (isPublished && readableBook) {
              return (
                <Button size="lg" asChild>
                  <Link href={`/library/${readableBook.slug}`}>Start course</Link>
                </Button>
              );
            }
            if (!isPublished && readableBook) {
              return (
                <div className="flex flex-col gap-1.5">
                  <Button size="lg" asChild>
                    <Link href={`/library/${readableBook.slug}`}>Read draft chapters</Link>
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    The book is being written in the open — read its honestly-labelled
                    editorial drafts while review continues.
                  </p>
                </div>
              );
            }
            return (
              <div className="flex flex-col gap-1.5">
                <Button size="lg" variant="outline" disabled>
                  Coming soon
                </Button>
                <p className="text-xs text-muted-foreground">
                  Enrolment opens when the course publishes. Accounts arrive with a later phase.
                </p>
              </div>
            );
          })()}
          <div className="flex flex-wrap gap-3 sm:ms-auto">
            <Button asChild variant="ghost">
              <Link href={`/schools/${view.school.slug}`}>View school</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/library">Library</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/courses">All courses</Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
