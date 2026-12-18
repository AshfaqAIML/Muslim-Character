import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { PageHeader } from "@/components/site/page-header";
import { Button } from "@/components/ui/button";
import { faqContent } from "@/config/faq";

export const metadata: Metadata = {
  title: faqContent.title,
  description:
    "Frequently asked questions about The Muslim Generation: the platform, its pathways, languages, content verification and family safety.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow={faqContent.eyebrow}
        title={faqContent.title}
        lede={faqContent.lede}
      />

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-14 sm:px-6 md:py-16">
        {/* Native details/summary: accessible, keyboard-friendly, no JavaScript */}
        <div className="flex flex-col">
          {faqContent.items.map((item, index) => (
            <details
              key={item.question}
              className="group border-b border-border last:border-none"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-start transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                <span className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-1 font-mono text-xs font-medium tabular-nums text-muted-foreground"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-lg font-medium leading-snug text-foreground">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-3xl pb-6 ps-9 text-base leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        {/* Still have a question? */}
        <div className="mt-14 flex flex-col items-start gap-5 rounded-lg border border-border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-serif text-xl font-semibold text-foreground">
              {faqContent.moreHelp.question}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {faqContent.moreHelp.answer}
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0">
            <Link href={faqContent.moreHelp.href}>{faqContent.moreHelp.linkLabel}</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
