import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administration",
};

/**
 * Phase 2 route stub: the administration area is designed in
 * INFORMATION_ARCHITECTURE.md §4.13 and implemented from Phase 8 onward.
 */
export default function AdminPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 bg-white px-6 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
        Phase 8
      </p>
      <h1 className="text-3xl font-semibold tracking-tight">Administration</h1>
      <p className="max-w-md text-base leading-relaxed text-neutral-600">
        The administration area — schools, courses, books, the content editor,
        religious source verification, media, users and the publishing workflow —
        is implemented from Phase 8 of the roadmap. See INFORMATION_ARCHITECTURE.md
        for the complete design.
      </p>
    </main>
  );
}
