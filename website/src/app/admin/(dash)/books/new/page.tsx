import type { Metadata } from "next";
import Link from "next/link";
import { listPathwaysForForm } from "@/lib/cms/courses";
import { prisma } from "@/lib/db";
import { BookForm } from "../book-form";
import { createBookAction } from "../actions";

export const metadata: Metadata = { title: "New book" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Create a new book — starts as PLANNED; drafting chapters and the
 * public-draft rule move it through the lifecycle.
 */
export default async function NewBookPage() {
  const [courses, pathways] = await Promise.all([
    prisma.course.findMany({
      where: { deletedAt: null },
      orderBy: [{ school: { order: "asc" } }, { order: "asc" }],
      select: { id: true, code: true, title: true },
    }),
    listPathwaysForForm(),
  ]);

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <Link href="/admin/books" className="text-sm text-muted-foreground hover:text-foreground">
          ← Books
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">New book</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          New books enter the library as <strong>Planned</strong> — visible as an honest
          &ldquo;in preparation&rdquo; entry until chapters are drafted.
        </p>
      </header>
      <div className="rounded-xl border border-border bg-card p-6">
        <BookForm
          action={createBookAction}
          submitLabel="Create book"
          courses={courses}
          pathways={pathways.map((p) => ({ id: p.id, code: p.code, title: p.title }))}
          coverMedia={[]}
          values={{
            code: "",
            slug: "",
            title: "",
            summary: null,
            description: null,
            order: 0,
            courseId: null,
            pathwayId: null,
            coverMediaId: null,
          }}
        />
      </div>
    </div>
  );
}
