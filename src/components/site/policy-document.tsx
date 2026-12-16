import { PageHeader } from "@/components/site/page-header";
import type { Policy } from "@/config/policies";

/**
 * Shared renderer for the Privacy Policy and Terms of Use: editorial
 * document layout with numbered sections, paragraphs and bullet lists.
 */
export function PolicyDocument({ policy }: { policy: Policy }) {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title={policy.title}
        lede={policy.updatedLabel}
      />

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-14 sm:px-6 md:py-16">
        {policy.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="max-w-3xl text-base leading-relaxed text-foreground/90">
            {paragraph}
          </p>
        ))}

        <ol className="mt-12 flex flex-col gap-10">
          {policy.sections.map((section, index) => (
            <li key={section.heading} id={`section-${index + 1}`} className="flex flex-col gap-4">
              <h2 className="flex items-baseline gap-3 font-serif text-2xl font-semibold tracking-tight text-foreground">
                <span className="font-mono text-sm font-medium tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="max-w-3xl text-base leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="flex max-w-3xl flex-col gap-2.5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet.slice(0, 24)}
                      className="flex items-start gap-3 text-base leading-relaxed text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-500"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
