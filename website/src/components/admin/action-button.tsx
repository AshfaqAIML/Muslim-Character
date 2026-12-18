"use client";

/**
 * Row-level action button: a form submitting to a state-style server
 * action, with optional confirmation and inline error display. Used for
 * status changes, deletions and ordering moves in the CMS tables.
 */
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import type { ActionResult } from "@/lib/cms/service-utils";

export function ActionButton({
  action,
  fields,
  children,
  confirm,
  variant = "outline",
  size = "sm",
  title,
}: {
  action: (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>;
  fields: Record<string, string>;
  children: React.ReactNode;
  confirm?: string;
  variant?: "primary" | "secondary" | "destructive" | "outline" | "ghost";
  size?: "sm" | "default" | "icon";
  title?: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);

  return (
    <form
      action={formAction}
      className="inline-flex flex-col items-start gap-1"
      onSubmit={(event) => {
        if (confirm && !window.confirm(confirm)) event.preventDefault();
      }}
    >
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <Button type="submit" variant={variant} size={size} disabled={pending} title={title}>
        {pending ? "…" : children}
      </Button>
      {state && !state.ok ? (
        <span className="max-w-56 text-left text-[11px] font-medium text-destructive">
          {state.error}
        </span>
      ) : null}
    </form>
  );
}
