/**
 * Planned-catalogue verification — placeholder integrity for the full
 * planned-books scope seeded from the approved planning documents.
 *
 * Verifies (database only; no server required):
 *   1. Structure: 36 courses (all PLANNED), 95 books (91 PLANNED
 *      placeholders + 4 IN_PROGRESS public drafts), 541 chapters
 *      (499 PLANNED placeholder/outline rows + 30 DRAFT manuscript
 *      chapters).
 *   2. Placeholder purity: no planned book carries content blocks,
 *      lessons or publishedAt; every planned chapter is PLANNED with no
 *      blocks and no reading time; planned books own no Volume rows.
 *   3. Fidelity to the seed data: per-book chapter counts, orders,
 *      titles and slugs match prisma/seed-data/planned-books.ts exactly.
 *   4. Linkage: every planned book with a courseCode/pathwayCode is
 *      linked to the right Course/LearningPathway rows; YE-03 (the
 *      CAT-03 manuscript sync) is IN_PROGRESS, linked to A07 (documented
 *      working crosswalk) and the YE pathway, with chapters 1–6 as
 *      DRAFT manuscript rows and chapters 7–12 as PLANNED outline rows.
 *   5. Uniqueness: book codes, book slugs and (bookId, chapter order)
 *      pairs are unique; chapter slugs unique within each book.
 *   6. Freeze-rule safety: re-seeding does not alter statuses (asserted
 *      by the idempotent counters the seed prints — here we assert the
 *      resulting state only).
 *
 * Run: npx tsx scripts/verify-planned-catalogue.ts
 */

import { PrismaClient } from "@prisma/client";
import { plannedBooks } from "../prisma/seed-data/planned-books";
import { a02Book } from "../prisma/seed-data/a02-book";
import { ye01Book } from "../prisma/seed-data/ye01-book";
import { ye03Book } from "../prisma/seed-data/ye03-book";
import { ye04Book } from "../prisma/seed-data/ye04-book";

const prisma = new PrismaClient();

