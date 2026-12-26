import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, PenLine } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookCover } from "@/components/domain/book-cover";
import { ContinueReading } from "@/components/domain/continue-reading";
import { PatternDivider } from "@/components/domain/pattern";
import {
  getBookBySlug,
  isPublicDraftBook,
  readableChapterStatuses,
  titleLangFor,
} from "@/lib/library";
import { slugSchema } from "@/lib/validation/common";
import type { Chapter } from "@prisma/client";

/** Live data — blocking, request-time rendering. */
export const instant = false;

interface BookPageProps {
  params: Promise<{ book: string }>;
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { book: slug } = await params;
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) return { title: "Digital Library" };
  const book = await getBookBySlug(parsed.data);
  if (!book) return { title: "Digital Library" };
  return {
    title: `${book.title} — Digital Library`,
    description: book.summary ?? undefined,
  };
}

function ChapterRow({
  chapter,
  bookSlug,
  readable,
}: {
  chapter: Chapter;
  bookSlug: string;
  readable: boolean;
}) {
  const isDraft = chapter.status === "DRAFT";
  const titleLang = titleLangFor(chapter.title);
  const isUrdu = titleLang === "ur";

  const inner = (
    <>
      <span className="flex min-w-0 flex-1 items-baseline gap-3">
        <span className="w-7 shrink-0 text-center font-mono text-xs tabular-nums text-muted-foreground">
          {chapter.order}
        </span>
        <span
          lang={titleLang}
          dir={isUrdu ? "rtl" : "ltr"}
          className={
            isUrdu
              ? "min-w-0 flex-1 truncate font-urdu text-lg leading-[2] text-foreground"
              : "min-w-0 flex-1 truncate font-serif text-base leading-relaxed text-foreground"
          }
        >
          {chapter.title}
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-2">
        {isDraft ? <Badge variant="gold">Editorial draft</Badge> : null}
        {chapter.status === "PLANNED" ? <Badge variant="warning">Planned</Badge> : null}
        {chapter.readingMinutes ? (
          <span className="hidden items-center gap-1 text-xs text-muted-foreground sm:inline-flex">
            <Clock className="size-3" aria-hidden="true" />
            {chapter.readingMinutes} min
          </span>
        ) : null}
      </span>
    </>
  );

  if (!readable) {
    return (
      <li className="flex items-center gap-2 rounded-lg px-3 py-2.5 opacity-70">
        {inner}
      </li>
    );
  }

  return (
    <li>
      <Link
        href={`/read/${bookSlug}/${chapter.slug}`}
        className="flex items-center gap-2 rounded-lg px-3 py-2.5 transition-all duration-200 hover:bg-primary/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {inner}
      </Link>
    </li>
  );
}

