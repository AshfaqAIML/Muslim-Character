import type { Metadata } from "next";
import Link from "next/link";
import {
  getBookStructure,
  listBooksForPicker,
} from "@/lib/cms/structure";
import { ActionButton } from "@/components/admin/action-button";
import { StatusBadge, statusLabel } from "@/components/admin/status-badge";
import { UnitDialog, ChapterDialog, LessonDialog } from "./structure-dialogs";
import {
  deleteUnitAction,
  deleteChapterAction,
  deleteLessonAction,
  moveEntryAction,
  changeChapterStatusAction,
} from "./actions";
import { STATUS_TRANSITIONS } from "@/lib/validation/common";

export const metadata: Metadata = { title: "Chapters & lessons" };

/** Request-time rendering: session and database data. */
export const instant = false;

function MoveButtons({
  kind,
  entryId,
}: {
  kind: "unit" | "chapter" | "lesson";
  entryId: string;
}) {
  return (
    <span className="inline-flex overflow-hidden rounded-md border border-border">
      <ActionButton
        action={moveEntryAction}
        fields={{ kind, entryId, direction: "up" }}
        variant="ghost"
        size="sm"
        title="Move up"
      >
        ↑
      </ActionButton>
      <ActionButton
        action={moveEntryAction}
        fields={{ kind, entryId, direction: "down" }}
        variant="ghost"
        size="sm"
        title="Move down"
      >
        ↓
      </ActionButton>
    </span>
  );
}

/**
 * Structure editor — the volume → unit → chapter → lesson tree of a
 * book, with ordering, lifecycle controls per chapter and links into the
 * content editor.
 */
