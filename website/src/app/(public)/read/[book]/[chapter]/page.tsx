import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PenLine } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ChapterBlocks } from "@/components/domain/chapter-blocks";
import { ReaderShell, type ReaderNavTarget } from "@/components/domain/reader-shell";
import { PatternDivider } from "@/components/domain/pattern";
import {
  chapterView,
  getBookBySlug,
  getChapterBySlug,
  readableChapterStatuses,
} from "@/lib/library";

/** Live data — blocking, request-time rendering. */
export const instant = false;

interface ReaderPageProps {
  params: Promise<{ book: string; chapter: string }>;
}

export async function generateMetadata({ params }: ReaderPageProps): Promise<Metadata> {
  const { book: bookSlug, chapter: chapterSlug } = await params;
  const book = await getBookBySlug(bookSlug);
  if (!book) return { title: "Digital Library" };
  const chapter = await getChapterBySlug(bookSlug, chapterSlug);
  if (!chapter) return { title: `${book.title} — Digital Library` };
  return {
    title: `${chapter.title} — ${book.title}`,
    description: chapter.summary ?? book.summary ?? undefined,
  };
}

export default async function ReadChapterPage({ params }: ReaderPageProps) {
  const { book: bookSlug, chapter: chapterSlug } = await params;
  const book = await getBookBySlug(bookSlug);
  if (!book) notFound();

  const chapter = await getChapterBySlug(bookSlug, chapterSlug);
  if (!chapter) notFound();

  const view = chapterView(chapter);
  const readable = new Set<string>(readableChapterStatuses(book));

  // Prev/next within the readable sequence only (planned entries are skipped).
  const readableChapters = book.chapters
    .filter((c) => readable.has(c.status))
    .sort((a, b) => a.order - b.order);
  const index = readableChapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = index > 0 ? readableChapters[index - 1] : null;
  const nextChapter =
    index >= 0 && index < readableChapters.length - 1 ? readableChapters[index + 1] : null;

  const toTarget = (c: (typeof readableChapters)[number]): ReaderNavTarget => ({
    href: `/read/${book.slug}/${c.slug}`,
    label: c.title,
  });

  return (
    <ReaderShell
      bookSlug={book.slug}
      bookCode={book.code}
      chapterSlug={chapter.slug}
      chapterTitle={chapter.title}
      positionLabel={`باب ${chapter.order} از ${readableChapters.length} — ${book.title}`}
      tocHref={`/library/${book.slug}#contents`}
      prev={prevChapter ? toTarget(prevChapter) : null}
      next={nextChapter ? toTarget(nextChapter) : null}
    >
      {/* Chapter title block */}
      <header className="pt-2 pb-6 text-center">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {book.code} · باب {chapter.order}
        </p>
        <h1
          lang="ur"
          dir="rtl"
          className="mt-3 font-urdu text-3xl leading-[2] text-foreground md:text-4xl md:leading-[1.9]"
        >
          {chapter.title}
        </h1>
        <PatternDivider className="mx-auto mt-6" />
        <p className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
          {chapter.status === "DRAFT" ? <Badge variant="gold">Editorial draft</Badge> : null}
          {chapter.readingMinutes ? <span lang="ur">تقریباً {chapter.readingMinutes} منٹ</span> : null}
        </p>
        {chapter.summary ? (
          <p lang="ur" dir="rtl" className="mx-auto mt-3 max-w-[38ch] font-urdu text-sm leading-loose text-muted-foreground">
            {chapter.summary}
          </p>
        ) : null}
      </header>

      {/* Honest draft banner */}
      {chapter.status === "DRAFT" ? (
        <aside
          aria-label="Editorial status of this chapter"
          className="mb-8 rounded-lg border border-gold-400/50 bg-gold-500/[0.08] p-4"
        >
          <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <PenLine className="size-4 text-gold-600 dark:text-gold-400" aria-hidden="true" />
            Editorial draft — pending scholarly review
          </p>
          <p lang="ur" dir="rtl" className="mt-1.5 font-urdu text-sm leading-loose text-foreground/80">
            یہ باب ایک پہلا اداریاتی مسودہ ہے: حوالہ جات درج ہیں، مگر حتمی اشاعتی اور علمی جائزہ باقی ہے۔
          </p>
        </aside>
      ) : null}

      {/* The chapter body */}
      <article aria-label={chapter.title} className="flex flex-col gap-4">
        <ChapterBlocks blocks={view.blocks} />
      </article>
    </ReaderShell>
  );
}
