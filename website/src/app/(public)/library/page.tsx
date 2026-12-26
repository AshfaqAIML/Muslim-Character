import type { Metadata } from "next";

import { PageHeader } from "@/components/site/page-header";
import { ContinueReading } from "@/components/domain/continue-reading";
import { BookCard } from "@/components/domain/book-card";
import { PatternDivider } from "@/components/domain/pattern";
import { listBooks, titleLangFor } from "@/lib/library";

export const metadata: Metadata = {
  title: "Digital Library",
  description:
    "The books of The Muslim Generation — an Urdu-first digital library with an immersive reading experience. Draft chapters are shared honestly, labelled as editorial drafts pending scholarly review; planned titles appear as clearly-labelled catalogue entries.",
};

/** Live data — blocking, request-time rendering. */
export const instant = false;

export default async function LibraryPage() {
  const books = await listBooks();

  const readingNow = books.filter(
    (b) => b.status === "PUBLISHED" || b.status === "IN_PROGRESS",
  );
  const inPreparation = books.filter((b) => b.status === "PLANNED");
  const chapterCount = books.reduce(
    (total, book) => total + book.chapters.length,
    0,
  );

  return (
    <>
      <PageHeader
        eyebrow="Digital Library"
        title="The Library"
        lede="The programme's books, written and reviewed in the open — Urdu-first, with an immersive reading experience. Chapters appear as honestly-labelled editorial drafts while scholarly review continues; every planned title is listed with its approved outline and a clear “in preparation” label. Nothing is presented as approved before it is."
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span>{books.length} {books.length === 1 ? "book" : "books"} in the catalogue</span>
          <span aria-hidden="true">·</span>
          <span>{chapterCount} {chapterCount === 1 ? "chapter" : "chapters"} listed</span>
          <span aria-hidden="true">·</span>
          <span>
            {readingNow.length} {readingNow.length === 1 ? "title" : "titles"} readable now
          </span>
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

          {readingNow.length > 0 ? (
            <div className="flex flex-col gap-10">
              <div>
                <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Reading now
                </h3>
                <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  {readingNow.map((book) => (
                    <li key={book.id} className="library-card">
                      <BookCard
                        code={book.code}
                        title={book.title}
                        titleLang={titleLangFor(book.title)}
                        summary={book.summary}
                        status={book.status as "PLANNED" | "IN_PROGRESS" | "PUBLISHED"}
                        courseName={book.course ? `${book.course.code} · ${book.course.title}` : null}
                        pathwayName={book.pathway?.title ?? null}
                        href={`/library/${book.slug}`}
                        chapterCount={book.chapters.length}
                      />
                    </li>
                  ))}
                </ul>
              </div>

              {inPreparation.length > 0 ? (
                <div>
                  <PatternDivider className="mb-8 max-w-sm" />
                  <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      In preparation — the planned catalogue
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {inPreparation.length} titles from the approved curriculum catalogue. Each
                      entry shows its approved outline; none is finished teaching material.
                    </p>
                  </div>
                  <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {inPreparation.map((book) => (
                      <li key={book.id} className="library-card">
                        <BookCard
                          code={book.code}
                          title={book.title}
                          titleLang={titleLangFor(book.title)}
                          summary={book.summary}
                          status={"PLANNED" as const}
                          courseName={book.course ? `${book.course.code} · ${book.course.title}` : null}
                          pathwayName={book.pathway?.title ?? null}
                          href={`/library/${book.slug}`}
                          chapterCount={book.chapters.length}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : books.length > 0 ? (
            <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {books.map((book) => (
                <li key={book.id} className="library-card">
                  <BookCard
                    code={book.code}
                    title={book.title}
                    titleLang={titleLangFor(book.title)}
                    summary={book.summary}
                    status={book.status as "PLANNED" | "IN_PROGRESS" | "PUBLISHED"}
                    courseName={book.course ? `${book.course.code} · ${book.course.title}` : null}
                    pathwayName={book.pathway?.title ?? null}
                    href={`/library/${book.slug}`}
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
