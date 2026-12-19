import type { Metadata } from "next";

export const metadata: Metadata = { title: "Source verification" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Phase 9 placeholder — this area of the CMS is scheduled for a later
 * roadmap phase and is shown honestly as such.
 */
export default function AdminVerificationStubPage() {
  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Source verification</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">Religious source verification — the Quran and Hadith reference register, citation checking and the verification queue — arrives with the scholarly review workflow in Phase 9.</p>
      </header>
    </div>
  );
}
