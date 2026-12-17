"use client";

/**
 * Shared form primitives for the admin CMS forms (Phase 8).
 *
 * Small, typed helpers around the shadcn inputs: labelled fields with
 * inline validation errors, a pending-aware submit button and a uniform
 * message line for action results.
 */
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import type { ActionResult } from "@/lib/cms/service-utils";

export function Field({
  label,
  htmlFor,
  error,
  help,
  children,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  help?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={htmlFor} className="text-[13px] font-medium">
        {label}
      </Label>
      {children}
      {help && !error ? <p className="text-xs text-muted-foreground">{help}</p> : null}
      {error ? <p className="text-xs font-medium text-destructive">{error}</p> : null}
    </div>
  );
}

export function TextField({
  name,
  label,
  defaultValue,
  error,
  help,
  dir,
  placeholder,
  required,
  type = "text",
}: {
  name: string;
  label: string;
  defaultValue?: string | number | null;
  error?: string;
  help?: string;
  dir?: "rtl" | "ltr";
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <Field label={label} htmlFor={name} error={error} help={help}>
      <Input
        id={name}
        name={name}
        type={type}
        dir={dir}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue ?? undefined}
        className={dir === "rtl" ? "text-right" : undefined}
      />
    </Field>
  );
}

export function TextareaField({
  name,
  label,
  defaultValue,
  error,
  help,
  dir,
  placeholder,
  rows = 4,
  required,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  error?: string;
  help?: string;
  dir?: "rtl" | "ltr";
  placeholder?: string;
  rows?: number;
  required?: boolean;
}) {
  return (
    <Field label={label} htmlFor={name} error={error} help={help}>
      <Textarea
        id={name}
        name={name}
        dir={dir}
        rows={rows}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue ?? undefined}
        className={dir === "rtl" ? "text-right" : undefined}
      />
    </Field>
  );
}

export function SelectField({
  name,
  label,
  defaultValue,
  error,
  help,
  options,
  placeholder,
  required,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  error?: string;
  help?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <Field label={label} htmlFor={name} error={error} help={help}>
      <Select id={name} name={name} defaultValue={defaultValue ?? ""} required={required}>
        {!required ? <option value="">{placeholder ?? "— none —"}</option> : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </Field>
  );
}

export function SubmitButton({
  children,
  pendingLabel = "Saving…",
  variant = "primary",
}: {
  children: React.ReactNode;
  pendingLabel?: string;
  variant?: "primary" | "secondary" | "destructive" | "outline" | "ghost";
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} variant={variant}>
      {pending ? pendingLabel : children}
    </Button>
  );
}

export function StateMessage({ state }: { state?: ActionResult | null }) {
  if (!state) return null;
  if (state.ok) {
    return (
      <p className="rounded-md border border-emerald-300/60 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
        Saved.
      </p>
    );
  }
  return (
    <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
      {state.error}
    </p>
  );
}

/** Extract a field error for form rendering from an action result. */
export function fieldError(state: ActionResult | null | undefined, name: string): string | undefined {
  return state && !state.ok ? state.fieldErrors?.[name] : undefined;
}
