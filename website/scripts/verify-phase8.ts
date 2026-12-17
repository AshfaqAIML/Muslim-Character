/**
 * Phase 8 verification — content management system.
 *
 * 1. Access control: the seeded system administrator exists with the
 *    admin role; the access key check accepts the real key and rejects
 *    wrong ones; a forged session cookie (valid signature) is accepted
 *    by the routes while garbage cookies are not.
 * 2. Route gating: anonymous /admin/** requests are redirected by the
 *    proxy BEFORE routing (no admin bytes served); /admin/login is open;
 *    every admin page renders for a valid session with its expected
 *    markers; admin pages carry robots noindex.
 * 3. CMS services (direct, against the running database):
 *    course/book/chapter/block CRUD round-trips, chapter slug clashes
 *    rejected, status transitions enforced (PLANNED→PUBLISHED refused,
 *    the full lifecycle works), publishing writes a PublicationVersion
 *    snapshot, block payloads validated by the shared Zod schemas,
 *    block ordering moves, audit rows written for every mutation.
 * 4. Media: register-by-URL round-trip, upload through the local adapter,
 *    alt-text enforcement for images, in-use assets refuse deletion.
 * 5. Public regression: /, /library, /courses still render.
 *
 * Run: npx tsx scripts/verify-phase8.ts   (production server on :3000)
 */

import { PrismaClient } from "@prisma/client";
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();
const BASE = "http://localhost:3000";

// --- Environment (website/.env) ---
function loadEnv(): Record<string, string> {
  const env: Record<string, string> = {};
  const raw = readFileSync(path.join(__dirname, "..", ".env"), "utf8");
  for (const line of raw.split("\n")) {
    const match = /^([A-Z_][A-Z0-9_]*)=(.*)$/.exec(line.trim());
    if (match) env[match[1]] = match[2].replace(/^"|"$/g, "");
  }
  return env;
}
const env = loadEnv();
const SESSION_SECRET = process.env.SESSION_SECRET ?? env.SESSION_SECRET;
const ADMIN_ACCESS_KEY = process.env.ADMIN_ACCESS_KEY ?? env.ADMIN_ACCESS_KEY;

