import type { Metadata } from "next";

export const metadata: Metadata = { title: "Assessments" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Phase 11 placeholder — this area of the CMS is scheduled for a later
 * roadmap phase and is shown honestly as such.
 */
export default function AdminAssessmentsStubPage() {
  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Assessments</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">The quiz and assignment builder arrives in Phase 11, together with the learner-facing assessment runtime.</p>
      </header>
    </div>
  );
}