let failures = 0;
function check(label: string, ok: boolean, detail?: string) {
  if (ok) {
    console.log(`PASS  ${label}${detail ? ` — ${detail}` : ""}`);
  } else {
    failures += 1;
    console.error(`FAIL  ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

async function main() {
  // ---- 1. Structure ---------------------------------------------------
  const courseCount = await prisma.course.count();
  check("36 courses seeded", courseCount === 36, `count=${courseCount}`);

  const courses = await prisma.course.findMany({ select: { code: true, status: true } });
  const nonPlannedCourses = courses.filter((c) => c.status !== "PLANNED");
  check(
    "all 36 courses are PLANNED catalogue entries",
    nonPlannedCourses.length === 0,
    nonPlannedCourses.map((c) => c.code).join(", ") || "none beyond PLANNED",
  );

  const bookCount = await prisma.book.count();
  check(
    "95 books (4 manuscripts + 91 planned placeholders)",
    bookCount === 4 + plannedBooks.length,
    `count=${bookCount}, expected=${4 + plannedBooks.length}`,
  );

  const books = await prisma.book.findMany({
    include: {
      course: { select: { code: true } },
      pathway: { select: { code: true } },
      volumes: true,
      chapters: { include: { blocks: { select: { id: true } }, lessons: true } },
    },
  });
  const byCode = new Map(books.map((b) => [b.code, b]));
  const plannedRows = books.filter((b) => b.status === "PLANNED");
  const draftRows = books.filter((b) => b.status === "IN_PROGRESS");
  check(
    "exactly 91 PLANNED books",
    plannedRows.length === plannedBooks.length && plannedRows.length === 91,
    `planned=${plannedRows.length}`,
  );
  check(
    "the four manuscripts remain IN_PROGRESS public drafts",
    draftRows.length === 4 &&
      ["A02-01", "YE-01", "YE-03", "YE-04"].every(
        (code) => byCode.get(code)?.status === "IN_PROGRESS",
      ),
    draftRows.map((b) => b.code).join(", "),
  );

  const chapterCount = await prisma.chapter.count();
  const expectedChapters =
    plannedBooks.reduce((sum, b) => sum + b.chapters.length, 0) +
    a02Book.chapters.length +
    ye01Book.chapters.length +
    ye03Book.chapters.length +
    ye04Book.chapters.length;
  check(
    `chapter total matches seed data (${expectedChapters})`,
    chapterCount === expectedChapters,
    `count=${chapterCount}`,
  );

  // ---- 2. Placeholder purity ------------------------------------------
  const impureBooks = plannedRows.filter(
    (b) =>
      b.volumes.length > 0 ||
      b.publishedAt !== null ||
      b.chapters.some((c) => c.blocks.length > 0 || c.lessons.length > 0),
  );
  check(
    "planned books carry no volumes, blocks, lessons or publishedAt",
    impureBooks.length === 0,
    impureBooks.map((b) => b.code).join(", ") || "pure placeholders",
  );

  const impureChapters = plannedRows.flatMap((b) =>
    b.chapters.filter(
      (c) =>
        c.status !== "PLANNED" ||
        c.blocks.length > 0 ||
        c.readingMinutes !== null ||
        c.publishedAt !== null,
    ),
  );
  check(
    "every planned chapter is a pure PLANNED row",
    impureChapters.length === 0,
    impureChapters.length ? `${impureChapters.length} impure rows` : "pure",
  );

  // ---- 3. Fidelity to the seed data ------------------------------------
  let mismatches: string[] = [];
  for (const entry of plannedBooks) {
    const row = byCode.get(entry.code);
    if (!row) {
      mismatches.push(`${entry.code}: missing`);
      continue;
    }
    if (row.slug !== entry.slug) mismatches.push(`${entry.code}: slug ${row.slug} != ${entry.slug}`);
    if (row.title !== entry.title) mismatches.push(`${entry.code}: title mismatch`);
    if (row.chapters.length !== entry.chapters.length) {
      mismatches.push(`${entry.code}: ${row.chapters.length} chapters != ${entry.chapters.length}`);
      continue;
    }
    const ordered = [...row.chapters].sort((a, b) => a.order - b.order);
    for (let i = 0; i < entry.chapters.length; i += 1) {
      const actual = ordered[i];
      const expected = entry.chapters[i];
      if (actual.order !== expected.order || actual.slug !== expected.slug || actual.title !== expected.title) {
        mismatches.push(
          `${entry.code} ch${expected.order}: "${actual.slug}"/"${actual.title}" != "${expected.slug}"/"${expected.title}"`,
        );
      }
    }
  }
  check(
    "every planned book matches the seed data (chapters, orders, slugs, titles)",
    mismatches.length === 0,
    mismatches.slice(0, 5).join("; ") || "exact",
  );

  // ---- 4. Linkage -------------------------------------------------------
  mismatches = [];
  for (const entry of plannedBooks) {
    const row = byCode.get(entry.code);
    if (!row) continue;
    const expectedCourse = entry.courseCode ?? null;
    const actualCourse = row.course?.code ?? null;
    if (actualCourse !== expectedCourse) {
      mismatches.push(`${entry.code}: course ${actualCourse} != ${expectedCourse}`);
    }
    const expectedPathway = entry.pathwayCode ?? null;
    const actualPathway = row.pathway?.code ?? null;
    if (actualPathway !== expectedPathway) {
      mismatches.push(`${entry.code}: pathway ${actualPathway} != ${expectedPathway}`);
    }
  }
  check(
    "course and pathway links match the planning documents",
    mismatches.length === 0,
    mismatches.slice(0, 5).join("; ") || "all correct",
  );

  // ---- 4b. YE-03 — the CAT-03 manuscript sync ----------------------------
  const ye03 = byCode.get("YE-03");
  const ye03Drafted = ye03Book.chapters.filter((c) => c.status === "DRAFT");
  const ye03Planned = ye03Book.chapters.filter((c) => c.status === "PLANNED");
  check(
    "YE-03: IN_PROGRESS public draft linked to A07 and the YE pathway",
    Boolean(
      ye03 &&
        ye03.status === "IN_PROGRESS" &&
        ye03.course?.code === "A07" &&
        ye03.pathway?.code === "YE",
    ),
    ye03 ? `status=${ye03.status}, course=${ye03.course?.code}, pathway=${ye03.pathway?.code}` : "missing",
  );
  check(
    `YE-03: ${ye03Drafted.length} drafted chapters carry blocks and reading time`,
    Boolean(
      ye03 &&
        ye03.chapters.filter((c) => c.status === "DRAFT").length === ye03Drafted.length &&
        ye03Drafted.every((seed) => {
          const row = ye03.chapters.find((c) => c.order === seed.order);
          return Boolean(
            row &&
              row.slug === seed.slug &&
              row.title === seed.title &&
              row.blocks.length === seed.blocks.length &&
              row.readingMinutes !== null,
          );
        }),
    ),
    ye03
      ? `drafted=${ye03.chapters.filter((c) => c.status === "DRAFT").length}, expected=${ye03Drafted.length}`
      : "missing",
  );
  check(
    `YE-03: ${ye03Planned.length} planned outline rows carry no blocks`, 
    Boolean(
      ye03 &&
        ye03.chapters.filter((c) => c.status === "PLANNED").length === ye03Planned.length &&
        ye03Planned.every((seed) => {
          const row = ye03.chapters.find((c) => c.order === seed.order);
          return Boolean(
            row &&
              row.slug === seed.slug &&
              row.title === seed.title &&
              row.blocks.length === 0 &&
              row.readingMinutes === null &&
              row.publishedAt === null,
          );
        }),
    ),
    ye03
      ? `planned=${ye03.chapters.filter((c) => c.status === "PLANNED").length}, expected=${ye03Planned.length}`
      : "missing",
  );
  check(
    "YE-03 planned placeholder retired from the planned-books catalogue",
    !plannedBooks.some((b) => b.code === "YE-03"),
  );

  // ---- 5. Uniqueness -----------------------------------------------------
  const codes = books.map((b) => b.code);
  check("book codes unique", new Set(codes).size === codes.length);
  const slugs = books.map((b) => b.slug);
  check("book slugs unique", new Set(slugs).size === slugs.length);
  const duplicateOrders = books.filter(
    (b) =>
      new Set(b.chapters.map((c) => c.order)).size !== b.chapters.length ||
      new Set(b.chapters.map((c) => c.slug)).size !== b.chapters.map((c) => c.slug).length,
  );
  check(
    "chapter orders and slugs unique within every book",
    duplicateOrders.length === 0,
    duplicateOrders.map((b) => b.code).join(", ") || "unique",
  );

  // ---- Scope summary -----------------------------------------------------
  const coreCount = plannedBooks.filter((b) => !b.pathwayCode).length;
  const pathwayCount = plannedBooks.filter((b) => b.pathwayCode).length;
  const plannedChapterTotal = plannedBooks.reduce((sum, b) => sum + b.chapters.length, 0);
  console.log(
    `\nScope: ${coreCount} core-textbook placeholders, ${pathwayCount} pathway editions, ` +
      `${plannedChapterTotal} planned chapter rows, ${books.length} books total.`,
  );

  if (failures > 0) {
    console.error(`\n${failures} check(s) FAILED`);
    process.exitCode = 1;
  } else {
    console.log("\nAll planned-catalogue checks passed.");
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
