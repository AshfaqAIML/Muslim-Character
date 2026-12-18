import type { Metadata } from "next";

export const metadata: Metadata = { title: "Users & roles" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Phase 10 placeholder — this area of the CMS is scheduled for a later
 * roadmap phase and is shown honestly as such.
 */
export default function AdminUsersStubPage() {
  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Users & roles</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">User accounts, credential sign-in, role grants and guardian linking arrive in Phase 10. The interim access-key model (decision 0005) is active until then.</p>
      </header>
    </div>
  );
}
