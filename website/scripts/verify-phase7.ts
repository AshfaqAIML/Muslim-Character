/**
 * Phase 7 verification — digital library and reading interface.
 *
 * 1. Data: the library carries YE-01 and A02-01 (both IN_PROGRESS public
 *    drafts with 12 DRAFT chapters each), and the database blocks match
 *    the seed data exactly.
 * 2. Every stored block parses through the Zod schemas (chapterView).
 * 3. Route health: library index, both book pages, readable chapters of
 *    both books, the A02/A01 course pages — plus 404 behaviour for junk
 *    slugs and the branded not-found body for a planned chapter (PPR
 *    streams a 200 shell).
 * 4. Content fidelity: the reader renders each book's chapter text
 *    verbatim — title, objectives, paragraphs, Arabic quotes (with the
 *    ornament and lang="ar"), citations, vocabulary, activities — plus
 *    the honest editorial-draft banner and reading position affordances.
 * 5. Metadata: every crawled page has a non-empty <title>.
 * 6. Link integrity: every internal link found on the crawled pages
 *    resolves (status < 400).
 *
 * Run: npx tsx scripts/verify-phase7.ts   (production/dev server on :3000)
 */

import { PrismaClient } from "@prisma/client";
import { a02Book } from "../prisma/seed-data/a02-book";
import { ye01Book } from "../prisma/seed-data/ye01-book";
import { ye03Book } from "../prisma/seed-data/ye03-book";
import { ye04Book } from "../prisma/seed-data/ye04-book";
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
  // The planned-catalogue task and the YE-03/YE-04 manuscript syncs
  // (CAT-03, CAT-04) extended the library: 4 readable manuscripts
  // (A02-01, YE-01, YE-03, YE-04) + 91 PLANNED placeholders from the
  // approved planning documents (scripts/verify-planned-catalogue.ts
  // covers those in depth).
  const readable = books.filter(
    (b) => b.status === "PUBLISHED" || b.status === "IN_PROGRESS",
  );
  check(
    "library lists the four manuscripts plus the planned catalogue",
    readable.length === 4 && books.length === 95,
    `readable=${readable.length}, total=${books.length}`,
  );

  const a02 = books.find((b) => b.code === "A02-01");
  const ye = books.find((b) => b.code === "YE-01");
  const ye03 = books.find((b) => b.code === "YE-03");
  check("A02-01 exists", Boolean(a02));
  check("YE-03 exists as an IN_PROGRESS public draft", ye03?.status === "IN_PROGRESS", `status ${ye03?.status}`);
  check(
    "YE-03 carries all 12 chapters as DRAFT",
    ye03?.chapters.length === 12 && ye03.chapters.every((c) => c.status === "DRAFT"),
    `${ye03?.chapters.filter((c) => c.status === "DRAFT").length ?? 0} drafted chapters`,
  );
  const ye04 = books.find((b) => b.code === "YE-04");
  check("YE-04 exists as an IN_PROGRESS public draft", ye04?.status === "IN_PROGRESS", `status ${ye04?.status}`);
  check(
    "YE-04 carries all 12 chapters as DRAFT",
    ye04?.chapters.length === 12 && ye04.chapters.every((c) => c.status === "DRAFT"),
    `${ye04?.chapters.filter((c) => c.status === "DRAFT").length ?? 0} drafted chapters`,
  );
  check(
    "YE-01 exists (in-progress public draft)",
    ye?.status === "IN_PROGRESS",
    `status ${ye?.status}`,
  );
  check(
    "YE-01 carries 12 drafted chapters",
    ye?.chapters.length === 12 && ye.chapters.every((c) => c.status === "DRAFT"),
    `${ye?.chapters.length} chapters`,
  );
  check(
    "A02-01 is an IN_PROGRESS public draft",
    a02?.status === "IN_PROGRESS",
    `status ${a02?.status}`,
  );
  check("A02-01 carries 12 chapters", a02?.chapters.length === 12, `got ${a02?.chapters.length}`);
  const drafted = a02?.chapters.filter((c) => c.status === "DRAFT") ?? [];
  const planned = a02?.chapters.filter((c) => c.status === "PLANNED") ?? [];
  check("all 12 chapters drafted, none planned", drafted.length === 12 && planned.length === 0);

  // Blocks match the seed data exactly (verbatim conversion) — all books
  const seedBooks = [
    { code: "A02-01", seed: a02Book },
    { code: "YE-01", seed: ye01Book },
    { code: "YE-03", seed: ye03Book },
    { code: "YE-04", seed: ye04Book },
  ] as const;
  for (const { code, seed } of seedBooks) {
    const blockCount = await prisma.contentBlock.count({
      where: { chapter: { book: { code } } },
    });
    const seedBlockCount = seed.chapters.reduce((n, c) => n + c.blocks.length, 0);
    check(
      `${code} content block count matches seed data`,
      blockCount === seedBlockCount,
      `db ${blockCount} vs seed ${seedBlockCount}`,
    );

    let mismatch = 0;
    for (const seedChapter of seed.chapters) {
      if (seedChapter.status !== "DRAFT") continue;
      const dbChapter = await prisma.chapter.findFirst({
        where: { book: { code }, slug: seedChapter.slug },
        include: { blocks: { orderBy: { order: "asc" } } },
      });
      if (!dbChapter) { mismatch += 1; continue; }
      if (dbChapter.title !== seedChapter.title) mismatch += 1;
      if (dbChapter.blocks.length !== seedChapter.blocks.length) { mismatch += 1; continue; }
      for (let i = 0; i < seedChapter.blocks.length; i++) {
        const dbBlock = dbChapter.blocks[i];
        const seedBlock = seedChapter.blocks[i];
        if (dbBlock.type !== seedBlock.type) { mismatch += 1; break; }
        if (JSON.stringify(JSON.parse(dbBlock.data)) !== JSON.stringify(seedBlock.data)) {
          mismatch += 1;
          break;
        }
      }
    }
    check(
      `${code} every stored chapter/block matches the seed verbatim`,
      mismatch === 0,
      `${mismatch} mismatches`,
    );
  }

  // Every block parses through the Zod schemas (chapters need their blocks
  // included — listBooks returns chapters without block rows)
  let parseFailures = 0;
  const withBlocks = await prisma.chapter.findMany({
    where: { book: { code: { in: ["A02-01", "YE-01", "YE-03", "YE-04"] } }, status: "DRAFT" },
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

  // YE-03 must publish all twelve manuscripts and carry the image blocks
  // extracted from the Markdown visual references.
  const ye03ImageBlocks = ye03Book.chapters.flatMap((chapter) =>
    chapter.blocks.filter((block) => block.type === "image"),
  );
  const ye03ImagePayloads = ye03ImageBlocks.map((block) => block.data as {
    url?: unknown; alt?: unknown; caption?: unknown;
  });
  check(
    "YE-03 contains the expected chapter image blocks",
    ye03ImageBlocks.length >= 10,
    `${ye03ImageBlocks.length} image blocks`,
  );
  check(
    "YE-03 image blocks include secure URLs, alt text and captions",
    ye03ImagePayloads.every((image) =>
      typeof image.url === "string" &&
      image.url.startsWith("https://") &&
      typeof image.alt === "string" &&
      image.alt.length > 0 &&
      typeof image.caption === "string" &&
      image.caption.length > 0,
    ),
  );

  // YE-04: all twelve chapters embed their original SVG teaching visuals
  // directly in their learner Markdown, with repository-relative source paths.
  const ye04ImageBlocks = ye04Book.chapters.flatMap((chapter) =>
    chapter.blocks.filter((block) => block.type === "image"),
  );
  check(
    "YE-04 contains one embedded chapter image block in every chapter",
    ye04ImageBlocks.length === 12 &&
      ye04Book.chapters.every((chapter) =>
        chapter.blocks.some((block) => block.type === "image"),
      ),
    `${ye04ImageBlocks.length} image blocks`,
  );
  check(
    "YE-04 image blocks include secure URLs, alt text and captions",
    ye04ImageBlocks.every((block) => {
      const image = block.data as { url?: unknown; alt?: unknown; caption?: unknown };
      return (
        typeof image.url === "string" &&
        image.url.startsWith("https://") &&
        typeof image.alt === "string" &&
        image.alt.length > 0 &&
        typeof image.caption === "string" &&
        image.caption.length > 0
      );
    }),
  );

  // ------------------------------------------------------------------
  // 2. Route health
  // ------------------------------------------------------------------
  const junk = await get("/read/a02-01/.env");
  check("junk slug 404s at the proxy", junk.status === 404, `status ${junk.status}`);
  const upper = await get("/library/A02-01");
  check("uppercase slug 404s at the proxy", upper.status === 404, `status ${upper.status}`);

  const ye03Chapter8 = ye03Book.chapters.find((chapter) => chapter.order === 8);
  const ye03Chapter12 = ye03Book.chapters.find((chapter) => chapter.order === 12);
  const ye03Page8 = await get(`/read/ye-03/${ye03Chapter8?.slug}`);
  const ye03Page12 = await get(`/read/ye-03/${ye03Chapter12?.slug}`);
  const firstYe03Image = ye03Chapter8?.blocks.find((block) => block.type === "image");
  const firstYe03ImageData = firstYe03Image?.data as {
    url?: string; alt?: string; caption?: string;
  } | undefined;
  check("YE-03 Chapter 8 opens in the public reader", ye03Page8.status === 200, `status ${ye03Page8.status}`);
  check("YE-03 Chapter 12 opens in the public reader", ye03Page12.status === 200, `status ${ye03Page12.status}`);
  check("YE-03 Chapter 8 carries the editorial-draft banner", ye03Page8.body.includes("Editorial draft"));
  check(
    "YE-03 image is rendered as an actual image element",
    Boolean(firstYe03ImageData?.url && ye03Page8.body.includes(firstYe03ImageData.url)),
  );
  check(
    "YE-03 image alt text and caption render",
    Boolean(
      firstYe03ImageData?.alt &&
      firstYe03ImageData.caption &&
      ye03Page8.body.includes(firstYe03ImageData.alt) &&
      ye03Page8.body.includes(firstYe03ImageData.caption),
    ),
  );

  const ye04Chapter1 = ye04Book.chapters.find((chapter) => chapter.order === 1);
  const ye04Page1 = await get(`/read/ye-04/${ye04Chapter1?.slug}`);
  const firstYe04Image = ye04Chapter1?.blocks.find((block) => block.type === "image");
  const firstYe04ImageData = firstYe04Image?.data as {
    url?: string; alt?: string; caption?: string;
  } | undefined;
  check("YE-04 Chapter 1 opens in the public reader", ye04Page1.status === 200, `status ${ye04Page1.status}`);
  check("YE-04 Chapter 1 carries the editorial-draft banner", ye04Page1.body.includes("Editorial draft"));
  check("YE-04 Chapter 1 title renders", Boolean(ye04Chapter1?.title && ye04Page1.body.includes(ye04Chapter1.title)));
  check(
    "YE-04 image is rendered as an actual image element",
    Boolean(firstYe04ImageData?.url && ye04Page1.body.includes(firstYe04ImageData.url)),
  );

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
  check("library lists YE-01 with draft badge", library.body.includes("YE-01") && library.body.includes("Draft chapters"));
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
  check(
    "YE-01 book page 200 with editorial-draft banner",
    yePage.status === 200 && yePage.body.includes("under scholarly review"),
  );
  check(
    "YE-01 TOC lists all twelve chapters linked",
    ye01Book.chapters.every((c) => yePage.body.includes(`href="/read/ye-01/${c.slug}"`)),
  );
  check("YE-01 book page links course", yePage.body.includes("/courses/a01-knowing-allah"));

  // YE-01 reader: chapter 1 verbatim through the public-draft rule
  const yeSeed1 = ye01Book.chapters[0];
  const yePage1 = await get(`/read/ye-01/${yeSeed1.slug}`);
  check("YE-01 chapter 1 opens with 200", yePage1.status === 200, `status ${yePage1.status}`);
  check("YE-01 chapter 1 title renders", yePage1.body.includes(yeSeed1.title));
  check("YE-01 editorial-draft banner present", yePage1.body.includes("Editorial draft"));
  check("YE-01 reading position label present", yePage1.body.includes("باب 1 از 12"));
  const yePara = yeSeed1.blocks.find(
    (b) => b.type === "paragraph" && (b.data as { text: string }).text.length > 80,
  );
  check(
    "YE-01 body paragraph renders verbatim",
    Boolean(yePara && yePage1.body.includes((yePara.data as { text: string }).text)),
  );
  const yeArabic = yeSeed1.blocks.find((b) => b.type === "arabic_text");
  check(
    "YE-01 Arabic quotation renders (ornament + lang=ar)",
    Boolean(
      yeArabic &&
        yePage1.body.includes("﴿") &&
        yePage1.body.includes((yeArabic.data as { text: string }).text.slice(0, 20)),
    ),
  );
  const yeVocab = yeSeed1.blocks.find((b) => b.type === "vocabulary");
  const yeVocabItem = (yeVocab?.data as { items: Array<{ term: string }> } | undefined)?.items[0];
  check("YE-01 vocabulary table renders", Boolean(yeVocabItem && yePage1.body.includes(yeVocabItem.term)));
  const yeAct = yeSeed1.blocks.find((b) => b.type === "activity");
  check(
    "YE-01 activity renders with title",
    Boolean(yeAct && yePage1.body.includes((yeAct.data as { title: string }).title)),
  );

  // YE-01 chapter 11 (different manuscript structure: quiz headings,
  // folded locator citations absent, numbered quiz paragraphs)
  const yeSeed11 = ye01Book.chapters[10];
  const yePage11 = await get(`/read/ye-01/${yeSeed11.slug}`);
  check("YE-01 chapter 11 opens with 200", yePage11.status === 200, `status ${yePage11.status}`);
  const yeQuiz = yeSeed11.blocks.find(
    (b) => b.type === "paragraph" && (b.data as { text: string }).text.includes("\n"),
  );
  check(
    "YE-01 chapter 11 multi-line quiz paragraph renders",
    Boolean(yeQuiz && yePage11.body.includes((yeQuiz.data as { text: string }).text.split("\n")[0])),
  );

  // YE-01 last chapter: prev linked, no next
  const yeSeed12 = ye01Book.chapters[11];
  const yePrev12 = ye01Book.chapters[10].slug;
  const yePage12 = await get(`/read/ye-01/${yeSeed12.slug}`);
  check(
    "YE-01 chapter 12 opens; prev linked",
    yePage12.status === 200 && yePage12.body.includes(`href="/read/ye-01/${yePrev12}"`),
  );

  // Course page now links into the reader
  const course = await get("/courses/a02-foundations-of-iman");
  check("A02 course page links readable chapters into the reader", course.body.includes(`/read/a02-01/${seed1.slug}`));
  check("A02 course page offers draft reading action", course.body.includes("Read draft chapters"));
  const courseA01 = await get("/courses/a01-knowing-allah");
  check(
    "A01 course page links readable chapters into the reader",
    courseA01.body.includes(`/read/ye-01/${yeSeed1.slug}`),
  );
  check("A01 course page offers draft reading action", courseA01.body.includes("Read draft chapters"));

  // Homepage hero links the draft reader
  const home = await get("/");
  check("homepage hero links the YE-01 draft reader", home.body.includes('href="/library/ye-01"'));

  // ------------------------------------------------------------------
  // 5. Metadata + 6. Link integrity
  // ------------------------------------------------------------------
  const crawled = [page1, page5, page12, ye03Page8, ye03Page12, library, bookPage, yePage, yePage1, yePage11, yePage12, course, courseA01, home, unknownChapter, junk, upper];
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
  const manuscriptCodes = ["A02-01", "YE-01", "YE-03", "YE-04"];
  const draftedCount = await prisma.chapter.count({
    where: { book: { code: { in: manuscriptCodes } }, status: "DRAFT" },
  });
  console.log(`\nLibrary: ${manuscriptCodes.length} manuscripts · ${draftedCount} drafted chapters · ${total} content blocks`);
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
