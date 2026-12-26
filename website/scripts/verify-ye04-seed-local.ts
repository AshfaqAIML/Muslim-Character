/**
 * Local structural validation for the YE-04 seed data (CAT-04).
 *
 * Runs without a database: imports the generated seed and validates every
 * chapter block through the same Zod schemas the reader uses
 * (src/lib/validation/blocks.ts). The DB-backed end-to-end verification
 * (routes, banners, images, planned-catalogue totals) runs in CI
 * (.github/workflows/sync-ye04-reader.yml).
 *
 * Run: npx tsx scripts/verify-ye04-seed-local.ts
 */
import { contentBlockSchema } from "../src/lib/validation/blocks";
import { ye04Book } from "../prisma/seed-data/ye04-book";

let failures = 0;
function check(label: string, ok: boolean, detail?: string) {
  if (ok) {
    console.log(`PASS  ${label}${detail ? ` — ${detail}` : ""}`);
  } else {
    failures += 1;
    console.error(`FAIL  ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

function main() {
  check("book code is YE-04", ye04Book.code === "YE-04");
  check("12 chapters", ye04Book.chapters.length === 12, `${ye04Book.chapters.length} chapters`);
  check(
    "all chapters DRAFT",
    ye04Book.chapters.every((c) => c.status === "DRAFT"),
  );
  check(
    "chapters ordered 1..12 with unique slugs",
    ye04Book.chapters.every((c, i) => c.order === i + 1) &&
      new Set(ye04Book.chapters.map((c) => c.slug)).size === 12,
  );
  check(
    "every chapter has a title and blocks",
    ye04Book.chapters.every((c) => c.title.length > 0 && c.blocks.length > 0),
  );

  const images = ye04Book.chapters.flatMap((c) =>
    c.blocks.filter((b) => b.type === "image"),
  );
  check(
    "12 embedded image blocks (one in every chapter)",
    images.length === 12 &&
      ye04Book.chapters.every((chapter) =>
        chapter.blocks.some((block) => block.type === "image"),
      ),
    `${images.length}`,
  );
  check(
    "image URLs are https raw-github or wikimedia",
    images.every((b) => {
      const url = (b.data as { url: string }).url;
      return (
        url.startsWith("https://raw.githubusercontent.com/AshfaqAIML/Muslim-Character/main/courses/") ||
        url.startsWith("https://upload.wikimedia.org/")
      );
    }),
  );

  let parseFailures = 0;
  let blockCount = 0;
  for (const chapter of ye04Book.chapters) {
    for (const block of chapter.blocks) {
      blockCount += 1;
      const parsed = contentBlockSchema.safeParse(block);
      if (!parsed.success) {
        parseFailures += 1;
        console.error(
          `  block failed Zod: chapter ${chapter.order} type=${block.type}: ${parsed.error.message.slice(0, 200)}`,
        );
      }
    }
  }
  check("all blocks parse through the Zod contentBlockSchema", parseFailures === 0, `${blockCount} blocks`);
  check(
    "every chapter begins with heading/objectives or paragraph (no dangling front matter)",
    ye04Book.chapters.every((c) => {
      const first = c.blocks[0];
      return ["heading", "paragraph", "learning_objectives"].includes(first.type);
    }),
  );

  if (failures > 0) {
    process.exit(1);
  }
  console.log("\nYE-04 seed local validation: ALL PASS");
}

main();
