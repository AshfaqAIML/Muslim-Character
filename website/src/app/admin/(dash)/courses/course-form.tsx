"use client";

/**
 * Shared course form (create and edit). Presentation fields from the
 * preserved curriculum catalogue; pathway mapping via checkboxes.
 */
import { useActionState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  TextField,
  TextareaField,
  SelectField,
  StateMessage,
  SubmitButton,
  fieldError,
} from "@/components/admin/form-controls";
import { parseStringList } from "@/lib/validation/common";
import type { ActionResult } from "@/lib/cms/service-utils";

export interface CourseFormValues {
  id?: string;
  code: string;
  slug: string;
  title: string;
  summary: string | null;
  description: string | null;
  objectives: string | null;
  completionRequirements: string | null;
  difficulty: string | null;
  targetAgeNote: string | null;
  order: number;
  pathwayIds: string[];
}

export interface SchoolOption {
  id: string;
  title: string;
  code: string;
}

export interface PathwayOption {
  id: string;
  title: string;
  code: string;
}

const DIFFICULTY_OPTIONS = [
  { value: "", label: "— not set —" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

export function CourseForm({
  action,
  values,
  schools,
  pathways,
  submitLabel,
  lockedSchoolId,
}: {
  action: (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>;
  values: CourseFormValues;
  schools: SchoolOption[];
  pathways: PathwayOption[];
  submitLabel: string;
  /** Set on edit: the course's school never changes after creation. */
  lockedSchoolId?: string;
}) {
  const [state, formAction] = useActionState<ActionResult | null, FormData>(action, null);

  return (
    <form action={formAction} className="grid gap-5">
      {values.id ? <input type="hidden" name="courseId" value={values.id} /> : null}

      <fieldset className="grid gap-4">
        <legend className="text-sm font-semibold text-foreground">Identity</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            name="code"
            label="Course code"
            defaultValue={values.code}
            required
            placeholder="A01"
            help="Letter + two digits, from the curriculum catalogue."
            error={fieldError(state, "code")}
          />
          <TextField
            name="slug"
            label="Slug (URL)"
            defaultValue={values.slug}
            required
            placeholder="a01-knowing-allah"
            help="Lowercase kebab-case; appears as /courses/[slug]."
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
        {lockedSchoolId ? (
          <input type="hidden" name="schoolId" value={lockedSchoolId} />
        ) : (
          <SelectField
            name="schoolId"
            label="School"
            required
            options={schools.map((school) => ({
              value: school.id,
              label: `${school.code} — ${school.title}`,
            }))}
            placeholder="Choose the school…"
            error={fieldError(state, "schoolId")}
          />
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            name="difficulty"
            label="Difficulty"
            defaultValue={values.difficulty}
            options={DIFFICULTY_OPTIONS}
            error={fieldError(state, "difficulty")}
          />
          <TextField
            name="order"
            label="Order within school"
            type="number"
            defaultValue={values.order}
            error={fieldError(state, "order")}
          />
        </div>
        <TextField
          name="targetAgeNote"
          label="Target age note (optional)"
          defaultValue={values.targetAgeNote}
          placeholder="7–10"
          error={fieldError(state, "targetAgeNote")}
        />
      </fieldset>

      <fieldset className="grid gap-4">
        <legend className="text-sm font-semibold text-foreground">Presentation</legend>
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
          rows={6}
          error={fieldError(state, "description")}
        />
        <TextareaField
          name="objectives"
          label="Objectives (one per line)"
          defaultValue={parseStringList(values.objectives).join("\n")}
          dir="rtl"
          rows={4}
          error={fieldError(state, "objectives")}
        />
        <TextareaField
          name="completionRequirements"
          label="Completion requirements (one per line)"
          defaultValue={parseStringList(values.completionRequirements).join("\n")}
          dir="rtl"
          rows={3}
          error={fieldError(state, "completionRequirements")}
        />
      </fieldset>

      <fieldset className="grid gap-3">
        <legend className="text-sm font-semibold text-foreground">Pathway mapping</legend>
        <p className="text-xs text-muted-foreground">
          Which age-based pathways list this course. At least one is expected from the
          curriculum mapping.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {pathways.map((pathway) => (
            <label
              key={pathway.id}
              className="flex items-center gap-2.5 rounded-md border border-border px-3 py-2 text-sm text-foreground"
            >
              <Checkbox
                name="pathways"
                value={pathway.id}
                defaultChecked={values.pathwayIds.includes(pathway.id)}
              />
              <span>
                <span className="mr-1.5 rounded bg-muted px-1 py-0.5 text-[11px] font-semibold text-muted-foreground">
                  {pathway.code}
                </span>
                {pathway.title}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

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
