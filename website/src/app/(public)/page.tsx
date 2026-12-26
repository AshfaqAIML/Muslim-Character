import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  MoonStar,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { BookCard } from "@/components/domain/book-card";
import { CourseCard } from "@/components/domain/course-card";
import { PathwayCard } from "@/components/domain/pathway-card";
import {
  PatternCorner,
  PatternLattice,
  StarMark,
} from "@/components/domain/pattern";
import { SchoolCard } from "@/components/domain/school-card";
import { SectionHeading } from "@/components/site/section-heading";
import { BookCover } from "@/components/domain/book-cover";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import {
  experienceSectionContent,
  featuredSectionContent,
  finalCtaContent,
  heroContent,
  missionContent,
  pathwaysSectionContent,
  philosophySectionContent,
  schoolsSectionContent,
} from "@/config/home";
import { listCourses, listPathways, listSchools } from "@/lib/catalogue";
import { listBooks, titleLangFor } from "@/lib/library";

/**
 * Live catalogue data (schools, pathways, courses, books): render at
 * request time via a blocking route — never baked at build time.
 */
export const instant = false;

export const metadata: Metadata = {
  title: { absolute: siteConfig.name },
  description: siteConfig.description,
};

const experienceIcons: Record<string, LucideIcon> = {
  read: BookOpen,
  learn: GraduationCap,
  practise: Sparkles,
  assess: ClipboardCheck,
  reflect: MoonStar,
};

/** Human age label from a pathway's age range. */
function ageLabel(min: number | null, max: number | null): string {
  if (min !== null && max !== null) return `Ages ${min}–${max}`;
  return "Adults & families";
}

/** Courses visible in a public pathway listing (planned entries included honestly). */
const CATALOGUE_STATUSES = new Set(["PLANNED", "PUBLISHED"]);

