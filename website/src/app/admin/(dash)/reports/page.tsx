import type { Metadata } from "next";

export const metadata: Metadata = { title: "Reports" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Phase 13 placeholder — this area of the CMS is scheduled for a later
 * roadmap phase and is shown honestly as such.
 */
export default function AdminReportsStubPage() {
  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Reports</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">Usage, progress and content reports arrive in Phase 13.</p>
      </header>
    </div>
  );
}
