import type { Metadata } from "next";

import { StarMark } from "@/components/domain/pattern";
import { PageHeader } from "@/components/site/page-header";
import { philosophyContent } from "@/config/about";

export const metadata: Metadata = {
  title: philosophyContent.title,
  description:
    "The educational philosophy of The Muslim Generation: knowledge with character, verified sources, Urdu-first learning and age-appropriate design.",
};

export default function PhilosophyPage() {
  return (
    <>
      <PageHeader
        eyebrow={philosophyContent.eyebrow}
        title={philosophyContent.title}
        lede={philosophyContent.lede}
      />

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-14 sm:px-6 md:py-16">
        <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2">
          {philosophyContent.principles.map((principle, index) => (
            <li key={principle.title} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <StarMark className="size-4 text-gold-500" />
              </div>
              <h2 className="font-serif text-xl font-semibold tracking-tight text-foreground">
                {principle.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {principle.description}
              </p>
            </li>
          ))}
        </ul>

        <aside
          aria-label="Educational orientation"
          className="mt-16 rounded-lg border-s-2 border-gold-500 bg-accent/60 p-5 md:p-6"
        >
          <p className="text-sm leading-relaxed text-accent-foreground">
            {philosophyContent.orientationNote}
          </p>
        </aside>
      </div>
    </>
  );
}