export default async function BookPage({ params }: BookPageProps) {
  const { book: slug } = await params;
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) notFound();

  const book = await getBookBySlug(parsed.data);
  if (!book) notFound();

  const publicDraft = isPublicDraftBook(book);
  const isPlanned = book.status === "PLANNED";
  const bookTitleLang = titleLangFor(book.title);
  const readable = new Set<string>(readableChapterStatuses(book));
  const draftedCount = book.chapters.filter((c) => readable.has(c.status)).length;
  const totalMinutes = book.chapters.reduce((sum, c) => sum + (c.readingMinutes ?? 0), 0);

  return (
    <>
      {/* Book header */}
      <header className="hero-atmosphere border-b border-border bg-background">
        <div className="mx-auto w-full max-w-(--container-content) px-4 py-12 sm:px-6 md:py-16">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-12">
            <div className="mx-auto shrink-0 md:mx-0">
              <BookCover title={book.title} titleLang={bookTitleLang} code={book.code} size="md" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="font-mono tracking-wider">{book.code}</Badge>
                {book.status === "PUBLISHED" ? (
                  <Badge variant="success">Published</Badge>
                ) : book.status === "IN_PROGRESS" ? (
                  <Badge variant="gold">Draft chapters</Badge>
                ) : (
                  <Badge variant="warning">Planned</Badge>
                )}
                {book.course ? (
                  <Badge variant="outline">
                    {book.course.code} · {book.course.title}
                  </Badge>
                ) : null}
              </div>

              <h1
                lang={bookTitleLang}
                dir={bookTitleLang === "ur" ? "rtl" : "ltr"}
                className={
                  bookTitleLang === "ur"
                    ? "mt-4 pb-3 font-urdu text-3xl leading-[2] text-foreground md:pb-4 md:text-4xl md:leading-[2]"
                    : "mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl"
                }
              >
                {book.title}
              </h1>

              {book.summary ? (
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  {book.summary}
                </p>
              ) : null}

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                {book.chapters.length > 0 ? (
                  <span>
                    {book.chapters.length} {book.chapters.length === 1 ? "chapter" : "chapters"}
                    {publicDraft && draftedCount < book.chapters.length
                      ? ` · ${draftedCount} drafted`
                      : ""}
                  </span>
                ) : null}
                {totalMinutes > 0 ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5" aria-hidden="true" />
                    ~{totalMinutes} min of reading
                  </span>
                ) : null}
                <span lang="ur" className="font-urdu">اردو</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {draftedCount > 0 ? (
                  <Button asChild size="lg">
                    <Link
                      href={`/read/${book.slug}/${
                        book.chapters.find((c) => readable.has(c.status))?.slug
                      }`}
                    >
                      Start reading
                    </Link>
                  </Button>
                ) : null}
                <ContinueReading bookSlug={book.slug} />
              </div>
            </div>
          </div>
          <PatternDivider className="mt-10" />
        </div>
      </header>

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-12 sm:px-6 md:py-16">
        {/* Honest status banners: public drafts and planned entries */}
        {publicDraft ? (
          <aside
            aria-label="Editorial status"
            className="mb-12 rounded-lg border border-gold-400/50 bg-gold-500/[0.08] p-5"
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <PenLine className="size-4 text-gold-600 dark:text-gold-400" aria-hidden="true" />
              Editorial draft — under scholarly review
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground/80">
              This book is being written in the open. The chapters below are first editorial
              drafts: chapter-end references are recorded, but copy-editing, verification
              against printed editions and qualified scholarly review are still outstanding.
              Nothing here is presented as a scholar-approved publication — the approved
              text replaces these drafts through the review workflow.
            </p>
            <p lang="ur" dir="rtl" className="mt-2 max-w-3xl font-urdu text-sm leading-loose text-foreground/80">
              یہ کتاب ابھی زیرِ تحریر ہے۔ درج ذیل ابواب پہلے اداریاتی مسودے ہیں: حوالہ جات درج ہیں،
              مگر حتمی علمی جائزہ اور تصدیق باقی ہے۔
            </p>
          </aside>
        ) : isPlanned ? (
          <aside
            aria-label="Catalogue status"
            className="mb-12 rounded-lg border border-border bg-card/50 p-5"
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Clock className="size-4 text-muted-foreground" aria-hidden="true" />
              In preparation — a planned catalogue entry
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground/80">
              This title is a planned entry from the approved curriculum catalogue. What you
              see on this page is the approved plan — the intended structure and chapter
              outline — not finished teaching material. No manuscript chapter is readable
              here yet; writing, verification and qualified scholarly review come first,
              and titles may be refined along the way.
            </p>
          </aside>
        ) : null}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_18rem]">
          {/* Table of contents */}
          <section aria-labelledby="contents-heading" id="contents">
            <h2
              id="contents-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-foreground"
            >
              Contents
            </h2>
            {book.chapters.length > 0 ? (
              <ol className="mt-6 flex flex-col divide-y divide-border rounded-lg border border-border bg-card/50">
                {book.chapters
                  .slice()
                  .sort((a, b) => a.order - b.order)
                  .map((chapter) => (
                    <ChapterRow
                      key={chapter.id}
                      chapter={chapter}
                      bookSlug={book.slug}
                      readable={readable.has(chapter.status)}
                    />
                  ))}
              </ol>
            ) : (
              <p className="mt-6 max-w-xl rounded-lg border border-dashed border-border p-6 text-sm leading-relaxed text-muted-foreground">
                This book is in preparation. Its chapters appear here as they enter the
                editorial workflow — planned first, readable as labelled drafts while
                review continues, published when approved.
              </p>
            )}
            {book.chapters.length > 0 && isPlanned ? (
              <p className="mt-4 max-w-xl text-xs leading-relaxed text-muted-foreground">
                The chapter list is the approved catalogue outline. Chapters become
                readable as their manuscripts are written and reviewed.
              </p>
            ) : null}
          </section>

          {/* Sidebar */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start" aria-label="About this book">
            {book.description ? (
              <div className="rounded-lg border border-border bg-card/50 p-5">
                <h3 className="font-serif text-base font-semibold text-foreground">
                  About this book
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {book.description}
                </p>
              </div>
            ) : null}

            {book.course ? (
              <div className="rounded-lg border border-border bg-card/50 p-5">
                <h3 className="font-serif text-base font-semibold text-foreground">Course</h3>
                <Link
                  href={`/courses/${book.course.slug}`}
                  className="mt-2 block text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  {book.course.code} · {book.course.title}
                </Link>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {book.course.school.title}
                </p>
              </div>
            ) : null}

            <div className="rounded-lg border border-border bg-card/50 p-5 text-sm leading-relaxed text-muted-foreground">
              <h3 className="font-serif text-base font-semibold text-foreground">
                Reading experience
              </h3>
              <p className="mt-2">
                Chapters open in an immersive reader with adjustable Nastaliq type,
                a scroll progress marker and a remembered reading position — kept
                privately in your browser, no account needed.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
