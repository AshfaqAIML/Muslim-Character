/**
 * Seed script — The Muslim Generation (Phase 3)
 *
 * Policy (Prompt 3): "Do not generate fictional educational content to fill
 * the database. Use only clearly labelled sample records for initial
 * development."
 *
 * What this seeds:
 *   - Structural data from the project blueprint: the programme, five
 *     schools (A–E), five learning pathways, the demonstration course
 *     A01 — Knowing Allah and book YE-01 (title from the blueprint).
 *   - System data: languages (ur, ar, en), the seven roles and a starter
 *     permission set. This is platform structure, not educational content.
 *
 * What this deliberately does NOT seed: chapters, lessons, content blocks,
 * Quran/Hadith references, users, assessments — those are created through
 * the CMS and authentication flows in later phases.
 *
 * The script is idempotent (upsert by unique key).
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const BLUEPRINT_NOTE =
  "Seeded from the project blueprint — replace or extend through the CMS.";

async function main() {
  // ------------------------------------------------------------------
  // Languages
  // ------------------------------------------------------------------
  await prisma.language.upsert({
    where: { id: "ur" },
    update: {},
    create: {
      id: "ur",
      name: "Urdu",
      nameNative: "اردو",
      direction: "rtl",
      isActive: true,
      order: 1,
    },
  });
  await prisma.language.upsert({
    where: { id: "ar" },
    update: {},
    create: {
      id: "ar",
      name: "Arabic",
      nameNative: "العربية",
      direction: "rtl",
      isActive: true,
      order: 2,
    },
  });
  await prisma.language.upsert({
    where: { id: "en" },
    update: {},
    create: {
      id: "en",
      name: "English",
      nameNative: "English",
      direction: "ltr",
      isActive: true,
      order: 3,
    },
  });

  // ------------------------------------------------------------------
  // Programme
  // ------------------------------------------------------------------
  const programme = await prisma.programme.upsert({
    where: { slug: "the-muslim-generation" },
    update: {},
    create: {
      slug: "the-muslim-generation",
      title: "The Muslim Generation — Complete Educational Programme",
      description: BLUEPRINT_NOTE,
      order: 1,
      status: "PUBLISHED",
    },
  });

  // ------------------------------------------------------------------
  // Schools A–E (names from the project blueprint)
  // ------------------------------------------------------------------
  const schoolData = [
    { code: "A", slug: "foundations", title: "Foundations of Islam and Muslim Identity", order: 1 },
    { code: "B", slug: "character-spirituality", title: "Character, Spirituality and Personal Development", order: 2 },
    { code: "C", slug: "family-relationships", title: "Muslim Family and Relationships", order: 3 },
    { code: "D", slug: "modern-world", title: "Islam and the Modern World", order: 4 },
    { code: "E", slug: "civilisation-leadership", title: "Islamic Civilisation, Leadership and the Future", order: 5 },
  ];
  for (const s of schoolData) {
    await prisma.school.upsert({
      where: { slug: s.slug },
      update: {},
      create: {
        programmeId: programme.id,
        code: s.code,
        slug: s.slug,
        title: s.title,
        focus: s.title,
        order: s.order,
        status: "PUBLISHED",
      },
    });
  }

  // ------------------------------------------------------------------
  // Learning pathways (names and ages from the project blueprint)
  // ------------------------------------------------------------------
  const pathwayData = [
    { slug: "young-explorers", code: "YE", title: "Young Explorers", ageMin: 7, ageMax: 10, order: 1 },
    { slug: "growing-muslims", code: "GM", title: "Growing Muslims", ageMin: 11, ageMax: 13, order: 2 },
    { slug: "muslim-teens", code: "MT", title: "Muslim Teens", ageMin: 14, ageMax: 17, order: 3 },
    { slug: "young-adults", code: "YA", title: "Young Adult Muslims", ageMin: 18, ageMax: 24, order: 4 },
    { slug: "adult-family", code: "AF", title: "Adult and Family Education", ageMin: null, ageMax: null, order: 5 },
  ];
  for (const p of pathwayData) {
    await prisma.learningPathway.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        code: p.code,
        title: p.title,
        ageMin: p.ageMin,
        ageMax: p.ageMax,
        order: p.order,
        status: "PUBLISHED",
      },
    });
  }

  // ------------------------------------------------------------------
  // Demonstration course A01 and book YE-01 (from the project blueprint)
  // ------------------------------------------------------------------
  const schoolA = await prisma.school.findUniqueOrThrow({ where: { code: "A" } });
  const youngExplorers = await prisma.learningPathway.findUniqueOrThrow({
    where: { code: "YE" },
  });

  const course = await prisma.course.upsert({
    where: { code: "A01" },
    update: { status: "PLANNED" },
    create: {
      schoolId: schoolA.id,
      code: "A01",
      slug: "a01-knowing-allah",
      title: "Knowing Allah",
      summary: `Demonstration course seeded from the project blueprint. ${BLUEPRINT_NOTE}`,
      difficulty: "beginner",
      primaryLanguageId: "ur",
      targetAgeNote: "7–10",
      order: 1,
      status: "PLANNED",
    },
  });

  await prisma.coursePathway.upsert({
    where: {
      courseId_pathwayId: {
        courseId: course.id,
        pathwayId: youngExplorers.id,
      },
    },
    update: {},
    create: { courseId: course.id, pathwayId: youngExplorers.id },
  });

  await prisma.book.upsert({
    where: { code: "YE-01" },
    update: {},
    create: {
      code: "YE-01",
      slug: "ye-01",
      title: "میرا پہلا سفر: اللہ تعالیٰ کی معرفت",
      summary: `Initial demonstration book seeded from the project blueprint; content will be added progressively through the CMS. ${BLUEPRINT_NOTE}`,
      courseId: course.id,
      pathwayId: youngExplorers.id,
      order: 1,
      status: "PLANNED",
    },
  });

  // ------------------------------------------------------------------
  // System roles and starter permissions
  // ------------------------------------------------------------------
  const roleData = [
    { key: "student", name: "Student", description: "Learns through published content" },
    { key: "guardian", name: "Guardian", description: "Oversees linked children's learning" },
    { key: "teacher", name: "Teacher", description: "Manages classes and learning resources" },
    { key: "author", name: "Author", description: "Creates and edits drafts in the CMS" },
    { key: "scholar", name: "Scholar / Reviewer", description: "Verifies religious content before publication" },
    { key: "editor", name: "Editor", description: "Organises the catalogue and publishes approved content" },
    { key: "admin", name: "Administrator", description: "Full platform administration" },
  ];
  for (const r of roleData) {
    await prisma.role.upsert({
      where: { key: r.key },
      update: {},
      create: { ...r, isSystem: true, order: roleData.indexOf(r) + 1 },
    });
  }

  const permissionData: Array<{ key: string; description: string; roles: string[] }> = [
    { key: "learn.access", description: "Access published learning content and record progress", roles: ["student"] },
    { key: "progress.read.children", description: "Read progress of linked children", roles: ["guardian"] },
    { key: "class.manage", description: "Manage classes and assignments as a teacher", roles: ["teacher"] },
    { key: "resources.manage", description: "Manage learning resources", roles: ["teacher", "author", "editor"] },
    { key: "content.create", description: "Create drafts and planned entries in the CMS", roles: ["author", "editor", "admin"] },
    { key: "content.edit.own", description: "Edit own draft content", roles: ["author", "editor", "admin"] },
    { key: "content.edit.any", description: "Edit any content in the CMS", roles: ["editor", "admin"] },
    { key: "content.read.drafts", description: "Read draft and in-review content", roles: ["author", "scholar", "editor", "admin"] },
    { key: "review.approve", description: "Approve content after scholarly review", roles: ["scholar", "admin"] },
    { key: "review.verify", description: "Verify religious source references", roles: ["scholar", "admin"] },
    { key: "content.publish", description: "Publish approved content", roles: ["editor", "admin"] },
    { key: "media.upload", description: "Upload media assets", roles: ["author", "editor", "admin", "teacher"] },
    { key: "media.manage", description: "Manage the media library", roles: ["editor", "admin"] },
    { key: "users.manage", description: "Manage users, roles and guardian links", roles: ["admin"] },
    { key: "settings.manage", description: "Manage platform settings", roles: ["admin"] },
    { key: "admin.access", description: "Access the administration area", roles: ["admin"] },
  ];
  for (const p of permissionData) {
    const permission = await prisma.permission.upsert({
      where: { key: p.key },
      update: {},
      create: { key: p.key, description: p.description, isSystem: true },
    });
    for (const roleKey of p.roles) {
      const role = await prisma.role.findUniqueOrThrow({ where: { key: roleKey } });
      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: { roleId: role.id, permissionId: permission.id },
        },
        update: {},
        create: { roleId: role.id, permissionId: permission.id },
      });
    }
  }

  // Summary
  const counts = {
    languages: await prisma.language.count(),
    programmes: await prisma.programme.count(),
    schools: await prisma.school.count(),
    pathways: await prisma.learningPathway.count(),
    courses: await prisma.course.count(),
    books: await prisma.book.count(),
    roles: await prisma.role.count(),
    permissions: await prisma.permission.count(),
    rolePermissions: await prisma.rolePermission.count(),
  };
  console.log("Seed complete:", JSON.stringify(counts));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
