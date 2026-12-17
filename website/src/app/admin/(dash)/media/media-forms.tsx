"use client";

/**
 * Media library client components — upload form (enabled only when an
 * object-storage adapter is configured), register-by-URL form and the
 * metadata edit dialog.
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
import { Input } from "@/components/ui/input";
import {
  TextField,
  TextareaField,
  SelectField,
  StateMessage,
  SubmitButton,
  fieldError,
} from "@/components/admin/form-controls";
import {
  uploadMediaAction,
  registerMediaAction,
  updateMediaAction,
} from "./actions";
import { useDialogAction } from "@/components/admin/use-dialog-action";
import { MEDIA_TYPES } from "@/lib/validation/common";

const MEDIA_TYPE_OPTIONS = MEDIA_TYPES.map((type) => ({ value: type, label: type }));
import type { ActionResult } from "@/lib/cms/service-utils";

export function UploadForm({ enabled, adapterDescription }: { enabled: boolean; adapterDescription: string | null }) {
  const [state, action] = useActionState<ActionResult | null, FormData>(uploadMediaAction, null);

  if (!enabled) {
    return (
      <div className="rounded-lg border border-amber-300/60 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
        <p className="font-semibold">Uploads are disabled.</p>
        <p className="mt-1">
          No object storage is configured on this deployment ({adapterDescription ?? "no adapter"}).
          Register files by their public URL below, or configure S3-compatible storage —
          see Settings.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-1.5">
        <label htmlFor="file" className="text-[13px] font-medium">
          File <span className="text-destructive">*</span>
        </label>
        <Input
          id="file"
          name="file"
          type="file"
          required
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif,audio/mpeg,audio/mp4,audio/ogg,audio/wav,video/mp4,video/webm,application/pdf"
        />
        <p className="text-xs text-muted-foreground">
          Images, audio, video or PDF · at most 25 MB. SVG is not accepted.
        </p>
      </div>
      <TextField
        name="altText"
        label="Alt text (required for images, Urdu)"
        dir="rtl"
        placeholder="تصویر کا بیان"
        help="Mandatory for images — read by screen readers."
        error={fieldError(state, "altText")}
      />
      <StateMessage state={state} />
      <SubmitButton pendingLabel="Uploading…">Upload</SubmitButton>
    </form>
  );
}

export function RegisterForm() {
  const [state, action] = useActionState<ActionResult | null, FormData>(registerMediaAction, null);

  return (
    <form action={action} className="grid gap-4">
      <TextField
        name="url"
        label="Public URL"
        type="url"
        required
        placeholder="https://example.com/image.jpg"
        error={fieldError(state, "url")}
      />
      <SelectField
        name="type"
        label="Type"
        required
        options={MEDIA_TYPE_OPTIONS}
        placeholder="Choose the asset type…"
        error={fieldError(state, "type")}
      />
      <TextField
        name="altText"
        label="Alt text (required for images, Urdu)"
        dir="rtl"
        error={fieldError(state, "altText")}
      />
      <TextField
        name="altTextEn"
        label="Alt text (English, optional)"
        error={fieldError(state, "altTextEn")}
      />
      <TextareaField
        name="caption"
        label="Caption (optional)"
        dir="rtl"
        rows={2}
        error={fieldError(state, "caption")}
      />
      <StateMessage state={state} />
      <SubmitButton>Register</SubmitButton>
    </form>
  );
}

export function EditMediaDialog({
  asset,
}: {
  asset: {
    id: string;
    type: string;
    altText: string | null;
    altTextEn: string | null;
    caption: string | null;
  };
}) {
  const { state, formAction, open, setOpen } = useDialogAction(updateMediaAction);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit asset metadata</DialogTitle>
          <DialogDescription>
            Alt text keeps the library accessible.
          </DialogDescription>
        </DialogHeader>
        <form action={formAction} className="grid gap-4">
          <input type="hidden" name="mediaId" value={asset.id} />
          <TextField
            name="altText"
            label={`Alt text (Urdu${asset.type === "image" ? ", required" : ", optional"})`}
            defaultValue={asset.altText}
            dir="rtl"
            error={fieldError(state, "altText")}
          />
          <TextField
            name="altTextEn"
            label="Alt text (English, optional)"
            defaultValue={asset.altTextEn}
            error={fieldError(state, "altTextEn")}
          />
          <TextareaField
            name="caption"
            label="Caption (optional)"
            defaultValue={asset.caption}
            dir="rtl"
            rows={2}
            error={fieldError(state, "caption")}
          />
          <StateMessage state={state} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <SubmitButton>Save</SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