export default async function HomePage() {
  const [schools, pathways, courses, books] = await Promise.all([
    listSchools(),
    listPathways(),
    listCourses(),
    listBooks(),
  ]);

  const featuredCourses = courses.slice(0, 3);
  // Feature readable titles first — planned catalogue entries must never
  // displace the books a visitor can actually open today.
  const readableBooks = books.filter(
    (b) => b.status === "PUBLISHED" || b.status === "IN_PROGRESS",
  );
  const featuredBooks = (readableBooks.length > 0 ? readableBooks : books).slice(0, 2);

  return (
    <>
      {/* 1 — Hero */}
      <section aria-labelledby="hero-heading" className="hero-atmosphere">
        <div className="mx-auto grid w-full max-w-(--container-wide) items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div className="flex max-w-2xl animate-rise flex-col items-start gap-6">
            <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary text-balance">
              <StarMark className="size-4 shrink-0 text-gold-500" />
              {heroContent.eyebrow}
            </p>
            <h1
              id="hero-heading"
              className="text-display font-serif text-foreground"
            >
              {heroContent.headline}
            </h1>
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu text-[1.65rem] leading-[2.1] text-primary md:text-3xl md:leading-[2] dark:text-brand-200"
            >
              {heroContent.headlineUrdu}
            </p>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              {heroContent.description}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href={heroContent.primaryCta.href}>
                  {heroContent.primaryCta.label}
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={heroContent.secondaryCta.href}>
                  {heroContent.secondaryCta.label}
                </Link>
              </Button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {heroContent.statusNote}
            </p>
          </div>

          {/* Premium visual: the programme's first book on an emerald panel */}
          <div className="relative mx-auto w-full max-w-md animate-fade-in lg:max-w-none">
            <div className="relative overflow-hidden rounded-xl bg-brand-900 p-8 shadow-lg md:p-12">
              <div className="absolute inset-0 text-brand-300/10" aria-hidden="true">
                <PatternLattice />
              </div>
              <PatternCorner className="absolute start-5 top-5 size-8 text-gold-400/60" />
              <PatternCorner className="absolute end-5 top-5 size-8 text-gold-400/60" flipX />
              <PatternCorner className="absolute start-5 bottom-5 size-8 text-gold-400/60" flipY />
              <PatternCorner className="absolute end-5 bottom-5 size-8 text-gold-400/60" flipX flipY />

              <div className="relative flex flex-col items-center gap-8">
                <BookCover
                  title={siteConfig.demonstrationCourse.book.titleUr}
                  code={siteConfig.demonstrationCourse.book.code}
                  size="lg"
                  className="shadow-xl"
                />
                <div className="flex flex-col items-center gap-3 text-center">
                  <Link
                    href="/library/ye-01"
                    className="rounded-sm border border-gold-400/40 px-2.5 py-1 text-xs font-medium text-gold-200 transition-colors hover:border-gold-300/70 hover:text-gold-100"
                  >
                    Editorial drafts — read now
                  </Link>
                  <p className="max-w-xs text-sm leading-relaxed text-brand-200">
                    {heroContent.panelCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Educational mission */}
      <section aria-labelledby="mission-heading" className="border-y border-border reveal">
        <div className="mx-auto w-full max-w-(--container-wide) px-4 py-16 sm:px-6 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHeading
              eyebrow={missionContent.eyebrow}
              title={missionContent.title}
            />
            <div className="flex flex-col gap-5">
              {missionContent.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-foreground/90">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <dl className="mt-14 grid gap-8 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {missionContent.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-2">
                <dt className="font-serif text-5xl font-semibold leading-none text-primary dark:text-brand-300">
                  {fact.value}
                </dt>
                <dd className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-foreground">{fact.label}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {fact.detail}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3 — Learning pathways */}
      <section aria-labelledby="pathways-heading" className="bg-muted/50 reveal">
        <div className="mx-auto w-full max-w-(--container-wide) px-4 py-16 sm:px-6 md:py-24">
          <div className="flex flex-col gap-4">
            <SectionHeading
              eyebrow={pathwaysSectionContent.eyebrow}
              title={pathwaysSectionContent.title}
              description={pathwaysSectionContent.description}
            />
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pathways.map((pathway, index) => (
              <li key={pathway.id} className="h-full">
                <PathwayCard
                  code={pathway.code}
                  title={pathway.title}
                  ageLabel={ageLabel(pathway.ageMin, pathway.ageMax)}
                  description={pathway.description}
                  courseCount={
                    pathway.courses.filter((cp) => CATALOGUE_STATUSES.has(cp.course.status)).length
                  }
                  href={`/pathways/${pathway.slug}`}
                  tone={Math.min(index + 1, 5) as 1 | 2 | 3 | 4 | 5}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 — Our schools */}
      <section aria-labelledby="schools-heading" className="reveal">
        <div className="mx-auto w-full max-w-(--container-wide) px-4 py-16 sm:px-6 md:py-24">
          <SectionHeading
            eyebrow={schoolsSectionContent.eyebrow}
            title={schoolsSectionContent.title}
            description={schoolsSectionContent.description}
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {schools.map((school) => (
              <li key={school.id} className="h-full">
                <SchoolCard
                  code={school.code}
                  title={school.title}
                  focus={school.focus}
                  publishedCourses={
                    school.courses.filter((course) => course.status === "PUBLISHED").length
                  }
                  plannedCourses={
                    school.courses.filter((course) => course.status === "PLANNED").length
                  }
                  href={`/schools/${school.slug}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 — Featured learning */}
      <section aria-labelledby="featured-heading" className="bg-muted/50 reveal">
        <div className="mx-auto w-full max-w-(--container-wide) px-4 py-16 sm:px-6 md:py-24">
          <SectionHeading
            eyebrow={featuredSectionContent.eyebrow}
            title={featuredSectionContent.title}
            description={featuredSectionContent.description}
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                code={course.code}
                title={course.title}
                description={course.summary ?? undefined}
                schoolName={course.school.title}
                status={course.status as "PLANNED" | "PUBLISHED"}
                bookCount={course.books.length}
                href={`/courses/${course.slug}`}
                className="bg-card"
              />
            ))}
            {featuredBooks.map((book) => (
              <BookCard
                key={book.id}
                code={book.code}
                title={book.title}
                titleLang={titleLangFor(book.title)}
                summary={book.summary ?? undefined}
                status={book.status as "PLANNED" | "IN_PROGRESS" | "PUBLISHED"}
                courseName={book.course ? `${book.course.code} · ${book.course.title}` : null}
                pathwayName={book.pathway?.title ?? null}
                chapterCount={book.chapters.length}
                href={`/library/${book.slug}`}
                className="bg-card"
              />
            ))}
          </div>
          <p className="mt-8 flex max-w-2xl items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold-600 dark:text-gold-400" aria-hidden="true" />
            {featuredSectionContent.honestyNote}
          </p>
        </div>
      </section>

      {/* 6 — Learning experience */}
      <section aria-labelledby="experience-heading" className="reveal">
        <div className="mx-auto w-full max-w-(--container-wide) px-4 py-16 sm:px-6 md:py-24">
          <SectionHeading
            eyebrow={experienceSectionContent.eyebrow}
            title={experienceSectionContent.title}
            description={experienceSectionContent.description}
          />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {experienceSectionContent.steps.map((step, index) => {
              const Icon = experienceIcons[step.key] ?? BookOpen;
              return (
                <li key={step.key} className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary dark:bg-brand-900/70 dark:text-brand-300">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 7 — Educational philosophy */}
      <section aria-labelledby="philosophy-heading" className="bg-muted/50 reveal">
        <div className="mx-auto w-full max-w-(--container-wide) px-4 py-16 sm:px-6 md:py-24">
          <SectionHeading
            eyebrow={philosophySectionContent.eyebrow}
            title={philosophySectionContent.title}
            description={philosophySectionContent.description}
          />
          <ul className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {philosophySectionContent.values.map((value) => (
              <li key={value.title} className="flex flex-col gap-3">
                <StarMark className="size-5 text-gold-500" />
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8 — Final call to action */}
      <section aria-labelledby="cta-heading" className="reveal">
        <div className="mx-auto w-full max-w-(--container-wide) px-4 py-16 sm:px-6 md:py-24">
          <div className="relative overflow-hidden rounded-xl bg-brand-900 px-6 py-14 text-center shadow-lg md:px-12 md:py-20">
            <div className="absolute inset-0 text-brand-300/10" aria-hidden="true">
              <PatternLattice />
            </div>
            <PatternCorner className="absolute start-5 top-5 size-8 text-gold-400/60" />
            <PatternCorner className="absolute end-5 top-5 size-8 text-gold-400/60" flipX />
            <PatternCorner className="absolute start-5 bottom-5 size-8 text-gold-400/60" flipY />
            <PatternCorner className="absolute end-5 bottom-5 size-8 text-gold-400/60" flipX flipY />

            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
              <StarMark className="size-7 text-gold-400" />
              <h2
                id="cta-heading"
                className="font-serif text-3xl font-semibold leading-tight tracking-tight text-brand-50 md:text-4xl"
              >
                {finalCtaContent.title}
              </h2>
              <p className="text-base leading-relaxed text-brand-200">
                {finalCtaContent.description}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" variant="gold">
                  <Link href={finalCtaContent.primaryCta.href}>
                    {finalCtaContent.primaryCta.label}
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-brand-200/40 text-brand-100 hover:bg-white/10 hover:text-white"
                >
                  <Link href={finalCtaContent.secondaryCta.href}>
                    {finalCtaContent.secondaryCta.label}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
