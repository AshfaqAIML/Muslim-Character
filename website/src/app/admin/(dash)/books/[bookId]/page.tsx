import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBookDetail } from "@/lib/cms/books";
import { listVersions } from "@/lib/cms/status";
import { listPathwaysForForm } from "@/lib/cms/courses";
import { listMedia } from "@/lib/cms/media";
import { prisma } from "@/lib/db";
import { BookForm, VolumeDialog } from "../book-form";
import {
  updateBookAction,
  deleteBookAction,
  changeBookStatusAction,
  deleteVolumeAction,
} from "../actions";
import { ActionButton } from "@/components/admin/action-button";
import { StatusBadge, statusLabel } from "@/components/admin/status-badge";
import { STATUS_TRANSITIONS } from "@/lib/validation/common";

export const metadata: Metadata = { title: "Edit book" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Book edit page — presentation, mapping, cover, lifecycle, volumes and
 * a chapter overview linking into the structure and content editors.
 */
export default async function EditBookPage({
  params,
}: {
  params: Promise<{ bookId: string }>;
}) {
  const { bookId } = await params;
  const book = await getBookDetail(bookId);
  if (!book) notFound();

  const [courses, pathways, media, versions] = await Promise.all([
    prisma.course.findMany({
      where: { deletedAt: null },
      orderBy: [{ school: { order: "asc" } }, { order: "asc" }],
      select: { id: true, code: true, title: true },
    }),
    listPathwaysForForm(),
    listMedia({ type: "image" }),
    listVersions("book", book.id),
  ]);

  const allowed = STATUS_TRANSITIONS[book.status as keyof typeof STATUS_TRANSITIONS] ?? [];

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link href="/admin/books" className="text-sm text-muted-foreground hover:text-foreground">
            ← Books
          </Link>
          <h1 className="mt-2 flex flex-wrap items-center gap-3 text-2xl font-semibold tracking-tight text-foreground">
            <span className="rounded bg-muted px-2 py-0.5 text-base font-semibold text-muted-foreground">
              {book.code}
            </span>
            {book.title}
          </h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <StatusBadge status={book.status} />
            <span>
              {book.chapters.length} chapter{book.chapters.length === 1 ? "" : "s"} ·{" "}
              {book.volumes.length} volume{book.volumes.length === 1 ? "" : "s"}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/library/${book.slug}`}
            className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            View public page
          </Link>
          <Link
            href={`/admin/chapters?book=${book.id}`}
            className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            Chapters &amp; lessons
          </Link>
          <ActionButton
            action={deleteBookAction}
            fields={{ bookId: book.id }}
            variant="destructive"
            confirm={`Delete book "${book.title}"? Refused while chapters exist.`}
          >
            Delete
          </ActionButton>
        </div>
      </header>

      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold text-foreground">Publishing lifecycle</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Current status: <strong>{statusLabel(book.status)}</strong>. The public-draft rule
          (decision 0003) applies while the book is In progress.{" "}
          {versions.length > 0
            ? `Version history: ${versions.map((v) => `v${v.versionNumber}`).join(", ")}.`
            : "Not yet published — no version snapshots."}
        </p>
        {allowed.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {allowed.map((status) => (
              <ActionButton
                key={status}
                action={changeBookStatusAction}
                fields={{ bookId: book.id, status }}
              >
                → {statusLabel(status)}
              </ActionButton>
            ))}
          </div>
        ) : null}
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <BookForm
          action={updateBookAction}
          submitLabel="Save book"
          courses={courses}
          pathways={pathways.map((p) => ({ id: p.id, code: p.code, title: p.title }))}
          coverMedia={media.map((asset) => ({
            id: asset.id,
            label: `${asset.altText ?? asset.storageKey.slice(0, 40)} (${asset.mimeType})`,
          }))}
          values={{
            id: book.id,
            code: book.code,
            slug: book.slug,
            title: book.title,
            summary: book.summary,
            description: book.description,
            order: book.order,
            courseId: book.course?.id ?? null,
            pathwayId: book.pathway?.id ?? null,
            coverMediaId: book.coverMedia?.id ?? null,
          }}
        />
      </section>

      <section className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Volumes</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Optional top-level grouping of units.
            </p>
          </div>
          <VolumeDialog bookId={book.id} triggerLabel="Add volume" />
        </div>
        {book.volumes.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">No volumes.</p>
        ) : (
          <ul className="mt-3 grid gap-2">
            {book.volumes.map((volume, index) => (
              <li
                key={volume.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/70 px-4 py-2.5"
              >
                <span className="text-sm text-foreground">
                  <span className="mr-2 text-xs font-semibold text-muted-foreground">
                    #{index + 1}
                  </span>
                  {volume.title}
                </span>
                <span className="flex items-center gap-2">
                  <VolumeDialog
                    bookId={book.id}
                    triggerLabel="Edit"
                    volume={{
                      id: volume.id,
                      title: volume.title,
                      description: volume.description,
                      order: volume.order,
                    }}
                  />
                  <ActionButton
                    action={deleteVolumeAction}
                    fields={{ volumeId: volume.id }}
                    variant="destructive"
                    confirm={`Delete volume "${volume.title}"? Refused while units are attached.`}
                  >
                    Delete
                  </ActionButton>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold text-foreground">Chapters</h2>
        {book.chapters.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            No chapters yet — create them in the structure editor.
          </p>
        ) : (
          <ul className="mt-3 grid gap-1.5 text-sm">
            {book.chapters.map((chapter) => (
              <li key={chapter.id} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-foreground">
                  <span className="text-xs font-semibold text-muted-foreground">
                    {chapter.order + 1}.
                  </span>
                  {chapter.title}
                  <StatusBadge status={chapter.status} />
                </span>
                <Link
                  href={`/admin/content?chapter=${chapter.id}`}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Edit content →
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
