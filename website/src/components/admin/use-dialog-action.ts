"use client";

/**
 * Dialog-bound action state: wraps useActionState so a successful submit
 * closes the dialog without effects — the close happens inside the
 * action dispatch (event context), the pattern the React lint rules
 * recommend.
 */
import { useActionState, useState } from "react";
import type { ActionResult } from "@/lib/cms/service-utils";

export function useDialogAction(
  action: (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>,
) {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useActionState<ActionResult | null, FormData>(
    async (prev, formData) => {
      const result = await action(prev, formData);
      if (result.ok) setOpen(false);
      return result;
    },
    null,
  );
  return { state, formAction, open, setOpen };
}
