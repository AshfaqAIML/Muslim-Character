"use client";

/**
 * Shared book form (create and edit) plus the volume add/edit dialog.
 */
import { useActionState } from "react";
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
  SelectField,
  StateMessage,
  SubmitButton,
  fieldError,
} from "@/components/admin/form-controls";
import { createVolumeAction, updateVolumeAction } from "./actions";
import { useDialogAction } from "@/components/admin/use-dialog-action";
import type { ActionResult } from "@/lib/cms/service-utils";

export interface BookFormValues {
  id?: string;
  code: string;
  slug: string;
  title: string;
  summary: string | null;
  description: string | null;
  order: number;
  courseId: string | null;
  pathwayId: string | null;
  coverMediaId: string | null;
}

export interface CourseOption {
  id: string;
  code: string;
  title: string;
}

export interface PathwayOption {
  id: string;
  code: string;
  title: string;
}

export interface MediaOption {
  id: string;
  label: string;
}

export function BookForm({
  action,
  values,
  courses,
  pathways,
  coverMedia,
  submitLabel,
}: {
  action: (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>;
  values: BookFormValues;
  courses: CourseOption[];
  pathways: PathwayOption[];
  coverMedia: MediaOption[];
  submitLabel: string;
}) {
  const [state, formAction] = useActionState<ActionResult | null, FormData>(action, null);

  return (
    <form action={formAction} className="grid gap-5">
      {values.id ? <input type="hidden" name="bookId" value={values.id} /> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          name="code"
          label="Book code"
          defaultValue={values.code}
          required
          placeholder="YE-01"
          help="Two letters + two digits (pathway prefix)."
          error={fieldError(state, "code")}
        />
        <TextField
          name="slug"
          label="Slug (URL)"
          defaultValue={values.slug}
          required
          placeholder="ye-01"
          help="Appears as /library/[slug] and /read/[slug]/…"
          error={fieldError(state, "slug")}
        />
      </div>
      <TextField
        name="title"
        label="Title"
        defaultValue={values.title}
        required
        error={fieldError(state, "title")}
      />
      <TextareaField
        name="summary"
        label="Summary (card text)"
        defaultValue={values.summary}
        dir="rtl"
        rows={2}
        error={fieldError(state, "summary")}
      />
      <TextareaField
        name="description"
        label="Description (page body)"
        defaultValue={values.description}
        dir="rtl"
        rows={5}
        error={fieldError(state, "description")}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          name="courseId"
          label="Course (optional)"
          defaultValue={values.courseId}
          options={courses.map((course) => ({
            value: course.id,
            label: `${course.code} — ${course.title}`,
          }))}
          help="Books can be standalone library items."
          error={fieldError(state, "courseId")}
        />
        <SelectField
          name="pathwayId"
          label="Pathway (optional)"
          defaultValue={values.pathwayId}
          options={pathways.map((pathway) => ({
            value: pathway.id,
            label: `${pathway.code} — ${pathway.title}`,
          }))}
          error={fieldError(state, "pathwayId")}
        />
      </div>
      {values.id ? (
        <SelectField
          name="coverMediaId"
          label="Cover image (media library)"
          defaultValue={values.coverMediaId}
          options={coverMedia.map((asset) => ({ value: asset.id, label: asset.label }))}
          help="Optional — the typographic cover is used otherwise."
          error={fieldError(state, "coverMediaId")}
        />
      ) : null}
      <TextField
        name="order"
        label="Order"
        type="number"
        defaultValue={values.order}
        error={fieldError(state, "order")}
      />
      <StateMessage state={state} />
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={() => window.history.back()}>
          Cancel
        </Button>
        <SubmitButton>{submitLabel}</SubmitButton>
      </div>
    </form>
  );
}

export interface VolumeRow {
  id?: string;
  title: string;
  description: string | null;
  order: number;
}

export function VolumeDialog({
  bookId,
  volume,
  triggerLabel,
}: {
  bookId: string;
  volume?: VolumeRow;
  triggerLabel: string;
}) {
  const editing = Boolean(volume?.id);
  const { state, formAction: action, open, setOpen } = useDialogAction(
    editing ? updateVolumeAction : createVolumeAction,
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
          <DialogTitle>{editing ? "Edit volume" : "Add volume"}</DialogTitle>
          <DialogDescription>
            Volumes group units within a book (e.g. Part I, Part II).
          </DialogDescription>
        </DialogHeader>
        <form action={action} className="grid gap-4">
          {volume?.id ? <input type="hidden" name="volumeId" value={volume.id} /> : null}
          <input type="hidden" name="bookId" value={bookId} />
          <TextField
            name="title"
            label="Volume title"
            defaultValue={volume?.title}
            required
            dir="rtl"
            error={fieldError(state, "title")}
          />
          <TextareaField
            name="description"
            label="Description (optional)"
            defaultValue={volume?.description}
            dir="rtl"
            rows={2}
            error={fieldError(state, "description")}
          />
          <TextField
            name="order"
            label="Order"
            type="number"
            defaultValue={volume?.order ?? 0}
            error={fieldError(state, "order")}
          />
          <StateMessage state={state} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <SubmitButton>{editing ? "Save volume" : "Add volume"}</SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
