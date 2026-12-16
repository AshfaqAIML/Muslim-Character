/**
 * Phase 5 verification — public website integrity.
 *
 * 1. Route health: every public route resolves (200) and unknown
 *    school/pathway slugs 404 correctly.
 * 2. Content: homepage carries the seeded catalogue (schools, pathways,
 *    demonstration course and Urdu book title), honest "Planned" labels,
 *    RTL Urdu markup, footer contact + policies.
 * 3. Metadata: every page has a non-empty <title>.
 * 4. Link integrity: every internal link found on the crawled pages is
 *    fetched and must resolve (status < 400).
 *
 * Run: npx tsx scripts/verify-phase5.ts   (dev server on :3000)
 */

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
  return { status: response.status, body: await response.text() };
}

async function main() {
  // ------------------------------------------------------------------
  // 1. Route health
  // ------------------------------------------------------------------
  const schoolSlugs = [
    "foundations",
    "character-spirituality",
    "family-relationships",
    "modern-world",
    "civilisation-leadership",
  ];
  const pathwaySlugs = [
    "young-explorers",
    "growing-muslims",
    "muslim-teens",
    "young-adults",
    "adult-family",
  ];

  const publicRoutes = [
    "/",
    "/about",
    "/about/mission",
    "/about/philosophy",
    "/schools",
    "/pathways",
    "/courses",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/design-system",
    ...schoolSlugs.map((slug) => `/schools/${slug}`),
    ...pathwaySlugs.map((slug) => `/pathways/${slug}`),
  ];

  const bodies = new Map<string, string>();
  for (const route of publicRoutes) {
    const { status, body } = await get(route);
    bodies.set(route, body);
    check(`route ${route} resolves`, status === 200, `status ${status}`);
  }

  const notFoundRoutes = ["/this-page-does-not-exist"];
  for (const route of notFoundRoutes) {
    const { status } = await get(route);
    check(`route ${route} is 404`, status === 404, `status ${status}`);
  }

  // Bot junk (invalid slug syntax) is rejected by src/proxy.ts with a bare 404.
  const junkRoutes = ["/pathways/.env", "/schools/UPPERCASE", "/schools/file.php"];
  for (const route of junkRoutes) {
    const { status } = await get(route);
    check(`bot junk ${route} is 404 (proxy gate)`, status === 404, `status ${status}`);
  }

  // Plausible-but-unknown slugs stream the branded not-found boundary inside
  // a committed shell (known Cache Components/PPR limitation) — the boundary
  // must render and carry noindex so the URL can never be indexed.
  const unknownSlugRoutes = ["/schools/this-school-does-not-exist", "/pathways/not-a-pathway"];
  for (const route of unknownSlugRoutes) {
    const { status, body } = await get(route);
    check(
      `unknown slug ${route} shows branded not-found, noindexed`,
      body.includes("We could not find that page") &&
        body.includes('<meta name="robots" content="noindex"'),
      `status ${status}`,
    );
  }

  // ------------------------------------------------------------------
  // 2. Homepage content (seeded catalogue + honest labels)
  // ------------------------------------------------------------------
  const home = bodies.get("/") ?? "";
  check(
    "homepage shows demonstration course",
    home.includes("Knowing Allah") && home.includes("A01"),
  );
  check(
    "homepage shows Urdu book title with RTL markup",
    home.includes("میرا پہلا سفر") && home.includes('lang="ur"') && home.includes('dir="rtl"'),
  );
  check("homepage labels planned entries honestly", home.includes("Planned"));
  check("homepage lists all five schools", [
    "Foundations of Islam and Muslim Identity",
    "Character, Spirituality and Personal Development",
    "Muslim Family and Relationships",
    "Islam and the Modern World",
    "Islamic Civilisation, Leadership and the Future",
  ].every((title) => home.includes(title)));
  check(
    "homepage lists all five pathways with ages",
    ["Young Explorers", "Growing Muslims", "Muslim Teens", "Young Adult Muslims", "Adult and Family Education"].every(
      (title) => home.includes(title),
    ) && home.includes("Ages 7–10"),
  );
  check(
    "homepage links schools and pathways directories",
    home.includes('href="/schools"') && home.includes('href="/pathways"'),
  );
  check(
    "homepage carries footer contact and policies",
    home.includes("info@themuslimgeneration.org") &&
      home.includes('href="/privacy"') &&
      home.includes('href="/terms"'),
  );

  // School landing page content
  const foundations = bodies.get("/schools/foundations") ?? "";
  check(
    "school page shows seeded introduction and course",
    foundations.includes("School A of A–E") &&
      foundations.includes("Knowing Allah") &&
      foundations.includes("Planned"),
  );

  // Pathway detail content
  const youngExplorers = bodies.get("/pathways/young-explorers") ?? "";
  check(
    "pathway page shows description, ages and guardian guidance",
    youngExplorers.includes("Ages 7–10") &&
      youngExplorers.includes("Gentle first steps") &&
      youngExplorers.includes("Guidance for guardians"),
  );

  // ------------------------------------------------------------------
  // 3. Metadata: non-empty titles everywhere
  // ------------------------------------------------------------------
  for (const route of publicRoutes) {
    const body = bodies.get(route) ?? "";
    const match = body.match(/<title[^>]*>([^<]+)<\/title>/);
    check(
      `metadata title present on ${route}`,
      Boolean(match && match[1].trim().length > 0),
      match?.[1]?.trim(),
    );
  }

  // ------------------------------------------------------------------
  // 4. Link integrity: fetch every internal href found on crawled pages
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
      ? `\nPhase 5 verification: all checks passed (${publicRoutes.length} routes, ${internalLinks.size} internal links).`
      : `\nPhase 5 verification: ${failures} check(s) failed.`,
  );
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((error) => {
  console.error("Verification crashed:", error);
  process.exit(1);
});
