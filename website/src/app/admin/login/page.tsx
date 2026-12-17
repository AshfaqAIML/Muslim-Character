import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdminAccessConfigured, getAdminSession } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

/** The page reads the session cookie (already signed in → redirect). */
export const instant = false;

/**
 * Administration sign-in — the only admin route rendered without the
 * authenticated shell (it lives outside the (dash) route group).
 */
export default async function AdminLoginPage() {
  const configured = isAdminAccessConfigured();
  if (configured) {
    // Already signed in? Straight to the overview.
    const session = await getAdminSession();
    if (session) redirect("/admin");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            The Muslim Generation
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
            Administration
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Sign in to manage the catalogue, library and content.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <LoginForm configured={configured} />
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Every sign-in attempt is recorded in the audit trail.
        </p>
      </div>
    </main>
  );
}
