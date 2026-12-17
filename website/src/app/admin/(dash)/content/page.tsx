import type { Metadata } from "next";
import Link from "next/link";
import { listBlocks, listChaptersForPicker } from "@/lib/cms/blocks";
import { listMedia } from "@/lib/cms/media";
import { prisma } from "@/lib/db";
import { ChapterBlocks } from "@/components/domain/chapter-blocks";
import { ActionButton } from "@/components/admin/action-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { AddBlockDialog, EditBlockDialog, type LookupOptions } from "./block-editor";
import { deleteBlockAction, moveBlockAction } from "./actions";
import { BLOCK_FORM_SPECS } from "@/lib/cms/block-forms";

export const metadata: Metadata = { title: "Content editor" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * The structured block editor (decision progress-status/00-project-foundation/decisions/0004-cms-block-editor.md): pick a
 * chapter (or lesson within one), then compose its content from the 20
 * typed blocks. Previews render through the same production renderer the
 * public reader uses.
 */
export default async function ContentEditorPage({
  searchParams,
}: {
  searchParams: Promise<{ chapter?: string; lesson?: string }>;
}) {
  const params = await searchParams;
  const chapters = await listChaptersForPicker();
  if (chapters.length === 0) {
    return (
      <div className="grid gap-6 [&>*]:min-w-0">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Content editor
          </h1>
        </header>
        <p className="rounded-xl border border-border bg-card px-5 py-10 text-center text-sm text-muted-foreground">
          No chapters exist yet — create a book and chapters first.
        </p>
      </div>
    );
  }

  const selectedChapter =
    chapters.find((chapter) => chapter.id === params.chapter) ?? chapters[0];
  const selectedLesson = selectedChapter.lessons.find(
    (lesson) => lesson.id === params.lesson,
  );

  const [blocks, mediaImages, mediaAudio, mediaVideos, quran, hadith, sources, resources] =
    await Promise.all([
      listBlocks(selectedChapter.id, selectedLesson ? "lesson" : "chapter", selectedLesson?.id),
      listMedia({ type: "image" }),
      listMedia({ type: "audio" }),
      listMedia({ type: "video" }),
      prisma.quranReference.findMany({ select: { id: true, citation: true }, take: 100 }),
      prisma.hadithReference.findMany({ select: { id: true, citation: true }, take: 100 }),
      prisma.sourceReference.findMany({ select: { id: true, citationText: true }, take: 100 }),
      prisma.learningResource.findMany({ where: { deletedAt: null }, select: { id: true, title: true }, take: 100 }),
    ]);

  const mediaLabel = (asset: { storageKey: string; altText: string | null; mimeType: string }) =>
    `${asset.altText ?? asset.storageKey.split("/").pop()} · ${asset.mimeType}`;

  const lookups: LookupOptions = {
    media: [
      ...mediaImages.map((asset) => ({ value: asset.id, label: `[image] ${mediaLabel(asset)}` })),
      ...mediaAudio.map((asset) => ({ value: asset.id, label: `[audio] ${mediaLabel(asset)}` })),
      ...mediaVideos.map((asset) => ({ value: asset.id, label: `[video] ${mediaLabel(asset)}` })),
    ],
    quran: quran.map((row) => ({ value: row.id, label: row.citation })),
    hadith: hadith.map((row) => ({ value: row.id, label: row.citation })),
    source: sources.map((row) => ({ value: row.id, label: row.citationText })),
    assessment: [], // Assessments arrive in Phase 11
    resource: resources.map((row) => ({ value: row.id, label: row.title })),
  };

  const scopeTitle = selectedLesson
    ? `Lesson — ${selectedLesson.title}`
    : "Chapter-level blocks";

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Content editor
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Compose chapters and lessons from the 20 structured block types. Previews use
          the public reader&apos;s renderer.
        </p>
      </header>

      <form
        method="get"
        className="grid gap-3 rounded-xl border border-border bg-card p-4 [&>*]:min-w-0 sm:grid-cols-2"
      >
        <label className="grid gap-1.5 text-sm text-muted-foreground">
          Chapter
          <select
            name="chapter"
            defaultValue={selectedChapter.id}
            className="w-full min-w-0 rounded-md border border-border bg-background px-2.5 py-2 text-sm text-foreground"
          >
            {chapters.map((chapter) => (
              <option key={chapter.id} value={chapter.id}>
                {chapter.book.code} · {chapter.order + 1}. {chapter.title}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm text-muted-foreground">
          Scope
          <select
            name="lesson"
            defaultValue={selectedLesson?.id ?? ""}
            className="w-full min-w-0 rounded-md border border-border bg-background px-2.5 py-2 text-sm text-foreground"
            disabled={selectedChapter.lessons.length === 0}
          >
            <option value="">Chapter-level blocks</option>
            {selectedChapter.lessons.map((lesson) => (
              <option key={lesson.id} value={lesson.id}>
                Lesson — {lesson.title}
              </option>
            ))}
          </select>
        </label>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            Open
          </button>
        </div>
      </form>

      <section className="rounded-xl border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-foreground">
              <span dir="ltr" className="me-2 rounded bg-muted px-1.5 py-0.5 text-xs font-semibold text-muted-foreground">
                {selectedChapter.book.code}
              </span>
              {selectedChapter.title}
            </p>
            <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
              <StatusBadge status={selectedChapter.status} />
              <span>
                {scopeTitle} · {blocks.length} block{blocks.length === 1 ? "" : "s"}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/admin/chapters?book=${selectedChapter.book.id}`}
              className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              Structure
            </Link>
            <AddBlockDialog
              chapterId={selectedChapter.id}
              lessonId={selectedLesson?.id}
              lookups={lookups}
            />
          </div>
        </div>

        {blocks.length === 0 ? (
          <p className="px-5 py-12 text-center text-sm text-muted-foreground">
            No blocks yet in this scope — add the first one.
          </p>
        ) : (
          <ol className="divide-y divide-border/60">
            {blocks.map((block, index) => (
              <li key={block.id} className="grid gap-3 px-5 py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <span className="rounded bg-muted px-1.5 py-0.5 font-semibold text-foreground">
                      {index + 1}
                    </span>
                    <span className="rounded border border-border px-1.5 py-0.5">
                      {BLOCK_FORM_SPECS[block.type].label}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <ActionButton
                      action={moveBlockAction}
                      fields={{ blockId: block.id, direction: "up" }}
                      variant="ghost"
                      size="sm"
                      title="Move up"
                    >
                      ↑
                    </ActionButton>
                    <ActionButton
                      action={moveBlockAction}
                      fields={{ blockId: block.id, direction: "down" }}
                      variant="ghost"
                      size="sm"
                      title="Move down"
                    >
                      ↓
                    </ActionButton>
                    <EditBlockDialog
                      blockId={block.id}
                      type={block.type}
                      data={block.data as Record<string, unknown>}
                      lookups={lookups}
                      label="Edit"
                    />
                    <ActionButton
                      action={deleteBlockAction}
                      fields={{ blockId: block.id }}
                      variant="destructive"
                      confirm="Delete this block?"
                    >
                      Delete
                    </ActionButton>
                  </div>
                </div>
                {/* Production-rendered preview (wide tables scroll within the preview) */}
                <div className="overflow-x-auto rounded-lg border border-border/60 bg-background/60 px-4 py-4">
                  <ChapterBlocks blocks={[block]} />
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
