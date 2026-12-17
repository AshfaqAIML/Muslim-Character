"use client";

/**
 * Structure dialogs: create/edit units, chapters and lessons. Each
 * dialog is a small form bound to its server action; the parent page
 * supplies context ids (book, volume, unit) as hidden fields.
 */
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  TextField,
  TextareaField,
  StateMessage,
  SubmitButton,
  fieldError,
} from "@/components/admin/form-controls";
import {
  createUnitAction,
  updateUnitAction,
  createChapterAction,
  updateChapterAction,
  createLessonAction,
  updateLessonAction,
} from "./actions";
import { useDialogAction } from "@/components/admin/use-dialog-action";

// ---------------------------------------------------------------------------
// Units
// ---------------------------------------------------------------------------

export function UnitDialog({
  bookId,
  volumeId,
  unit,
  triggerLabel,
  triggerVariant = "outline",
}: {
  bookId: string;
  volumeId?: string;
  unit?: { id: string; title: string; description: string | null; order: number };
  triggerLabel: string;
  triggerVariant?: "outline" | "secondary";
}) {
  const editing = Boolean(unit?.id);
  const { state, formAction, open, setOpen } = useDialogAction(
    editing ? updateUnitAction : createUnitAction,
  );

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant={triggerVariant} size={editing ? "sm" : "default"}>
            {triggerLabel}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit unit" : "Add unit"}</DialogTitle>
            <DialogDescription>
              Units group chapters (optionally inside a volume).
            </DialogDescription>
          </DialogHeader>
          <form action={formAction} className="grid gap-4">
            {unit?.id ? <input type="hidden" name="unitId" value={unit.id} /> : null}
            <input type="hidden" name="bookId" value={bookId} />
            {volumeId ? <input type="hidden" name="volumeId" value={volumeId} /> : null}
            <TextField
              name="title"
              label="Unit title"
              defaultValue={unit?.title}
              required
              dir="rtl"
              error={fieldError(state, "title")}
            />
            <TextareaField
              name="description"
              label="Description (optional)"
              defaultValue={unit?.description}
              dir="rtl"
              rows={2}
              error={fieldError(state, "description")}
            />
            <TextField
              name="order"
              label="Order"
              type="number"
              defaultValue={unit?.order ?? 0}
              error={fieldError(state, "order")}
            />
            <StateMessage state={state} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <SubmitButton>{editing ? "Save unit" : "Add unit"}</SubmitButton>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ---------------------------------------------------------------------------
// Chapters
// ---------------------------------------------------------------------------

export function ChapterDialog({
  bookId,
  unitId,
  chapter,
  triggerLabel,
  suggestedOrder,
}: {
  bookId: string;
  unitId?: string;
  chapter?: {
    id: string;
    title: string;
    slug: string;
    summary: string | null;
    readingMinutes: number | null;
    order: number;
  };
  triggerLabel: string;
  suggestedOrder?: number;
}) {
  const editing = Boolean(chapter?.id);
  const { state, formAction, open, setOpen } = useDialogAction(
    editing ? updateChapterAction : createChapterAction,
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={editing ? "outline" : "secondary"} size={editing ? "sm" : "default"}>
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit chapter" : "Add chapter"}</DialogTitle>
          <DialogDescription>
            Chapter slugs form the reader URL /read/[book]/[slug] and must be unique
            within the book.
          </DialogDescription>
        </DialogHeader>
        <form action={formAction} className="grid gap-4">
          {chapter?.id ? <input type="hidden" name="chapterId" value={chapter.id} /> : null}
          <input type="hidden" name="bookId" value={bookId} />
          {unitId ? <input type="hidden" name="unitId" value={unitId} /> : null}
          <TextField
            name="title"
            label="Chapter title"
            defaultValue={chapter?.title}
            required
            dir="rtl"
            error={fieldError(state, "title")}
          />
          <TextField
            name="slug"
            label="Slug (kebab-case, ASCII)"
            defaultValue={chapter?.slug}
            required
            placeholder="what-is-iman"
            error={fieldError(state, "slug")}
          />
          <TextareaField
            name="summary"
            label="Summary (optional)"
            defaultValue={chapter?.summary}
            dir="rtl"
            rows={2}
            error={fieldError(state, "summary")}
          />
          <div className="grid grid-cols-2 gap-4">
            <TextField
              name="readingMinutes"
              label="Reading minutes (optional)"
              type="number"
              defaultValue={chapter?.readingMinutes}
              error={fieldError(state, "readingMinutes")}
            />
            <TextField
              name="order"
              label="Order"
              type="number"
              defaultValue={chapter?.order ?? suggestedOrder ?? 0}
              error={fieldError(state, "order")}
            />
          </div>
          <StateMessage state={state} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <SubmitButton>{editing ? "Save chapter" : "Add chapter"}</SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

export function LessonDialog({
  chapterId,
  lesson,
  suggestedOrder,
  triggerLabel,
}: {
  chapterId: string;
  lesson?: {
    id: string;
    title: string;
    summary: string | null;
    durationMinutes: number | null;
    order: number;
  };
  suggestedOrder?: number;
  triggerLabel: string;
}) {
  const editing = Boolean(lesson?.id);
  const { state, formAction, open, setOpen } = useDialogAction(
    editing ? updateLessonAction : createLessonAction,
  );

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant={editing ? "outline" : "secondary"} size={editing ? "sm" : "default"}>
            {triggerLabel}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit lesson" : "Add lesson"}</DialogTitle>
            <DialogDescription>
              Lessons sit inside a chapter and hold their own content blocks.
            </DialogDescription>
          </DialogHeader>
          <form action={formAction} className="grid gap-4">
            {lesson?.id ? <input type="hidden" name="lessonId" value={lesson.id} /> : null}
            <input type="hidden" name="chapterId" value={chapterId} />
            <TextField
              name="title"
              label="Lesson title"
              defaultValue={lesson?.title}
              required
              dir="rtl"
              error={fieldError(state, "title")}
            />
            <TextareaField
              name="summary"
              label="Summary (optional)"
              defaultValue={lesson?.summary}
              dir="rtl"
              rows={2}
              error={fieldError(state, "summary")}
            />
            <div className="grid grid-cols-2 gap-4">
              <TextField
                name="durationMinutes"
                label="Duration minutes (optional)"
                type="number"
                defaultValue={lesson?.durationMinutes}
                error={fieldError(state, "durationMinutes")}
              />
              <TextField
                name="order"
                label="Order"
                type="number"
                defaultValue={lesson?.order ?? suggestedOrder ?? 0}
                error={fieldError(state, "order")}
              />
            </div>
            <StateMessage state={state} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <SubmitButton>{editing ? "Save lesson" : "Add lesson"}</SubmitButton>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
