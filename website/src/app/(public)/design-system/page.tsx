import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Flame, GraduationCap } from "lucide-react";

import { PatternCorner, PatternDivider, PatternLattice, StarMark } from "@/components/domain/pattern";
import { BookCover } from "@/components/domain/book-cover";
import { CourseCard } from "@/components/domain/course-card";
import { LessonList } from "@/components/domain/lesson-list";
import { ReaderControls } from "@/components/domain/reader-controls";
import { SearchInput } from "@/components/domain/search-input";
import { StatCard } from "@/components/domain/stat-card";
import { SiteHeader } from "@/components/site/site-header";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { siteConfig } from "@/config/site";
import { brandScale, goldScale, semanticDark, semanticLight } from "@/config/design-tokens";

import {
  AlertsDemo,
  BadgesDemo,
  ButtonLoadingDemo,
  ButtonsDemo,
  DialogDemo,
  DropdownDemo,
  FormControlsDemo,
  ProgressDemo,
  SkeletonDemo,
  TabsDemo,
  TooltipDemo,
} from "./demos";

export const metadata: Metadata = {
  title: "Design System",
  description:
    "Living style guide for The Muslim Generation — brand tokens, typography and the component library.",
};

/* ------------------------------------------------------------------ */
/* Section scaffolding                                                 */
/* ------------------------------------------------------------------ */

