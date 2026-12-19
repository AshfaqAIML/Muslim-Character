import type { Metadata } from "next";

export const metadata: Metadata = { title: "Publishing workflow" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Phase 9 placeholder — this area of the CMS is scheduled for a later
 * roadmap phase and is shown honestly as such.
 */
export default function AdminWorkflowStubPage() {
  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Publishing workflow</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">The draft → review → approve → publish board with the audit trail arrives in Phase 9. Status transitions and version snapshots already work on each entity page.</p>
      </header>
    </div>
  );
}
