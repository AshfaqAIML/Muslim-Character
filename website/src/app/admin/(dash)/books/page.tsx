import type { Metadata } from "next";
import Link from "next/link";
import { listBooks } from "@/lib/cms/books";
import { StatusBadge } from "@/components/admin/status-badge";

export const metadata: Metadata = { title: "Books & volumes" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Books management — library items with their course/pathway mapping and
 * chapter counts. The A02-01 public draft lives here.
 */
export default async function AdminBooksPage() {
  const books = await listBooks();

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Books &amp; volumes
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Library items. Volumes, chapters and lessons are managed on each book&apos;s page.
          </p>
        </div>
        <Link
          href="/admin/books/new"
          className="rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:bg-brand-800 dark:hover:bg-brand-400"
        >
          New book
        </Link>
      </header>

      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-180 text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-left">
              <th className="px-4 py-3 font-medium text-muted-foreground">Book</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Course</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Pathway</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Chapters</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id} className="border-b border-border/60 last:border-0">
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground">
                    <span className="mr-2 rounded bg-muted px-1.5 py-0.5 text-xs font-semibold text-muted-foreground">
                      {book.code}
                    </span>
                    {book.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">/library/{book.slug}</p>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {book.course?.code ?? "—"}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {book.pathway?.code ?? "—"}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{book._count.chapters}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={book.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/books/${book.id}`}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Open →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