function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border py-14 first:border-none sm:py-16">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight">{title}</h2>
        {description ? (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

/* Token data lives in src/config/design-tokens.ts (shared with
   scripts/verify-phase4.ts so CSS, code and docs cannot drift). */

function SwatchRow({ name, hex, scale }: { name: string; hex: string; scale?: string }) {
  const isLight = ["50", "100", "200", "300"].includes(scale ?? "");
  return (
    <figure className="overflow-hidden rounded-md border border-border">
      <div
        className="h-12 w-full"
        style={{ backgroundColor: hex }}
        aria-hidden="true"
      />
      <figcaption className="flex flex-col gap-0.5 bg-card p-2.5">
        <span className="font-mono text-xs font-medium text-foreground">
          {name}
          {scale ? `-${scale}` : ""}
        </span>
        <span className="font-mono text-[11px] uppercase text-muted-foreground">{hex}</span>
      </figcaption>
      <span className="sr-only">
        {name} {scale} {hex} {isLight ? "light tint" : ""}
      </span>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Specimen texts — neutral educational prose only. Religious texts    */
/* enter the platform exclusively through the reviewed CMS pipeline.   */
/* ------------------------------------------------------------------ */

const urduSpecimen =
  "علم کا سفر کتابوں سے شروع ہوتا ہے۔ اچھی تعلیم صرف معلومات جمع کرنے کا نام نہیں، بلکہ سوچنے اور سمجھنے کی مشق ہے۔ ہماری کوشش ہے کہ بچوں اور بڑوں کے لیے ایسا ماحول بنایا جائے جہاں ہر کوئی اپنی رفتار سے پڑھ سکے اور سیکھ سکے۔ نستعلیق رسم الخط میں لکھی گئی اردو مطالعے کے لیے کافی کشادہ اور صاف ہونی چاہیے۔";

const arabicSpecimen =
  "تُعَدُّ القِرَاءَةُ مِنْ أَهَمِّ المَهَارَاتِ الَّتِي يَكْتَسِبُهَا الإِنْسَانُ فِي حَيَاتِهِ، فَهِيَ بَابُ العِلْمِ وَسَبِيلُ الفَهْمِ. الكِتَابُ صَدِيقٌ لا يَمَلُّ مِنْ صَاحِبِهِ.";

const lessonRows = [
  { title: "Reading together", titleUr: "مل کر پڑھائی", minutes: 12, status: "published" as const, progressPercent: 100 },
  { title: "Vocabulary practice", titleUr: "الفاظ کی مشق", minutes: 10, status: "published" as const, progressPercent: 40 },
  { title: "Activity and reflection", minutes: 15, status: "published" as const },
  { title: "Review and recap", minutes: 8, status: "planned" as const },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function DesignSystemPage() {
  const demo = siteConfig.demonstrationCourse;

  return (
    <div className="flex flex-1 flex-col bg-background">
      <SiteHeader
        navItems={[
          { label: "Home", href: "/" },
          { label: "Design System", href: "/design-system" },
        ]}
      />

      <main className="mx-auto w-full max-w-(--container-content) flex-1 px-4 pb-24 sm:px-6">
        {/* ------------------------------------------------ Introduction */}
        <header className="border-b border-border py-14 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Living style guide
          </p>
          <h1 className="mt-3 font-serif text-(length:--text-display-sm) font-semibold tracking-tight">
            Design System
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            The visual language of The Muslim Generation: deep emerald and warm ivory,
            muted brass, and a typography system that puts readable Urdu first. Every
            component on the public website, the reader and the CMS is built from the
            primitives documented here.
          </p>
          <PatternDivider className="mt-8" />
        </header>

        {/* -------------------------------------------------------- Colour */}
        <Section
          id="colour"
          eyebrow="Brand"
          title="Colour"
          description="A deep emerald primary with warm ivory surfaces and a restrained brass accent. Gold is decorative — headings on emerald, hairlines and highlights — and is never used for body text. Semantic tokens switch automatically between light and dark modes."
        >
          <div className="flex flex-col gap-10">
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Brand — emerald
              </h3>
              <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-11">
                {brandScale.map((s) => (
                  <SwatchRow key={s.step} name="brand" scale={s.step} hex={s.hex} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Accent — muted gold
              </h3>
              <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
                {goldScale.map((s) => (
                  <SwatchRow key={s.step} name="gold" scale={s.step} hex={s.hex} />
                ))}
              </div>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Semantic — light
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {semanticLight.map((s) => (
                    <SwatchRow key={s.token} name={s.token} hex={s.hex} />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Semantic — dark
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {semanticDark.map((s) => (
                    <SwatchRow key={s.token} name={s.token} hex={s.hex} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* --------------------------------------------------- Typography */}
        <Section
          id="typography"
          eyebrow="Editorial craft"
          title="Typography"
          description="Source Serif 4 for Latin display, Geist for Latin UI, Noto Nastaliq Urdu for long-form Urdu and Amiri for Arabic original texts. Urdu body text always receives generous line-height (2× and above) so Nastaliq descenders never collide."
        >
          <div className="flex flex-col gap-12">
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Latin display — Source Serif 4
              </h3>
              <div className="rounded-lg border border-border bg-card p-8">
                <p className="font-serif text-(length:--text-display) font-semibold tracking-tight">
                  Knowledge, character and quiet excellence
                </p>
                <p className="mt-6 font-serif text-(length:--text-display-sm) font-semibold tracking-tight text-muted-foreground">
                  Section heading — display-sm
                </p>
                <p className="mt-6 font-serif text-3xl font-semibold tracking-tight">
                  Card heading — text-3xl serif
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Latin UI — Geist
              </h3>
              <div className="rounded-lg border border-border bg-card p-8 text-base">
                <p className="max-w-prose leading-relaxed">
                  Body copy sets in Geist at 16px with relaxed leading. The sans face
                  carries navigation, metadata, forms and dashboards — everything that
                  must stay quiet and legible around the serif voice.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  Small text — text-sm, muted foreground.
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Caption — text-xs, uppercase tracking
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                اردو — Noto Nastaliq Urdu
              </h3>
              <div
                className="rounded-lg border border-border bg-card p-8"
                dir="rtl"
                lang="ur"
              >
                <p className="text-end font-urdu text-4xl font-medium leading-[2]">
                  سیکھنے کا سفر
                </p>
                <Separator className="my-6" />
                <p className="text-end font-urdu text-xl leading-[2.15]">
                  {urduSpecimen}
                </p>
                <p className="mt-6 text-end font-urdu text-base leading-[2.1] text-muted-foreground">
                  چھوٹے سائز میں بھی اردو متن صاف اور پڑھنے کے قابل رہتا ہے۔
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                العربية — Amiri
              </h3>
              <div
                className="rounded-lg border border-border bg-card p-8"
                dir="rtl"
                lang="ar"
              >
                <p className="text-end font-arabic text-3xl leading-[1.9]">
                  {arabicSpecimen}
                </p>
                <p className="mt-6 text-end font-arabic text-xl leading-[1.9] text-muted-foreground">
                  وَيَسْأَلُونَكَ عَنِ المَهَارَاتِ وَالخِبْرَاتِ.
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Mixed direction and numerals
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-border bg-card p-6" dir="rtl" lang="ur">
                  <p className="text-end font-urdu text-lg leading-[2.1]">
                    جب اردو متن میں <span dir="ltr">English</span> الفاظ آئیں تو انہیں
                    الگ سمت میں رکھنا ضروری ہے، مثلاً{" "}
                    <span dir="ltr">typography</span> اور <span dir="ltr">design</span>{" "}
                    جیسے الفاظ۔
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-card p-6">
                  <p className="text-sm text-muted-foreground">Western numerals</p>
                  <p className="mt-1 font-serif text-2xl tabular-nums">0123456789</p>
                  <p className="mt-4 text-sm text-muted-foreground">Arabic-Indic numerals</p>
                  <p className="mt-1 font-arabic text-2xl" dir="rtl" lang="ar">
                    ٠١٢٣٤٥٦٧٨٩
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                    Numeral system per locale is fixed in Phase 12; both systems are
                    never mixed inside one component.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ------------------------------------------------------ Buttons */}
        <Section
          id="buttons"
          eyebrow="Components"
          title="Buttons and badges"
          description="Quiet, purposeful actions. Primary emerald carries the single most important action per view; gold is reserved for celebratory moments such as certificates."
        >
          <div className="flex flex-col gap-10">
            <ButtonsDemo />
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Badges — publishing status vocabulary
              </h3>
              <BadgesDemo />
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Loading state
              </h3>
              <ButtonLoadingDemo />
            </div>
          </div>
        </Section>

        {/* -------------------------------------------------------- Forms */}
        <Section
          id="forms"
          eyebrow="Components"
          title="Forms"
          description="Native semantics with Radix behaviour where it helps keyboard and screen-reader users. Errors are announced, never colour-only."
        >
          <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
            <FormControlsDemo />
          </div>
        </Section>

        {/* ---------------------------------------------------- Feedback */}
        <Section
          id="feedback"
          eyebrow="Components"
          title="Feedback and status"
          description="Alerts, progress and loading states. Planned content is always communicated honestly — the platform never fakes availability."
        >
          <div className="flex flex-col gap-10">
            <AlertsDemo />
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-lg border border-border bg-card p-6">
                <ProgressDemo />
              </div>
              <div className="flex flex-col gap-4">
                <SkeletonDemo />
                <p className="text-xs text-muted-foreground">
                  Skeleton placeholders keep layout stable while catalogue data loads.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <TooltipDemo />
              <p className="text-sm text-muted-foreground">
                Tooltips supplement — never replace — visible labels.
              </p>
            </div>
          </div>
        </Section>

        {/* ---------------------------------------------------- Overlays */}
        <Section
          id="overlays"
          eyebrow="Components"
          title="Tabs, dialogs and menus"
          description="Focus-managed overlays built on Radix primitives. Escape closes, focus returns to the trigger, and nothing traps the keyboard."
        >
          <div className="flex flex-col gap-10">
            <TabsDemo />
            <div className="flex flex-wrap items-center gap-4">
              <DialogDemo />
              <DropdownDemo />
            </div>
          </div>
        </Section>

        {/* -------------------------------------------------- Navigation */}
        <Section
          id="navigation"
          eyebrow="Components"
          title="Navigation and tables"
          description="Breadcrumbs mirror in RTL; chevrons flip. Tables present structured catalogue data with quiet, readable styling."
        >
          <div className="flex flex-col gap-8">
            <div className="rounded-lg border border-border bg-card p-6">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <span>Home</span>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <span>Schools</span>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <span>{siteConfig.schools[0].name}</span>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {demo.code} — {demo.name}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>

            <div className="rounded-lg border border-border bg-card p-2 sm:p-4">
              <Table>
                <TableCaption>
                  The five schools of The Muslim Generation (structure data from the
                  central site configuration).
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">Code</TableHead>
                    <TableHead>School</TableHead>
                    <TableHead className="hidden md:table-cell">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {siteConfig.schools.map((school) => (
                    <TableRow key={school.code}>
                      <TableCell className="font-mono text-sm font-medium text-gold-700 dark:text-gold-400">
                        {school.code}
                      </TableCell>
                      <TableCell className="font-medium">{school.name}</TableCell>
                      <TableCell className="hidden md:table-cell">
                        <span className="text-sm text-muted-foreground">
                          Catalogue pages arrive in Phase 6
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </Section>

        {/* --------------------------------------------- Domain catalogue */}
        <Section
          id="catalogue"
          eyebrow="Educational domain"
          title="Course cards, covers and lesson lists"
          description="Domain components carry the honesty rules of the platform: planned entries are labelled, never linked, and never presented as available."
        >
          <div className="flex flex-col gap-12">
            <div className="grid gap-6 md:grid-cols-2">
              <CourseCard
                code={demo.code}
                title={demo.name}
                titleUr={demo.book.titleUr}
                schoolName={siteConfig.schools[0].name}
                pathwayNames={[demo.pathway]}
                status="PLANNED"
                bookCount={1}
              />
              <div className="flex flex-col gap-3">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  State preview — how the same card looks once published
                </p>
                <CourseCard
                  code={demo.code}
                  title={demo.name}
                  titleUr={demo.book.titleUr}
                  schoolName={siteConfig.schools[0].name}
                  pathwayNames={[demo.pathway]}
                  status="PUBLISHED"
                  href="/"
                  bookCount={1}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-start gap-8 rounded-lg border border-border bg-card p-8">
              <BookCover
                code={demo.book.code}
                title={demo.book.titleUr}
                titleLang="ur"
                size="lg"
              />
              <div className="flex min-w-64 flex-1 flex-col gap-4">
                <div>
                  <h3 className="font-serif text-xl font-semibold">Book cover</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Covers are typographic objects designed for the platform — an
                    emerald ground, a double gold hairline frame and the title in
                    Nastaliq. No stock photography, no invented artwork.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold">
                    <span lang="ur" dir="rtl" className="font-urdu">
                      سرورق
                    </span>
                  </h3>
                  <p lang="ur" dir="rtl" className="mt-2 font-urdu text-base leading-[2.1] text-muted-foreground">
                    کتاب کا سرورق اردو عنوان کے ساتھ نستعلیق میں سجایا جاتا ہے۔
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Lesson list — sample rows for layout demonstration
              </h3>
              <LessonList items={lessonRows} />
            </div>
          </div>
        </Section>

        {/* ------------------------------------------------ Reading + dash */}
        <Section
          id="reading"
          eyebrow="Educational domain"
          title="Search, reader controls and dashboard widgets"
          description="The reading experience is the heart of the platform. Reader controls adjust Nastaliq size and spacing; dashboard widgets summarise learning at a glance."
        >
          <div className="flex flex-col gap-10">
            <div className="flex max-w-md flex-col gap-3">
              <SearchInput placeholder="Search courses, books and lessons…" hint="⌘K" />
              <p className="text-xs text-muted-foreground">
                Search behaviour is implemented in Phase 13.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 rounded-lg border border-border bg-card p-6">
              <ReaderControls />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Interactive — try the size stepper and the line-spacing menu.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              <StatCard
                label="Lessons completed"
                value="12"
                icon={GraduationCap}
                trend={{ value: "+3", direction: "up" }}
                detail="this week"
              />
              <StatCard
                label="Books in library"
                value="1"
                icon={BookOpen}
                detail="more in preparation"
              />
              <StatCard
                label="Learning streak"
                value="5 days"
                icon={Flame}
                trend={{ value: "steady", direction: "flat" }}
              />
            </div>
          </div>
        </Section>

        {/* ---------------------------------------------------- Patterns */}
        <Section
          id="patterns"
          eyebrow="Ornament"
          title="Geometric patterns"
          description="Original khatam-star geometry used sparingly: watermarks on emerald surfaces, hairline dividers and corner marks. Patterns never sit behind body text."
        >
          <div className="flex flex-col gap-10">
            <div className="relative overflow-hidden rounded-lg bg-brand-900 p-10 text-brand-50">
              <div className="absolute inset-0 text-brand-300/20" aria-hidden="true">
                <PatternLattice />
              </div>
              <div className="relative flex flex-col items-start gap-3">
                <StarMark className="size-6 text-gold-400" />
                <p className="font-serif text-2xl font-semibold">Hero panel</p>
                <p className="max-w-md text-sm leading-relaxed text-brand-100/80">
                  The lattice at low opacity gives depth to deep emerald surfaces
                  without competing with typography.
                </p>
              </div>
              <PatternCorner className="absolute end-5 top-5 size-10 text-gold-400/50" flipX />
              <PatternCorner className="absolute bottom-5 start-5 size-10 text-gold-400/50" flipY />
            </div>

            <div className="flex flex-col items-center gap-6 rounded-lg border border-border bg-card p-8">
              <p className="max-w-md text-center text-sm text-muted-foreground">
                Section divider between editorial blocks:
              </p>
              <PatternDivider />
              <p className="max-w-md text-center text-sm text-muted-foreground">
                Single star mark as a list ornament or footnote sigil:
              </p>
              <div className="flex items-center gap-3 text-gold-600 dark:text-gold-400">
                <StarMark />
                <StarMark className="size-5" />
                <StarMark className="size-6" />
              </div>
            </div>
          </div>
        </Section>

        {/* -------------------------------------------------------- Footer */}
        <footer className="flex flex-col items-start gap-4 border-t border-border pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
            Back to the project status page
          </Link>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Brand guidelines: <span className="font-medium">progress-status/00-project-foundation/platform/DESIGN_GUIDELINES.md</span> ·
            Token contrast is verified by <span className="font-mono">scripts/verify-phase4.ts</span> ·
            Public website (Phase 5) is built exclusively from these primitives.
          </p>
        </footer>
      </main>
    </div>
  );
}
