/**
 * Phase 3 smoke test — verifies the service layer against the seeded
 * database. Run with: npx tsx scripts/verify-phase3.ts
 *
 * Checks (each prints PASS/FAIL; exits non-zero on failure):
 *   1. listSchools returns the five blueprint schools in order
 *   2. getSchoolBySlug('foundations') resolves School A with its courses
 *   3. listPathways returns the five blueprint pathways
 *   4. listCourses finds the demonstration course A01
 *   5. getCourseBySlug resolves A01 with school, pathway and book YE-01
 *   6. listBooks finds YE-01 with the Urdu title from the blueprint
 *   7. Block validation: valid payloads parse; invalid ones throw
 *   8. Status transition rules behave as documented
 */
import { listSchools, getSchoolBySlug, listPathways, listCourses, getCourseBySlug, courseView } from "../src/lib/catalogue";
import { listBooks, getBookBySlug } from "../src/lib/library";
import { parseBlockData, serializeBlockData, isBlockType } from "../src/lib/validation/blocks";
import { canTransition, parseStringList, serializeStringList } from "../src/lib/validation/common";

let failures = 0;

function check(name: string, condition: boolean, detail?: string) {
  if (condition) {
    console.log(`PASS  ${name}`);
  } else {
    failures += 1;
    console.error(`FAIL  ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

async function main() {
  // 1. Schools
  const schools = await listSchools();
  check("five schools seeded", schools.length === 5, `got ${schools.length}`);
  check(
    "school codes A–E in order",
    schools.map((s) => s.code).join("") === "ABCDE",
  );

  // 2. School by slug
  const foundations = await getSchoolBySlug("foundations");
  check("school by slug resolves", foundations?.code === "A");
  check(
    "school A lists the demonstration course",
    foundations?.courses.some((c) => c.code === "A01") === true,
  );

  // 3. Pathways
  const pathways = await listPathways();
  check("five pathways seeded", pathways.length === 5, `got ${pathways.length}`);
  const ye = pathways.find((p) => p.code === "YE");
  check("Young Explorers ages 7–10", ye?.ageMin === 7 && ye?.ageMax === 10);
  const af = pathways.find((p) => p.code === "AF");
  check("Adult pathway has no age bounds", af?.ageMin == null && af?.ageMax == null);

  // 4. Courses
  const courses = await listCourses();
  check("catalogue lists course A01", courses.some((c) => c.code === "A01"));

  // 5. Course detail
  const a01 = await getCourseBySlug("a01-knowing-allah");
  check("course by slug resolves", a01?.code === "A01");
  check("course linked to School A", a01?.school.code === "A");
  check(
    "course linked to Young Explorers",
    courseView(a01!).pathwayList.some((p) => p.code === "YE"),
  );
  check(
    "course carries book YE-01 (planned entry visible)",
    a01?.books.some((b) => b.code === "YE-01") === true,
  );

  // 6. Books
  const books = await listBooks();
  check("library lists book YE-01", books.some((b) => b.code === "YE-01"));
  const ye01 = await getBookBySlug("ye-01");
  check(
    "book carries the blueprint Urdu title",
    ye01?.title === "میرا پہلا سفر: اللہ تعالیٰ کی معرفت",
  );
  check("book is an IN_PROGRESS public draft", ye01?.status === "IN_PROGRESS");

  // 7. Block validation
  check("isBlockType accepts heading", isBlockType("heading"));
  check("isBlockType rejects bogus", !isBlockType("bogus_type"));
  const headingJson = serializeBlockData("heading", { text: "سبق ایک", level: 2 });
  const parsed = parseBlockData("heading", headingJson) as { text: string };
  check("heading payload round-trips", parsed.text === "سبق ایک");
  let threw = false;
  try {
    parseBlockData("quran_quotation", JSON.stringify({ note: "missing reference id" }));
  } catch {
    threw = true;
  }
  check("invalid quran_quotation payload throws", threw);
  threw = false;
  try {
    parseBlockData("unknown", "{}");
  } catch {
    threw = true;
  }
  check("unknown block type throws", threw);
  const vocab = serializeBlockData("vocabulary", {
    items: [{ term: "توحید", meaning: "اللہ کی وحدانیت" }],
  });
  check(
    "vocabulary payload round-trips",
    (parseBlockData("vocabulary", vocab) as { items: Array<{ term: string }> }).items[0].term === "توحید",
  );

  // 8. Status transitions
  check("PENDING_REVIEW → APPROVED allowed", canTransition("PENDING_REVIEW", "APPROVED"));
  check("PUBLISHED → DRAFT forbidden", !canTransition("PUBLISHED", "DRAFT"));
  check("APPROVED → PUBLISHED allowed", canTransition("APPROVED", "PUBLISHED"));
  check("PLANNED → DRAFT allowed", canTransition("PLANNED", "DRAFT"));

  // JSON list helpers
  const list = serializeStringList(["پہلا نکتہ", "دوسرا نکتہ"]);
  check(
    "string list round-trips",
    parseStringList(list).length === 2,
  );
  check("parseStringList tolerates null", parseStringList(null).length === 0);

  console.log(
    failures === 0
      ? "\nAll Phase 3 smoke checks passed."
      : `\n${failures} check(s) FAILED.`,
  );
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
