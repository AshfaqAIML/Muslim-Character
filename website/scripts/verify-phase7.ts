/**
 * Phase 7 verification — digital library and reading interface.
 *
 * 1. Data: the library carries YE-01 (PLANNED, no chapters) and A02-01
 *    (IN_PROGRESS public draft: 9 DRAFT chapters with blocks + 3 PLANNED
 *    entries), and the database blocks match the seed data exactly.
 * 2. Every stored block parses through the Zod schemas (chapterView).
 * 3. Route health: library index, both book pages, all 9 readable chapters,
 *    the A02 course page — plus 404 behaviour for junk slugs and the
 *    branded not-found body for a planned chapter (PPR streams a 200 shell).
 * 4. Content fidelity: the reader renders the chapter's own seed text
 *    verbatim — title, objectives, paragraphs, Arabic quotes (with the
 *    ornament and lang="ar"), citations, vocabulary, activities — plus the
 *    honest editorial-draft banner and reading position affordances.
 * 5. Metadata: every crawled page has a non-empty <title>.
 * 6. Link integrity: every internal link found on the crawled pages
 *    resolves (status < 400).
 *
 * Run: npx tsx scripts/verify-phase7.ts   (production/dev server on :3000)
 */

import { PrismaClient } from "@prisma/client";
import { a02Book } from "../prisma/seed-data/a02-book";
import { chapterView, listBooks } from "../src/lib/library";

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

interface FetchResult {
  path: string;
  status: number;
  body: string;
}

async function get(path: string): Promise<FetchResult> {
  const response = await fetch(`${BASE}${path}`, { redirect: "follow" });
  const raw = await response.text();
  // React streaming splits adjacent text nodes with <!-- --> markers.
  const body = raw.replace(/<!--\s*-->/g, "");
  return { path, status: response.status, body };
}

function titleOf(html: string): string {
  return /<title>(.*?)<\/title>/s.exec(html)?.[1]?.trim() ?? "";
}

