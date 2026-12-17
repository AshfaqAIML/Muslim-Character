import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

/**
 * Phase 2 route stub: the student dashboard is designed in
 * progress-status/00-project-foundation/platform/INFORMATION_ARCHITECTURE.md §4.12 and implemented in Phase 10.
 */
export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 bg-white px-6 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
        Phase 10
      </p>
      <h1 className="text-3xl font-semibold tracking-tight">Student Dashboard</h1>
      <p className="max-w-md text-base leading-relaxed text-neutral-600">
        The authenticated student area — My Learning, courses, books, bookmarks,
        assessments and settings — is implemented in Phase 10 of the roadmap.
        See progress-status/00-project-foundation/platform/INFORMATION_ARCHITECTURE.md for the complete design.
      </p>
    </main>
  );
}
