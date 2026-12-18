"use client";

/**
 * Access-key sign-in form. Shows an honest "not configured" state when
 * the deployment has no ADMIN_ACCESS_KEY / SESSION_SECRET.
 */
import { useActionState } from "react";
import { loginAction } from "./actions";
import { Field, StateMessage, SubmitButton } from "@/components/admin/form-controls";
import { Input } from "@/components/ui/input";
import type { ActionResult } from "@/lib/cms/service-utils";

export function LoginForm({ configured }: { configured: boolean }) {
  const [state, action] = useActionState<ActionResult | null, FormData>(loginAction, null);

  if (!configured) {
    return (
      <div className="rounded-lg border border-amber-300/60 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
        <p className="font-semibold">Administration is locked.</p>
        <p className="mt-1">
          This deployment has no <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">ADMIN_ACCESS_KEY</code> and{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">SESSION_SECRET</code> configured, so
          no one can sign in. Set both environment variables and redeploy.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4">
      <Field
        label="Administration access key"
        htmlFor="key"
        help="Held by the platform owner. Accounts with passwords arrive in Phase 10."
      >
        <Input
          id="key"
          name="key"
          type="password"
          autoComplete="current-password"
          required
          placeholder="Access key"
        />
      </Field>
      <StateMessage state={state} />
      <SubmitButton pendingLabel="Checking…">Sign in</SubmitButton>
    </form>
  );
}
