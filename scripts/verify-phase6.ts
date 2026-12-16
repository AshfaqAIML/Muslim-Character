/**
 * Phase 6 verification — catalogue, course pages and learning resources.
 *
 * 1. Data: the database carries the 36 planned courses from the preserved
 *    catalogue (8+6+7+8+7 across schools A–E) with pathway mappings.
 * 2. Route health: /courses with every filter combination, all 36 course
 *    pages, /resources with and without a type filter — plus 404 behaviour
 *    for junk and unknown course slugs.
 * 3. Content: honest planned states everywhere ("In preparation" banners,
 *    empty states that never invent content), seeded catalogue data
 *    rendered on the course pages, Urdu book title with RTL markup.
 * 4. Metadata: every crawled page has a non-empty <title>.
 * 5. Link integrity: every internal link found on the crawled pages
 *    resolves (status < 400).
 *
 * Run: npx tsx scripts/verify-phase6.ts   (dev server on :3000)
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const BASE = "http://localhost:3000";

let failures = 0;
function check(label: string, ok: boolean, detail?: string) {
  if (ok) {
    console.log(`PASS  ${label}${detail ? ` — ${detail}` : ""}`);
  } else {
    failures += 1;
    console.error(`FAIL  ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

async function get(path: string): Promise<{ status: number; body: string }> {
  const response = await fetch(`${BASE}${path}`, { redirect: "follow" });
  const raw = await response.text();
  // React streaming splits adjacent text nodes with <!-- --> comment
  // markers ("Designed for: <!-- -->7–15"). Strip them so plain substring
  // checks match what a user actually reads.
  const body = raw.replace(/<!--\s*-->/g, "");
  return { status: response.status, body };
}

function countMatches(body: string, pattern: RegExp): number {
  return (body.match(pattern) ?? []).length;
}

async function main() {
  // ------------------------------------------------------------------
  // 1. Seeded catalogue data
  // ------------------------------------------------------------------
  const courses = await prisma.course.findMany({
    where: { deletedAt: null, status: { in: ["PLANNED", "PUBLISHED"] } },
    select: { code: true, slug: true, status: true, school: { select: { code: true } } },
    orderBy: [{ school: { order: "asc" } }, { order: "asc" }],
  });
  const coursePathways = await prisma.coursePathway.count();

  check("database carries 36 catalogue courses", courses.length === 36, `${courses.length} courses`);
  const perSchool = new Map<string, number>();
  for (const course of courses) {
    perSchool.set(course.school.code, (perSchool.get(course.school.code) ?? 0) + 1);
  }
  check(
    "school distribution is 8/6/7/8/7",
    ["A", "B", "C", "D", "E"].map((c) => perSchool.get(c)).join("/") === "8/6/7/8/7",
    ["A", "B", "C", "D", "E"].map((c) => perSchool.get(c)).join("/"),
  );
  check(
    "every course is an honest PLANNED entry",
    courses.every((c) => c.status === "PLANNED"),
  );
  check(
    "course-pathway mappings exist (145 expected from the Prompt 4 matrix)",
    coursePathways === 145,
    `${coursePathways} mappings`,
  );

  const plannedSlugs = courses.filter((c) => c.status === "PLANNED").map((c) => c.slug);

  // ------------------------------------------------------------------
  // 2. Route health — catalogue, course pages, resources
  // ------------------------------------------------------------------
  const bodies = new Map<string, string>();
  const routes: Array<{ path: string; mustBe200?: boolean }> = [
    { path: "/courses" },
    { path: "/resources" },
    { path: "/courses?school=foundations" },
    { path: "/courses?pathway=young-explorers" },
    { path: "/courses?q=fiqh" },
    { path: "/courses?status=planned" },
    { path: "/courses?status=published" },
    { path: "/courses?language=ur" },
    { path: "/courses?language=en" },
    { path: "/resources?type=worksheet" },
    ...plannedSlugs.map((slug) => ({ path: `/courses/${slug}` })),
    // Specific pages checked in detail below
    { path: "/courses/e07-building-the-muslim-future" },
    // Phase 5 regression basics (pages whose course cards now link out)
    { path: "/" },
    { path: "/schools/foundations" },
    { path: "/pathways/young-explorers" },
  ];

  for (const { path } of routes) {
    const { status, body } = await get(path);
    bodies.set(path, body);
    check(`route ${path} resolves`, status === 200, `status ${status}`);
  }

  // Junk and unknown slugs
  const junk = await get("/courses/.env");
  check("bot junk /courses/.env is 404 (proxy gate)", junk.status === 404, `status ${junk.status}`);

  const unknown = await get("/courses/this-course-does-not-exist");
  check(
    "unknown course slug shows branded not-found, noindexed",
    unknown.body.includes("We could not find that page") &&
      unknown.body.includes('<meta name="robots" content="noindex"'),
    `status ${unknown.status}`,
  );

  // ------------------------------------------------------------------
  // 3. Catalogue content and filters
  // ------------------------------------------------------------------
  const catalogue = bodies.get("/courses") ?? "";
  check(
    "catalogue lists every course code",
    courses.every((c) => catalogue.includes(c.code)),
  );
  check(
    "catalogue result summary reads 36 courses · 5 schools",
    catalogue.includes("36 courses · 5 schools"),
  );
  check(
    "catalogue notes nothing is published yet",
    /nothing is published yet/i.test(catalogue),
  );
  check(
    "catalogue filter form is a no-JS GET form",
    catalogue.includes('action="/courses"') && catalogue.includes('method="get"'),
  );

  const bySchool = bodies.get("/courses?school=foundations") ?? "";
  check(
    "school filter shows 8 of 36, only School A",
    bySchool.includes("Showing 8 of 36 courses") &&
      bySchool.includes("A01") &&
      !bySchool.includes(">B01<") &&
      !bySchool.includes("B01 —"),
    bySchool.match(/Showing \d+ of \d+ courses/)?.[0],
  );

  const byPathway = bodies.get("/courses?pathway=young-explorers") ?? "";
  check(
    "pathway filter shows 14 of 36 (Prompt 4 matrix: 14 YE courses)",
    byPathway.includes("Showing 14 of 36 courses"),
    byPathway.match(/Showing \d+ of \d+ courses/)?.[0],
  );
  check(
    "pathway filter includes A01 but not C01 (not mapped to Young Explorers)",
    byPathway.includes("A01") && !byPathway.includes("C01"),
  );

  const bySearch = bodies.get("/courses?q=fiqh") ?? "";
  check(
    "search 'fiqh' finds Hanafi Fiqh (A08) and excludes unrelated (B04)",
    bySearch.includes("A08") && !bySearch.includes("B04"),
    bySearch.match(/Showing \d+ of \d+ courses/)?.[0],
  );

  const plannedFilter = bodies.get("/courses?status=planned") ?? "";
  check(
    "status filter planned shows all 36",
    plannedFilter.includes("Showing 36 of 36 courses"),
  );

  const publishedFilter = bodies.get("/courses?status=published") ?? "";
  check(
    "status filter published shows honest empty state",
    publishedFilter.includes("No courses match your current filters") &&
      publishedFilter.includes("Nothing has been published yet"),
  );

  const byLanguage = bodies.get("/courses?language=ur") ?? "";
  check(
    "language filter ur shows all 36 (Urdu is the publication language)",
    byLanguage.includes("Showing 36 of 36 courses"),
  );
  const byLanguageEn = bodies.get("/courses?language=en") ?? "";
  check(
    "language filter en shows empty state without error",
    byLanguageEn.includes("No courses match your current filters"),
  );

  // ------------------------------------------------------------------
  // 4. Course page content
  // ------------------------------------------------------------------
  const a01 = bodies.get("/courses/a01-knowing-allah") ?? "";
  check(
    "A01 page shows title, code and school",
    a01.includes("Knowing Allah") && a01.includes("A01") && a01.includes("School A of A–E"),
  );
  check("A01 page shows the honest In preparation banner", a01.includes("In preparation"));
  check(
    "A01 page shows catalogue description",
    a01.includes("Introduces learners to Allah, His Oneness"),
  );
  check(
    "A01 page shows educational objectives from the catalogue",
    a01.includes("Educational objectives") && a01.includes("Establish Tawheed"),
  );
  check(
    "A01 page shows target age, level and language facts",
    a01.includes("Designed for: 7–15") &&
      a01.includes("Level: Beginner") &&
      a01.includes("Primary language: Urdu"),
  );
  check(
    "A01 page links school and all five pathways",
    a01.includes('href="/schools/foundations"') &&
      ["young-explorers", "growing-muslims", "muslim-teens", "young-adults", "adult-family"].every(
        (slug) => a01.includes(`href="/pathways/${slug}"`),
      ),
  );
  check(
    "A01 page shows the planned YE-01 book with Urdu RTL markup",
    a01.includes("میرا پہلا سفر") && a01.includes('lang="ur"') && a01.includes("YE-01"),
  );
  check(
    "A01 page teaches outline honestly (no invented chapters)",
    a01.includes("Teaching outline") &&
      a01.includes("chapter-by-chapter outline appears here as the approved outline enters"),
  );
  check(
    "A01 page CTA is a disabled Coming soon with honest note",
    a01.includes("Coming soon") && a01.includes("Enrolment opens when the course publishes"),
  );

  const e07 = bodies.get("/courses/e07-building-the-muslim-future") ?? "";
  check(
    "E07 page shows title and full multi-paragraph description",
    e07.includes("Building the Muslim Future") &&
      e07.includes("The purpose is to move from historical"),
  );
  check("E07 page shows the In preparation banner", e07.includes("In preparation"));
  check(
    "E07 page shows its objectives and designed-for note",
    e07.includes("Develop a service-oriented outlook") && e07.includes("Designed for: 16–30"),
  );
  check(
    "E07 page explains no books attached yet",
    e07.includes("No books are attached to this course yet"),
  );

  const b03 = bodies.get("/courses/b03-tazkiyah") ?? "";
  check(
    "B03 page carries its title and level",
    b03.includes("Tazkiyah") && b03.includes("Level: Intermediate"),
  );

  const a07 = bodies.get("/courses/a07-seerah-and-shamail") ?? "";
  check(
    "A07 page renders the Prophetic honorific with the Arabic typeface",
    a07.includes("Seerah and Shama'il") &&
      a07.includes("\uFDFA") &&
      a07.includes('class="font-arabic"'),
  );

  // ------------------------------------------------------------------
  // 5. Learning resources page
  // ------------------------------------------------------------------
  const resources = bodies.get("/resources") ?? "";
  check(
    "resources page shows honest empty state",
    resources.includes("No resources") && resources.includes("have been published yet"),
  );
  check(
    "resources page filter form offers all seven types",
    resources.includes('name="type"') &&
      ["PDF documents", "Worksheets", "Audio", "Video", "External links", "Templates", "Other materials"].every(
        (label) => resources.includes(label),
      ),
  );
  const resourcesTyped = bodies.get("/resources?type=worksheet") ?? "";
  check(
    "resources type filter keeps the empty state type-aware",
    resourcesTyped.includes("of type") && resourcesTyped.includes("Worksheets"),
  );

  // ------------------------------------------------------------------
  // 6. Phase 5 regression basics
  // ------------------------------------------------------------------
  const home = bodies.get("/") ?? "";
  check(
    "homepage still shows demonstration course and 36-course fact",
    home.includes("Knowing Allah") && home.includes("36") && home.includes("Courses in the catalogue"),
  );
  check(
    "homepage featured cards now link planned course pages",
    home.includes('href="/courses/a01-knowing-allah"'),
  );
  const schoolPage = bodies.get("/schools/foundations") ?? "";
  check(
    "school page links its planned courses to course pages",
    schoolPage.includes('href="/courses/a01-knowing-allah"') &&
      schoolPage.includes('href="/courses/a08-hanafi-fiqh"'),
  );
  const pathwayPage = bodies.get("/pathways/young-explorers") ?? "";
  check(
    "pathway page links mapped courses to course pages",
    pathwayPage.includes('href="/courses/a01-knowing-allah"') &&
      !pathwayPage.includes('href="/courses/c01-marriage-preparation"'),
  );

  // ------------------------------------------------------------------
  // 7. Metadata: non-empty titles everywhere
  // ------------------------------------------------------------------
  for (const { path } of routes) {
    const body = bodies.get(path) ?? "";
    const match = body.match(/<title[^>]*>([^<]+)<\/title>/);
    check(
      `metadata title present on ${path}`,
      Boolean(match && match[1].trim().length > 0),
      match?.[1]?.trim(),
    );
  }

  // ------------------------------------------------------------------
  // 8. Link integrity: fetch every internal href found on crawled pages
  // ------------------------------------------------------------------
  const internalLinks = new Set<string>();
  for (const body of bodies.values()) {
    for (const match of body.matchAll(/href="(\/[^"#]*)"/g)) {
      internalLinks.add(match[1]);
    }
  }

  const broken: string[] = [];
  for (const href of internalLinks) {
    const { status } = await get(href);
    if (status >= 400) broken.push(`${href} (${status})`);
  }
  check(
    `all ${internalLinks.size} internal links resolve`,
    broken.length === 0,
    broken.length > 0 ? `broken: ${broken.join(", ")}` : undefined,
  );

  // ------------------------------------------------------------------
  console.log(
    failures === 0
      ? `\nPhase 6 verification: all checks passed (${routes.length} routes crawled, ${plannedSlugs.length} course pages, ${internalLinks.size} internal links).`
      : `\nPhase 6 verification: ${failures} check(s) failed.`,
  );
  await prisma.$disconnect();
  process.exit(failures === 0 ? 0 : 1);
}

main().catch(async (error) => {
  console.error("Verification crashed:", error);
  await prisma.$disconnect();
  process.exit(1);
});