export default async function AdminChaptersPage({
  searchParams,
}: {
  searchParams: Promise<{ book?: string }>;
}) {
  const params = await searchParams;
  const books = await listBooksForPicker();
  const selected = books.find((book) => book.id === params.book) ?? books[0];

  const structure = selected ? await getBookStructure(selected.id) : null;
  type ChapterList = NonNullable<typeof structure>["chapters"];

  // Chapters grouped by unit (or "directly under the book").
  const unitChapters = new Map<string | null, ChapterList>();
  for (const chapter of structure?.chapters ?? []) {
    const key = chapter.unitId ?? null;
    const list = unitChapters.get(key) ?? ([] as ChapterList);
    list.push(chapter);
    unitChapters.set(key, list);
  }
  const volumeUnitIds = new Set(
    (structure?.volumes ?? []).flatMap((volume) => volume.units.map((unit) => unit.id)),
  );

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Chapters &amp; lessons
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          The reading structure of a book. Volume → unit → chapter → lesson; chapters may
          also sit directly under the book.
        </p>
      </header>

      <form method="get" className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4">
        <label htmlFor="book" className="text-sm text-muted-foreground">
          Book
        </label>
        <select
          id="book"
          name="book"
          defaultValue={selected?.id ?? ""}
          className="min-w-56 max-w-full rounded-md border border-border bg-background px-2.5 py-2 text-sm text-foreground"
        >
          {books.map((book) => (
            <option key={book.id} value={book.id}>
              {book.code} — {book.title}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
        >
          Open
        </button>
        {structure ? (
          <span className="text-xs text-muted-foreground">
            <StatusBadge status={structure.status} /> · {structure.chapters.length} chapter
            {structure.chapters.length === 1 ? "" : "s"}
          </span>
        ) : null}
      </form>

      {!structure ? (
        <p className="rounded-xl border border-border bg-card px-5 py-10 text-center text-sm text-muted-foreground">
          No books exist yet — create one under Books &amp; volumes.
        </p>
      ) : (
        <div className="grid gap-5">
          {/* Volumes */}
          {structure.volumes.map((volume) => (
            <section
              key={volume.id}
              className="rounded-xl border border-border bg-card p-5"
              aria-label={`Volume: ${volume.title}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-foreground">
                  <span className="mr-2 rounded bg-gold-100 px-2 py-0.5 text-xs font-semibold text-gold-700 dark:bg-gold-800/40 dark:text-gold-300">
                    Volume
                  </span>
                  {volume.title}
                </h2>
                <UnitDialog bookId={structure.id} volumeId={volume.id} triggerLabel="Add unit" />
              </div>
              <div className="mt-4 grid gap-4">
                {volume.units.map((unit) => (
                  <UnitBlock
                    key={unit.id}
                    unit={unit}
                    chapters={unitChapters.get(unit.id) ?? []}
                    bookId={structure.id}
                  />
                ))}
                {volume.units.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No units in this volume.</p>
                ) : null}
              </div>
            </section>
          ))}

          {/* Units directly under the book */}
          {structure.units
            .filter((unit) => !volumeUnitIds.has(unit.id))
            .map((unit) => (
              <UnitBlock
                key={unit.id}
                unit={unit}
                chapters={unitChapters.get(unit.id) ?? []}
                bookId={structure.id}
              />
            ))}

          {/* Chapters directly under the book */}
          <section className="rounded-xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-foreground">Chapters &amp; lessons</h2>
              <ChapterDialog
                bookId={structure.id}
                triggerLabel="Add chapter"
                suggestedOrder={structure.chapters.length}
              />
            </div>
            <ChapterList
              chapters={unitChapters.get(null) ?? []}
              showMove
            />
          </section>

          <UnitDialog bookId={structure.id} triggerLabel="Add unit (no volume)" />
        </div>
      )}
    </div>
  );

  function UnitBlock({
    unit,
    chapters,
    bookId,
  }: {
    unit: { id: string; title: string; description: string | null };
    chapters: ChapterList;
    bookId: string;
  }) {
    return (
      <div className="rounded-lg border border-border/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-foreground">
            <span className="mr-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Unit
            </span>
            {unit.title}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <MoveButtons kind="unit" entryId={unit.id} />
            <UnitDialog bookId={bookId} unit={{ id: unit.id, title: unit.title, description: unit.description, order: 0 }} triggerLabel="Edit" />
            <ActionButton
              action={deleteUnitAction}
              fields={{ unitId: unit.id }}
              variant="destructive"
              confirm={`Delete unit "${unit.title}"? Refused while chapters exist.`}
            >
              Delete
            </ActionButton>
          </div>
        </div>
        <div className="mt-3 grid gap-2 pl-4">
          <ChapterList chapters={chapters} showMove />
          <ChapterDialog bookId={bookId} unitId={unit.id} triggerLabel="Add chapter" suggestedOrder={chapters.length} />
        </div>
      </div>
    );
  }

  function ChapterList({
    chapters,
    showMove,
  }: {
    chapters: ChapterList;
    showMove?: boolean;
  }) {
    if (chapters.length === 0) {
      return <p className="py-1 text-sm text-muted-foreground">No chapters here yet.</p>;
    }
    return (
      <ul className="grid gap-2">
        {chapters.map((chapter) => {
          const allowed =
            STATUS_TRANSITIONS[chapter.status as keyof typeof STATUS_TRANSITIONS] ?? [];
          return (
            <li
              key={chapter.id}
              className="rounded-lg border border-border/60 px-4 py-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-foreground">
                    <span className="mr-1.5 text-xs font-semibold text-muted-foreground">
                      {chapter.order + 1}.
                    </span>
                    {chapter.title}
                  </span>
                  <StatusBadge status={chapter.status} />
                  <span className="text-xs text-muted-foreground">/read/…/{chapter.slug}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {showMove ? <MoveButtons kind="chapter" entryId={chapter.id} /> : null}
                  <Link
                    href={`/admin/content?chapter=${chapter.id}`}
                    className="rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-muted"
                  >
                    Content →
                  </Link>
                  <ChapterDialog
                    bookId={structure!.id}
                    chapter={{
                      id: chapter.id,
                      title: chapter.title,
                      slug: chapter.slug,
                      summary: chapter.summary,
                      readingMinutes: chapter.readingMinutes,
                      order: chapter.order,
                    }}
                    triggerLabel="Edit"
                  />
                  <ActionButton
                    action={deleteChapterAction}
                    fields={{ chapterId: chapter.id }}
                    variant="destructive"
                    confirm={`Delete chapter "${chapter.title}"? Its content blocks are removed too.`}
                  >
                    Delete
                  </ActionButton>
                </div>
              </div>

              {allowed.length > 0 ? (
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-muted-foreground">
                    {statusLabel(chapter.status)} →
                  </span>
                  {allowed.map((status) => (
                    <ActionButton
                      key={status}
                      action={changeChapterStatusAction}
                      fields={{ chapterId: chapter.id, status }}
                      variant="ghost"
                      size="sm"
                    >
                      {statusLabel(status)}
                    </ActionButton>
                  ))}
                </div>
              ) : null}

              {chapter.lessons.length > 0 ? (
                <ul className="mt-3 grid gap-1.5 border-t border-border/50 pt-3">
                  {chapter.lessons.map((lesson) => (
                    <li
                      key={lesson.id}
                      className="flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="text-sm text-foreground">
                        <span className="mr-2 rounded bg-muted px-1.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                          Lesson
                        </span>
                        {lesson.title}
                      </span>
                      <span className="flex flex-wrap items-center gap-2">
                        <MoveButtons kind="lesson" entryId={lesson.id} />
                        <Link
                          href={`/admin/content?chapter=${chapter.id}&lesson=${lesson.id}`}
                          className="rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-muted"
                        >
                          Content →
                        </Link>
                        <LessonDialog
                          chapterId={chapter.id}
                          lesson={{
                            id: lesson.id,
                            title: lesson.title,
                            summary: lesson.summary,
                            durationMinutes: lesson.durationMinutes,
                            order: lesson.order,
                          }}
                          suggestedOrder={lesson.order}
                          triggerLabel="Edit"
                        />
                        <ActionButton
                          action={deleteLessonAction}
                          fields={{ lessonId: lesson.id }}
                          variant="destructive"
                          confirm={`Delete lesson "${lesson.title}"?`}
                        >
                          Delete
                        </ActionButton>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-2">
                <LessonDialog
                  chapterId={chapter.id}
                  triggerLabel="Add lesson"
                  suggestedOrder={chapter.lessons.length}
                />
              </div>
            </li>
          );
        })}
      </ul>
    );
  }
}
