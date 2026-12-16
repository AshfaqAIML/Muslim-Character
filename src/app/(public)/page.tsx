import { siteConfig } from "@/config/site";

/**
 * Phase 1 placeholder homepage.
 *
 * This page exists only to confirm the foundation is running. The real
 * public website and homepage are designed and built in Phase 5.
 */

const foundationItems = [
  {
    label: "Framework",
    value: "Next.js 16 (App Router) + React 19 + TypeScript",
  },
  { label: "Styling", value: "Tailwind CSS v4 (design system arrives in Phase 4)" },
  {
    label: "Database",
    value: "Prisma 6 — 40-model schema, migrated and seeded (blueprint structure only)",
  },
  { label: "Package manager", value: "npm" },
  {
    label: "Documentation",
    value: "Project overview, architecture, roadmap, design and content guides",
  },
];

const roadmap = [
  { phase: 1, title: "Repository inspection and technical planning", done: true },
  { phase: 2, title: "Information architecture and sitemap", done: true },
  { phase: 3, title: "Database design and application architecture", done: true },
  { phase: 4, title: "Brand identity and design system", done: true },
  { phase: 5, title: "Public website and homepage", done: false },
  { phase: 6, title: "Schools, pathways and course catalogue", done: false },
  { phase: 7, title: "Digital library and reading experience", done: false },
  { phase: 8, title: "Content management system", done: false },
  { phase: 9, title: "Scholarly review workflow", done: false },
  { phase: 10, title: "Authentication and learning dashboards", done: false },
  { phase: 11, title: "Progress and assessments", done: false },
  { phase: 12, title: "Multilingual and accessibility", done: false },
  { phase: 13, title: "Search and platform services", done: false },
  { phase: 14, title: "UI/UX refinement and responsive audit", done: false },
  { phase: 15, title: "Security, testing and deployment", done: false },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white font-sans text-neutral-900">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-16 sm:py-24">
        <header className="flex flex-col gap-4 border-b border-neutral-200 pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
            Database architecture complete
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-neutral-600">
            {siteConfig.tagline}
          </p>
        </header>

        <section className="grid gap-12 border-b border-neutral-200 py-12 lg:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-neutral-500">
              Technical foundation
            </h2>
            <dl className="mt-6 flex flex-col gap-5">
              {foundationItems.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <dt className="text-sm font-medium text-neutral-500">{item.label}</dt>
                  <dd className="text-base text-neutral-900">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-neutral-500">
              Implementation phases
            </h2>
            <ol className="mt-6 flex flex-col">
              {roadmap.map((item) => (
                <li
                  key={item.phase}
                  className="flex items-center gap-4 border-b border-neutral-100 py-3 last:border-none"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      item.done
                        ? "bg-emerald-800 text-white"
                        : "border border-neutral-300 text-neutral-400"
                    }`}
                    aria-hidden="true"
                  >
                    {item.phase}
                  </span>
                  <span
                    className={
                      item.done
                        ? "text-base font-medium text-neutral-900"
                        : "text-base text-neutral-500"
                    }
                  >
                    {item.title}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-12">
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-neutral-500">
            Initial demonstration course
          </h2>
          <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-800">
              {siteConfig.demonstrationCourse.code} — {siteConfig.demonstrationCourse.name}
            </p>
            <p className="mt-3 text-2xl font-medium" lang="ur" dir="rtl">
              {siteConfig.demonstrationCourse.book.titleUr}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              Book {siteConfig.demonstrationCourse.book.code} · Pathway:{" "}
              {siteConfig.demonstrationCourse.pathway} (
              {siteConfig.demonstrationCourse.targetAge} years) · Primary language:{" "}
              {siteConfig.demonstrationCourse.primaryLanguage}, supporting:{" "}
              {siteConfig.demonstrationCourse.supportingLanguage}
            </p>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-neutral-500">
            All educational content will be managed through the content management system.
            Unfinished courses and books appear as editable planned entries — never invented.
            This page will be replaced by the real homepage in Phase 5.
          </p>
        </section>
      </main>

      <footer className="border-t border-neutral-200 py-8">
        <p className="mx-auto max-w-5xl px-6 text-sm text-neutral-500">
          {siteConfig.name} — Phase 4 of 15 · Foundation, architecture, data layer and
          design system — see <a href="/design-system" className="font-medium text-emerald-800 underline underline-offset-4">the living style guide</a>
        </p>
      </footer>
    </div>
  );
}