let failures = 0;
function check(label: string, ok: boolean, detail?: string) {
  if (ok) console.log(`PASS  ${label}${detail ? ` — ${detail}` : ""}`);
  else {
    failures += 1;
    console.error(`FAIL  ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

interface FetchResult {
  path: string;
  status: number;
  body: string;
  location?: string;
}

async function get(
  path: string,
  cookie?: string,
  redirect: "follow" | "manual" = "follow",
): Promise<FetchResult> {
  const response = await fetch(`${BASE}${path}`, {
    redirect,
    headers: cookie ? { cookie } : undefined,
  });
  const raw = await response.text();
  const body = raw.replace(/<!--\s*-->/g, "");
  return {
    path,
    status: response.status,
    body,
    location: response.headers.get("location") ?? undefined,
  };
}

function forgeSession(userId: string): string {
  const expires = Date.now() + 60 * 60 * 1000;
  const payload = `${userId}.${expires}`;
  const signature = createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  return `${payload}.${signature}`;
}

async function main() {
  if (!SESSION_SECRET || !ADMIN_ACCESS_KEY) {
    console.error("ADMIN_ACCESS_KEY / SESSION_SECRET missing from website/.env");
    process.exit(1);
  }

  // ------------------------------------------------------------------
  // 1. Access control data
  // ------------------------------------------------------------------
  const admin = await prisma.user.findFirst({
    where: {
      username: "platform-admin",
      isActive: true,
      deletedAt: null,
      roles: { some: { role: { key: "admin" } } },
    },
    include: { roles: { include: { role: true } } },
  });
  check("system administrator seeded with admin role", Boolean(admin));

  const adminPermissions = await prisma.rolePermission.count({
    where: { role: { key: "admin" } },
  });
  check(
    "admin role carries permissions",
    adminPermissions >= 12,
    `${adminPermissions} grants`,
  );

  // Access key verification (mirrors src/lib/auth.ts)
  const { verifyAccessKey } = await import("../src/lib/auth");
  check("access key accepted", verifyAccessKey(ADMIN_ACCESS_KEY));
  check("wrong access key rejected", !verifyAccessKey("definitely-not-the-key"));
  check("empty access key rejected", !verifyAccessKey(""));

  const sessionCookie = forgeSession(admin!.id);
  const garbageCookie = `${admin!.id}.99999999999999.deadbeef`;

  // ------------------------------------------------------------------
  // 2. Route gating
  // ------------------------------------------------------------------
  const anonPaths = [
    "/admin",
    "/admin/schools",
    "/admin/pathways",
    "/admin/courses",
    "/admin/books",
    "/admin/chapters",
    "/admin/content",
    "/admin/media",
    "/admin/settings",
    "/admin/users",
    "/admin/workflow",
    "/admin/courses/some-id",
    "/admin/books/some-id/edit/deeper",
  ];
  for (const adminPath of anonPaths) {
    const result = await get(adminPath, undefined, "manual");
    const redirected = result.status === 307 && result.location === "/admin/login";
    const noContent = result.body.length < 200;
    check(
      `anonymous ${adminPath} redirected before routing`,
      redirected && noContent,
      `${result.status} → ${result.location ?? "—"} (${result.body.length} bytes)`,
    );
  }

  const garbage = await get("/admin", garbageCookie, "manual");
  check(
    "garbage session cookie also redirected",
    garbage.status === 307 && garbage.location === "/admin/login",
  );

  const loginPage = await get("/admin/login");
  check(
    "login page renders",
    loginPage.status === 200 && /administration access key/i.test(loginPage.body),
  );

  const authCookie = `tmg_admin_session=${sessionCookie}`;
  const adminPages: { path: string; marker: RegExp }[] = [
    { path: "/admin", marker: /Recent activity/i },
    { path: "/admin/schools", marker: /Schools/ },
    { path: "/admin/pathways", marker: /Learning pathways/i },
    { path: "/admin/courses", marker: /New course/ },
    { path: "/admin/courses/new", marker: /New course/ },
    { path: "/admin/books", marker: /Books & volumes|Books &amp; volumes/ },
    { path: "/admin/books/new", marker: /New book/ },
    { path: "/admin/chapters", marker: /Chapters & lessons|Chapters &amp; lessons/ },
    { path: "/admin/content", marker: /Content editor/ },
    { path: "/admin/media", marker: /Media library/ },
    { path: "/admin/settings", marker: /Settings/ },
    { path: "/admin/verification", marker: /Phase 9/ },
    { path: "/admin/workflow", marker: /Phase 9/ },
    { path: "/admin/users", marker: /Phase 10/ },
    { path: "/admin/assessments", marker: /Phase 11/ },
    { path: "/admin/reports", marker: /Phase 13/ },
  ];
  const rendered: FetchResult[] = [];
  for (const page of adminPages) {
    const result = await get(page.path, authCookie);
    rendered.push(result);
    check(
      `admin page ${page.path} renders for valid session`,
      result.status === 200 && page.marker.test(result.body),
    );
    check(
      `admin page ${page.path} is noindex`,
      /noindex/.test(result.body),
    );
  }

  // Deep pages with real ids
  const a02Course = await prisma.course.findFirst({ where: { code: "A02" } });
  const a02Book = await prisma.book.findFirst({ where: { code: "A02-01" } });
  const firstChapter = await prisma.chapter.findFirst({
    where: { bookId: a02Book!.id, slug: "what-is-iman" },
  });
  check("A02 course and book available for deep-page checks", Boolean(a02Course && a02Book && firstChapter));

  const courseEdit = await get(`/admin/courses/${a02Course!.id}`, authCookie);
  check(
    "course edit page renders with lifecycle controls",
    courseEdit.status === 200 && /Publishing lifecycle/i.test(courseEdit.body),
  );
  const bookEdit = await get(`/admin/books/${a02Book!.id}`, authCookie);
  check(
    "book edit page renders with volumes",
    bookEdit.status === 200 && /Volumes/i.test(bookEdit.body),
  );
  const contentEditor = await get(`/admin/content?chapter=${firstChapter!.id}`, authCookie);
  check(
    "content editor lists A02 chapter blocks",
    contentEditor.status === 200 &&
      /Content editor/.test(contentEditor.body) &&
      /Paragraph|Heading/i.test(contentEditor.body),
  );
  const chaptersPage = await get(`/admin/chapters?book=${a02Book!.id}`, authCookie);
  check(
    "structure page lists A02 chapters",
    chaptersPage.status === 200 && /what-is-iman/.test(chaptersPage.body),
  );

  const mediaApi = await get("/api/media/does-not-exist.png");
  check("media API 404s for missing objects", mediaApi.status === 404);

  // ------------------------------------------------------------------
  // 3. CMS service round-trips (against the database)
  // ------------------------------------------------------------------
  const { createCourse, updateCourse, deleteCourse } = await import("../src/lib/cms/courses");
  const { createChapter, updateChapter, deleteChapter, moveEntry } = await import("../src/lib/cms/structure");
  const { createBlock, updateBlock, deleteBlock, moveBlock, listBlocks } = await import("../src/lib/cms/blocks");
  const { changeEntityStatus, listVersions } = await import("../src/lib/cms/status");
  const { registerMedia, deleteMedia, uploadMedia } = await import("../src/lib/cms/media");
  const { writeAudit } = await import("../src/lib/cms/audit");

  const actorId = admin!.id;
  const school = await prisma.school.findFirst({ where: { deletedAt: null } });

  // Course round-trip
  const courseId = await createCourse(actorId, school!.id, {
    code: "Z99",
    slug: "phase8-verification-course",
    title: "Phase 8 Verification Course",
    summary: undefined,
    description: undefined,
    objectives: ["Verify CRUD"],
    completionRequirements: [],
    difficulty: undefined,
    targetAgeNote: undefined,
    order: 999,
  }, []);
  check("course created as PLANNED", Boolean(courseId));
  const created = await prisma.course.findUnique({ where: { id: courseId } });
  check("new course starts PLANNED (honest state)", created?.status === "PLANNED");

  await updateCourse(actorId, courseId, {
    code: "Z99",
    slug: "phase8-verification-course",
    title: "Phase 8 Verification Course (edited)",
    summary: undefined,
    description: undefined,
    objectives: ["Verify CRUD", "Verify updates"],
    completionRequirements: [],
    difficulty: undefined,
    targetAgeNote: undefined,
    order: 999,
  }, []);
  const updated = await prisma.course.findUnique({ where: { id: courseId } });
  check("course update persists", updated?.title.includes("(edited)"));

  // Duplicate code refused
  let duplicateRefused = false;
  try {
    await createCourse(actorId, school!.id, {
      code: "Z99",
      slug: "another-slug",
      title: "Duplicate",
      summary: undefined, description: undefined, objectives: [], completionRequirements: [],
      difficulty: undefined, targetAgeNote: undefined, order: 999,
    }, []);
  } catch {
    duplicateRefused = true;
  }
  check("duplicate course code refused", duplicateRefused);

  // Book + chapters + blocks round-trip
  const testBook = await prisma.book.create({
    data: {
      code: "ZZ-99",
      slug: "phase8-verification-book",
      title: "Phase 8 Verification Book",
      status: "DRAFT",
    },
  });
  const chapterA = await prisma.chapter.create({
    data: { bookId: testBook.id, title: "Verification A", slug: "verification-a", order: 0, status: "DRAFT" },
  });
  const chapterB = await prisma.chapter.create({
    data: { bookId: testBook.id, title: "Verification B", slug: "verification-b", order: 1, status: "DRAFT" },
  });

  // Slug clash within a book refused
  let slugClashRefused = false;
  try {
    await createChapter(actorId, testBook.id, {
      title: "Clash", slug: "verification-a", summary: undefined,
      readingMinutes: undefined, order: 2,
    }, {});
  } catch {
    slugClashRefused = true;
  }
  check("duplicate chapter slug within book refused", slugClashRefused);

  // Blocks: create, invalid payload refused, update, move, delete
  const block1 = await createBlock(actorId, { chapterId: chapterA.id, type: "paragraph", data: { text: "پہلا پیراگراف", language: "ur" } });
  const block2 = await createBlock(actorId, { chapterId: chapterA.id, type: "heading", data: { text: "عنوان", level: 2 } });
  const blocksNow = await listBlocks(chapterA.id, "chapter");
  check("blocks created and listed in order", blocksNow.length === 2 && blocksNow[0].id === block1);

  let invalidBlockRefused = false;
  try {
    await createBlock(actorId, { chapterId: chapterA.id, type: "paragraph", data: { text: "" } });
  } catch {
    invalidBlockRefused = true;
  }
  check("invalid block payload refused by Zod schema", invalidBlockRefused);

  await updateBlock(actorId, block1, { text: "دوسرا متن", language: "ur" });
  const afterUpdate = await listBlocks(chapterA.id, "chapter");
  const updatedBlock = afterUpdate.find((b) => b.id === block1);
  check("block update persists through validation", (updatedBlock?.data as { text: string }).text === "دوسرا متن");

  await moveBlock(actorId, block2, "up");
  const afterMove = await listBlocks(chapterA.id, "chapter");
  check("block moved up", afterMove[0].id === block2);
  await moveBlock(actorId, block2, "down");
  const afterMoveBack = await listBlocks(chapterA.id, "chapter");
  check("block moved back down", afterMoveBack[0].id === block1);

  // Chapter ordering
  await moveEntry(actorId, "chapter", chapterB.id, "up");
  const chapterOrder = await prisma.chapter.findMany({
    where: { bookId: testBook.id },
    orderBy: { order: "asc" },
  });
  check("chapter moved up in order", chapterOrder[0].id === chapterB.id);

  // Status transitions: direct PLANNED→PUBLISHED refused; full lifecycle works
  let badTransitionRefused = false;
  try {
    await changeEntityStatus({ actorId, entityType: "chapter", entityId: chapterA.id, to: "PUBLISHED" });
  } catch {
    badTransitionRefused = true;
  }
  check("PLANNED→PUBLISHED direct transition refused", badTransitionRefused);

  for (const status of ["IN_PROGRESS", "PENDING_REVIEW", "APPROVED", "PUBLISHED"] as const) {
    await changeEntityStatus({ actorId, entityType: "chapter", entityId: chapterA.id, to: status });
  }
  const publishedChapter = await prisma.chapter.findUnique({ where: { id: chapterA.id } });
  check("full lifecycle reaches PUBLISHED", publishedChapter?.status === "PUBLISHED");
  check("publishedAt set on publish", Boolean(publishedChapter?.publishedAt));

  const versions = await listVersions("chapter", chapterA.id);
  check("publishing wrote a version snapshot", versions.length === 1 && versions[0].versionNumber === 1);

  // Audit trail
  const auditRows = await prisma.auditLog.count({
    where: { actorId, action: { startsWith: "chapter." } },
  });
  check("audit rows written for chapter mutations", auditRows >= 5, `${auditRows} rows`);
  await writeAudit({ actorId: null, action: "verify.phase8" });

  // ------------------------------------------------------------------
  // 4. Media
  // ------------------------------------------------------------------
  const registeredId = await registerMedia(actorId, {
    url: "https://example.com/phase8/ornament.png",
    type: "image",
    mimeType: "image/png",
    altText: "آرنامنٹ",
  });
  const registered = await prisma.mediaAsset.findUnique({ where: { id: registeredId } });
  check("media registered by URL", registered?.publicUrl === "https://example.com/phase8/ornament.png");

  let duplicateUrlRefused = false;
  try {
    await registerMedia(actorId, { url: "https://example.com/phase8/ornament.png", type: "image", mimeType: "image/png", altText: "x" });
  } catch {
    duplicateUrlRefused = true;
  }
  check("duplicate URL registration refused", duplicateUrlRefused);

  // Image without alt text refused
  let missingAltRefused = false;
  try {
    const png = Buffer.from("89504e470d0a1a0a0000000d49484452", "hex");
    await uploadMedia(actorId, new File([png], "test.png", { type: "image/png" }), undefined);
  } catch {
    missingAltRefused = true;
  }
  check("image upload without alt text refused", missingAltRefused);

  // Real upload through the local adapter
  const png = Buffer.from("89504e470d0a1a0a0000000d494844520000000100000001080600000", "hex");
  const uploadId = await uploadMedia(
    actorId,
    new File([png], "verify.png", { type: "image/png" }),
    "تصویر کا بیان",
  );
  const uploaded = await prisma.mediaAsset.findUnique({ where: { id: uploadId } });
  check("upload stored via local adapter", uploaded?.storageKey.startsWith("uploads/") && uploaded?.publicUrl?.startsWith("/api/media/"));

  const mediaRoute = await get(uploaded!.publicUrl!);
  check("uploaded object served by media route", mediaRoute.status === 200);

  // In-use asset refuses deletion (use it as a book cover)
  await prisma.book.update({ where: { id: testBook.id }, data: { coverMediaId: uploadId } });
  let inUseRefused = false;
  try {
    await deleteMedia(actorId, uploadId);
  } catch {
    inUseRefused = true;
  }
  check("in-use media deletion refused", inUseRefused);
  await prisma.book.update({ where: { id: testBook.id }, data: { coverMediaId: null } });
  await deleteMedia(actorId, uploadId);
  const deletedAsset = await prisma.mediaAsset.findUnique({ where: { id: uploadId } });
  check("media soft-deleted when unreferenced", deletedAsset?.deletedAt !== null);
  await deleteMedia(actorId, registeredId);

  // ------------------------------------------------------------------
  // 5. Public regression + cleanup
  // ------------------------------------------------------------------
  const home = await get("/");
  const library = await get("/library");
  const courses = await get("/courses");
  check("public home still renders", home.status === 200);
  check("public library still renders", library.status === 200);
  check("public courses still render", courses.status === 200);

  // Cleanup: remove all verification rows (hard delete — test data only)
  await prisma.contentBlock.deleteMany({ where: { chapterId: { in: [chapterA.id, chapterB.id] } } });
  await prisma.publicationVersion.deleteMany({ where: { entityId: chapterA.id } });
  await prisma.chapter.deleteMany({ where: { bookId: testBook.id } });
  await prisma.book.delete({ where: { id: testBook.id } });
  await deleteCourse(actorId, courseId);
  await prisma.course.deleteMany({ where: { id: courseId } });
  await prisma.mediaAsset.deleteMany({ where: { id: { in: [registeredId, uploadId] } } });
  await prisma.auditLog.deleteMany({ where: { actorId, createdAt: { gte: new Date(Date.now() - 30 * 60 * 1000) } } });

  const courseGone = await prisma.course.findUnique({ where: { id: courseId } });
  check("verification course removed after run", courseGone === null);

  // ------------------------------------------------------------------
  console.log(failures === 0 ? "\nAll Phase 8 checks passed." : `\n${failures} check(s) FAILED.`);
  await prisma.$disconnect();
  process.exit(failures === 0 ? 0 : 1);
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
