import type { Metadata } from "next";

import { PageHeader } from "@/components/site/page-header";
import { ContinueReading } from "@/components/domain/continue-reading";
import { BookCard } from "@/components/domain/book-card";
import { listBooks } from "@/lib/library";

export const metadata: Metadata = {
  title: "Digital Library",
  description:
    "The books of The Muslim Generation — an Urdu-first digital library with an immersive reading experience. Draft chapters are shared honestly, labelled as editorial drafts pending scholarly review.",
};

/** Live data — blocking, request-time rendering. */
export const instant = false;

export default async function LibraryPage() {
  const books = await listBooks();

  const readableCount = books.filter(
    (b) => b.status === "PUBLISHED" || b.status === "IN_PROGRESS",
  ).length;
  const chapterCount = books.reduce(
    (total, book) => total + book.chapters.length,
    0,
  );

  return (
    <>
      <PageHeader
        eyebrow="Digital Library"
        title="The Library"
        lede="The programme's books, written and reviewed in the open — Urdu-first, with an immersive reading experience. Chapters appear as honestly-labelled editorial drafts while scholarly review continues; nothing is presented as approved before it is."
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span>{books.length} {books.length === 1 ? "book" : "books"}</span>
          <span aria-hidden="true">·</span>
          <span>{chapterCount} {chapterCount === 1 ? "chapter" : "chapters"} in the catalogue</span>
          <span aria-hidden="true">·</span>
          <span>{readableCount} {readableCount === 1 ? "title" : "titles"} readable now</span>
        </p>
      </PageHeader>

      <section aria-labelledby="books-heading" className="py-12 md:py-16">
        <div className="mx-auto w-full max-w-(--container-content) px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="books-heading" className="font-serif text-2xl font-semibold tracking-tight text-foreground">
              Books
            </h2>
            <ContinueReading />
          </div>

          {books.length > 0 ? (
            <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {books.map((book) => (
                <li key={book.id}>
                  <BookCard
                    code={book.code}
                    title={book.title}
                    summary={book.summary}
                    status={book.status as "PLANNED" | "IN_PROGRESS" | "PUBLISHED"}
                    courseName={book.course ? `${book.course.code} · ${book.course.title}` : null}
                    pathwayName={book.pathway?.title ?? null}
                    href={
                      book.status === "PUBLISHED" || book.status === "IN_PROGRESS"
                        ? `/library/${book.slug}`
                        : undefined
                    }
                    chapterCount={book.chapters.length}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="max-w-2xl rounded-lg border border-dashed border-border p-6 text-sm leading-relaxed text-muted-foreground">
              No books have entered the library yet. The first titles appear here as soon
              as their chapters begin the editorial workflow — planned first, published
              when reviewed and ready.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
