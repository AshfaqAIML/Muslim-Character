import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenCheck, Mail, MessagesSquare } from "lucide-react";

import { PageHeader } from "@/components/site/page-header";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { faqContent } from "@/config/faq";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "How to reach The Muslim Generation: general enquiries, platform feedback and religious content corrections.",
};

const topicIcons = [Mail, MessagesSquare, BookOpenCheck] as const;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Write to us"
        lede="Questions, feedback and corrections are all welcome — especially corrections: they keep the platform trustworthy."
      />

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-14 sm:px-6 md:py-16">
        {/* Email channel */}
        <section aria-labelledby="email-heading">
          <SectionHeading title="Email" />
          <div className="mt-6 flex flex-col gap-3">
            <Button asChild size="lg" className="w-fit">
              <a href={`mailto:${siteConfig.contact.email}`}>
                <Mail className="size-4" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
            </Button>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {siteConfig.contact.responseNote}
            </p>
          </div>
        </section>

        {/* Topics */}
        <section aria-labelledby="topics-heading" className="mt-16">
          <SectionHeading title="What to write about" />
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {siteConfig.contact.topics.map((topic, index) => {
              const Icon = topicIcons[index] ?? Mail;
              return (
                <li
                  key={topic.title}
                  className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary dark:bg-brand-900/70 dark:text-brand-300">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {topic.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {topic.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Religious corrections note */}
        <aside
          aria-label="How corrections are handled"
          className="mt-16 rounded-lg border-s-2 border-gold-500 bg-accent/60 p-5 md:p-6"
        >
          <p className="text-sm leading-relaxed text-accent-foreground">
            Every report about a Quran or Hadith quotation is checked against its source by the
            scholarly review team before any change is published. Nothing on this platform is
            corrected quietly.
          </p>
        </aside>

        {/* FAQ pointer */}
        <section aria-labelledby="faq-heading" className="mt-16">
          <SectionHeading title={faqContent.moreHelp.question} />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/90">
            {faqContent.moreHelp.answer}
          </p>
          <div className="mt-6">
            <Button asChild variant="outline">
              <Link href={faqContent.moreHelp.href}>{faqContent.moreHelp.linkLabel}</Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
