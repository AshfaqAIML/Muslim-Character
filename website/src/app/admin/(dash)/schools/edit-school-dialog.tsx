"use client";

/**
 * School edit dialog — presentation fields of a school (seeded structural
 * data). The public landing pages read these fields.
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
import { updateSchoolAction } from "./actions";
import { useDialogAction } from "@/components/admin/use-dialog-action";
import { parseStringList } from "@/lib/validation/common";
export interface SchoolRow {
  id: string;
  code: string;
  slug: string;
  title: string;
  focus: string | null;
  introduction: string | null;
  progression: string | null;
  objectives: string | null;
  outcomes: string | null;
  order: number;
}

export function EditSchoolDialog({ school }: { school: SchoolRow }) {
  const { state, formAction: action, open, setOpen } = useDialogAction(updateSchoolAction);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit school — {school.title}</DialogTitle>
          <DialogDescription>
            Presentation fields of the school landing page. Codes and slugs form the public URLs.
          </DialogDescription>
        </DialogHeader>
        <form action={action} className="grid gap-4">
          <input type="hidden" name="schoolId" value={school.id} />
          <div className="grid grid-cols-2 gap-4">
            <TextField
              name="code"
              label="Code (A–E)"
              defaultValue={school.code}
              required
              error={fieldError(state, "code")}
            />
            <TextField
              name="order"
              label="Order"
              type="number"
              defaultValue={school.order}
              error={fieldError(state, "order")}
            />
          </div>
          <TextField
            name="slug"
            label="Slug (URL)"
            defaultValue={school.slug}
            required
            error={fieldError(state, "slug")}
            help="Lowercase kebab-case, e.g. modern-world"
          />
          <TextField
            name="title"
            label="Title"
            defaultValue={school.title}
            required
            error={fieldError(state, "title")}
          />
          <TextField
            name="focus"
            label="Focus line (optional)"
            defaultValue={school.focus}
            dir="rtl"
            error={fieldError(state, "focus")}
          />
          <TextareaField
            name="introduction"
            label="Introduction (Urdu, optional)"
            defaultValue={school.introduction}
            dir="rtl"
            rows={4}
            error={fieldError(state, "introduction")}
          />
          <TextareaField
            name="objectives"
            label="Learning objectives (one per line)"
            defaultValue={parseStringList(school.objectives).join("\n")}
            dir="rtl"
            rows={4}
            error={fieldError(state, "objectives")}
          />
          <TextareaField
            name="outcomes"
            label="Learning outcomes (one per line)"
            defaultValue={parseStringList(school.outcomes).join("\n")}
            dir="rtl"
            rows={4}
            error={fieldError(state, "outcomes")}
          />
          <TextareaField
            name="progression"
            label="Progression note (optional)"
            defaultValue={school.progression}
            dir="rtl"
            rows={3}
            error={fieldError(state, "progression")}
          />
          <StateMessage state={state} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <SubmitButton>Save school</SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