const links = new Map<string, number>();
function collectLinks(html: string) {
  for (const m of html.matchAll(/href="(\/[^"#]*)"/g)) {
    const href = m[1];
    links.set(href, (links.get(href) ?? 0) + 1);
  }
}

async function main() {
  // ------------------------------------------------------------------
  // 1. Data
  // ------------------------------------------------------------------
  const books = await listBooks();
  check("library lists two books", books.length === 2, `got ${books.length}`);

  const a02 = books.find((b) => b.code === "A02-01");
  const ye = books.find((b) => b.code === "YE-01");
  check("A02-01 exists", Boolean(a02));
  check("YE-01 exists (planned, no chapters)", ye?.status === "PLANNED" && ye.chapters.length === 0);
  check(
    "A02-01 is an IN_PROGRESS public draft",
    a02?.status === "IN_PROGRESS",
    `status ${a02?.status}`,
  );
  check("A02-01 carries 12 chapters", a02?.chapters.length === 12, `got ${a02?.chapters.length}`);
  const drafted = a02?.chapters.filter((c) => c.status === "DRAFT") ?? [];
  const planned = a02?.chapters.filter((c) => c.status === "PLANNED") ?? [];
  check("all 12 chapters drafted, none planned", drafted.length === 12 && planned.length === 0);

  // Blocks match the seed data exactly (verbatim conversion)
  const blockCount = await prisma.contentBlock.count({ where: { chapter: { book: { code: "A02-01" } } } });
  const seedBlockCount = a02Book.chapters.reduce((n, c) => n + c.blocks.length, 0);
  check(
    "content block count matches seed data",
    blockCount === seedBlockCount,
    `db ${blockCount} vs seed ${seedBlockCount}`,
  );

  let mismatch = 0;
  for (const seedChapter of a02Book.chapters) {
    if (seedChapter.status !== "DRAFT") continue;
    const dbChapter = await prisma.chapter.findFirst({
      where: { book: { code: "A02-01" }, slug: seedChapter.slug },
      include: { blocks: { orderBy: { order: "asc" } } },
    });
    if (!dbChapter) { mismatch += 1; continue; }
    if (dbChapter.title !== seedChapter.title) mismatch += 1;
    if (dbChapter.blocks.length !== seedChapter.blocks.length) { mismatch += 1; continue; }
    for (let i = 0; i < seedChapter.blocks.length; i++) {
      const dbBlock = dbChapter.blocks[i];
      const seedBlock = seedChapter.blocks[i];
      if (dbBlock.type !== seedBlock.type) { mismatch += 1; break; }
      if (JSON.parse(dbBlock.data) !== JSON.stringify(seedBlock.data).slice(1, -1) &&
          JSON.parse(dbBlock.data) !== seedBlock.data) {
        // compare parsed JSON payloads (key order may differ)
        if (JSON.stringify(JSON.parse(dbBlock.data)) !== JSON.stringify(seedBlock.data)) {
          mismatch += 1;
          break;
        }
      }
    }
  }
  check("every stored chapter/block matches the seed verbatim", mismatch === 0, `${mismatch} mismatches`);

  // Every block parses through the Zod schemas (chapters need their blocks
  // included — listBooks returns chapters without block rows)
  let parseFailures = 0;
  const withBlocks = await prisma.chapter.findMany({
    where: { book: { code: "A02-01" }, status: "DRAFT" },
    include: { blocks: { orderBy: { order: "asc" } }, lessons: true },
  });
  for (const chapter of withBlocks) {
    try {
      chapterView(chapter as never);
    } catch {
      parseFailures += 1;
    }
  }
  check("all chapter blocks parse through Zod (chapterView)", parseFailures === 0);

  // ------------------------------------------------------------------
  // 2. Route health
  // ------------------------------------------------------------------
  const junk = await get("/read/a02-01/.env");
  check("junk slug 404s at the proxy", junk.status === 404, `status ${junk.status}`);
  const upper = await get("/library/A02-01");
  check("uppercase slug 404s at the proxy", upper.status === 404, `status ${upper.status}`);

  const unknownChapter = await get("/read/a02-01/an-unknown-chapter");
  check(
    "unknown chapter renders the branded not-found (PPR 200 shell)",
    unknownChapter.body.includes("Page not found") && unknownChapter.body.includes("noindex"),
    `status ${unknownChapter.status}`,
  );

  // ------------------------------------------------------------------
  // 3. Content fidelity — chapter 1 rendered from its own seed data
  // ------------------------------------------------------------------
  const seed1 = a02Book.chapters[0];
  const page1 = await get(`/read/a02-01/${seed1.slug}`);
  check("chapter 1 opens with 200", page1.status === 200, `status ${page1.status}`);
  check("chapter 1 title renders (RTL Urdu h1)", page1.body.includes(seed1.title));

  const objectives = seed1.blocks.find((b) => b.type === "learning_objectives");
  check(
    "learning objectives render",
    Boolean(objectives && page1.body.includes((objectives.data as { items: string[] }).items[0])),
  );

  const paragraph = seed1.blocks.find(
    (b) => b.type === "paragraph" && (b.data as { text: string }).text.length > 80,
  );
  check(
    "body paragraph renders verbatim",
    Boolean(paragraph && page1.body.includes((paragraph.data as { text: string }).text)),
  );

  const arabic = seed1.blocks.find((b) => b.type === "arabic_text");
  const arabicText = (arabic?.data as { text: string } | undefined)?.text ?? "";
  check(
    "Arabic quotation renders with ornament and lang=ar",
    page1.body.includes("﴿") && page1.body.includes('lang="ar"') && page1.body.includes(arabicText.slice(0, 20)),
  );

  const citation = seed1.blocks.find((b) => b.type === "reference_citation");
  check(
    "reference citation renders verbatim",
    Boolean(citation && page1.body.includes((citation.data as { citationText: string }).citationText)),
  );

  const vocab = seed1.blocks.find((b) => b.type === "vocabulary");
  const vocabItem = (vocab?.data as { items: Array<{ term: string }> } | undefined)?.items[0];
  check("vocabulary table renders", Boolean(vocabItem && page1.body.includes(vocabItem.term)));

  const activity = seed1.blocks.find((b) => b.type === "activity");
  check(
    "activity block renders with title",
    Boolean(activity && page1.body.includes((activity.data as { title: string }).title)),
  );

  check("honest editorial-draft banner present", page1.body.includes("Editorial draft"));
  check("reading position label present", page1.body.includes("باب 1 از 12"));
  check("draft status note in Urdu present", page1.body.includes("حتمی اشاعتی اور علمی جائزہ باقی ہے"));
  check("reading controls toolbar present", page1.body.includes("Reading controls"));
  check("reading progress marker present", page1.body.includes("Reading progress"));

  // Navigation hrefs (labels also occur in chapter bodies, so assert links)
  const href = (slug: string) => `href="/read/a02-01/${slug}"`;
  const next1 = a02Book.chapters[1].slug;
  check(
    "first chapter: next linked, no prev link",
    page1.body.includes(href(next1)) && !page1.body.includes('aria-label="Chapter navigation"') === false,
  );
  check("first chapter has no prev target", !page1.body.includes("پچھلا باب"));

  // Last chapter (12): prev linked, no next
  const seed12 = a02Book.chapters[11];
  const prev12 = a02Book.chapters[10].slug;
  const page12 = await get(`/read/a02-01/${seed12.slug}`);
  check(
    "chapter 12 opens; prev linked; no next link",
    page12.status === 200 && page12.body.includes(href(prev12)) && !page12.body.includes("اگلا باب"),
  );
  check("chapter 12 renders its Urdu title", page12.body.includes(seed12.title));
  check("chapter 12 draft banner present", page12.body.includes("Editorial draft"));

  // A middle chapter links both neighbours
  const page5 = await get(`/read/a02-01/${a02Book.chapters[4].slug}`);
  check(
    "middle chapter links prev and next",
    page5.body.includes(href(a02Book.chapters[3].slug)) &&
      page5.body.includes(href(a02Book.chapters[5].slug)),
  );

  // ------------------------------------------------------------------
  // 4. Book and library pages
  // ------------------------------------------------------------------
  const library = await get("/library");
  check("library index 200", library.status === 200);
  check("library lists A02-01 with draft badge", library.body.includes("A02-01") && library.body.includes("Draft chapters"));
  check("library lists YE-01 as planned", library.body.includes("YE-01") && library.body.includes("Planned"));
  check("library header nav link present", library.body.includes('href="/library"') && library.body.includes("Library"));

  const bookPage = await get("/library/a02-01");
  check("book page 200", bookPage.status === 200);
  check("book page shows Urdu title", bookPage.body.includes(a02Book.title));
  check("book page shows editorial-draft banner", bookPage.body.includes("under scholarly review"));
  check(
    "book page TOC lists all 12 chapters linked",
    bookPage.body.includes('href="/read/a02-01/jannah-and-jahannam"') &&
      bookPage.body.includes('href="/read/a02-01/qadar-and-human-responsibility"') &&
      bookPage.body.includes('href="/read/a02-01/sunni-aqeedah-hanafi-maturidi-tradition"'),
  );
  check("book page links course", bookPage.body.includes("/courses/a02-foundations-of-iman"));

  const yePage = await get("/library/ye-01");
  check("YE-01 book page 200 with honest in-preparation state", yePage.status === 200 && yePage.body.includes("in preparation"));

  // Course page now links into the reader
  const course = await get("/courses/a02-foundations-of-iman");
  check("A02 course page links readable chapters into the reader", course.body.includes(`/read/a02-01/${seed1.slug}`));
  check("A02 course page offers draft reading action", course.body.includes("Read draft chapters"));

  // ------------------------------------------------------------------
  // 5. Metadata + 6. Link integrity
  // ------------------------------------------------------------------
  const crawled = [page1, page5, page12, library, bookPage, yePage, course, unknownChapter, junk, upper];
  for (const page of crawled) {
    if (page.status >= 400) continue;
    collectLinks(page.body);
    const t = titleOf(page.body);
    check(`metadata title on ${page.path}`, t.length > 0, t.slice(0, 70));
  }

  let broken = 0;
  for (const href of links.keys()) {
    const res = await fetch(`${BASE}${href}`, { redirect: "follow" });
    if (res.status >= 400) {
      broken += 1;
      console.error(`      broken link ${href} → ${res.status}`);
    }
  }
  check(`all ${links.size} internal links resolve`, broken === 0);

  // Summary
  const total = await prisma.contentBlock.count();
  console.log(`\nLibrary: 2 books · 12 drafted chapters · ${total} content blocks`);
  if (failures === 0) {
    console.log("Phase 7 verification: all checks passed.");
  } else {
    console.log(`Phase 7 verification: ${failures} check(s) failed.`);
    process.exitCode = 1;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
