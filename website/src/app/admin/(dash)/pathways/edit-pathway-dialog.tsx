"use client";

/**
 * Pathway edit dialog — presentation fields of a learning pathway.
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
import { updatePathwayAction } from "./actions";
import { useDialogAction } from "@/components/admin/use-dialog-action";
export interface PathwayRow {
  id: string;
  code: string;
  slug: string;
  title: string;
  description: string | null;
  guardianNote: string | null;
  ageMin: number | null;
  ageMax: number | null;
  order: number;
}

export function EditPathwayDialog({ pathway }: { pathway: PathwayRow }) {
  const { state, formAction: action, open, setOpen } = useDialogAction(updatePathwayAction);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit pathway — {pathway.title}</DialogTitle>
          <DialogDescription>
            Age range drives the audience copy; the guardian note is shown to parents.
          </DialogDescription>
        </DialogHeader>
        <form action={action} className="grid gap-4">
          <input type="hidden" name="pathwayId" value={pathway.id} />
          <div className="grid grid-cols-2 gap-4">
            <TextField
              name="code"
              label="Code (two letters)"
              defaultValue={pathway.code}
              required
              error={fieldError(state, "code")}
            />
            <TextField
              name="order"
              label="Order"
              type="number"
              defaultValue={pathway.order}
              error={fieldError(state, "order")}
            />
          </div>
          <TextField
            name="slug"
            label="Slug (URL)"
            defaultValue={pathway.slug}
            required
            error={fieldError(state, "slug")}
          />
          <TextField
            name="title"
            label="Title"
            defaultValue={pathway.title}
            required
            error={fieldError(state, "title")}
          />
          <div className="grid grid-cols-2 gap-4">
            <TextField
              name="ageMin"
              label="Minimum age"
              type="number"
              defaultValue={pathway.ageMin}
              error={fieldError(state, "ageMin")}
            />
            <TextField
              name="ageMax"
              label="Maximum age"
              type="number"
              defaultValue={pathway.ageMax}
              error={fieldError(state, "ageMax")}
            />
          </div>
          <TextareaField
            name="description"
            label="Description (optional)"
            defaultValue={pathway.description}
            dir="rtl"
            rows={4}
            error={fieldError(state, "description")}
          />
          <TextareaField
            name="guardianNote"
            label="Guardian note (optional)"
            defaultValue={pathway.guardianNote}
            dir="rtl"
            rows={3}
            error={fieldError(state, "guardianNote")}
          />
          <StateMessage state={state} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <SubmitButton>Save pathway</SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
