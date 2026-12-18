/**
 * Seed script — The Muslim Generation (Phases 3–6)
 *
 * Policy (Prompt 3): "Do not generate fictional educational content to fill
 * the database. Use only clearly labelled sample records for initial
 * development."
 *
 * What this seeds:
 *   - Structural data from the project blueprint: the programme, five
 *     schools (A–E), five learning pathways.
 *   - The full 36-course catalogue as PLANNED entries, extracted verbatim
 *     from the preserved Master Curriculum Catalogue v1.0 (Prompt 3
 *     response) with course-to-pathway mappings from Part XIII of the
 *     preserved age-based pathways document (Prompt 4 response). See
 *     prisma/seed-data/catalogue.ts and scripts/extract-catalogue-seed.py.
 *   - The YE-01 book: all twelve chapters as DRAFT content blocks
 *     converted verbatim from the owner's first-pass Urdu-first editorial
 *     rewrites (prisma/seed-data/ye01-book.ts, scripts/
 *     extract-ye01-book-seed.py) under the same public-draft reading rule
 *     as A02-01 (progress-status/00-project-foundation/decisions/0003-public-draft-reading.md).
 *   - The A02-01 book: chapters 1–9 as DRAFT content blocks converted
 *     verbatim from the preserved A02 editorial manuscripts, plus the
 *     planned chapters 10–12 from the approved catalogue sequence. See
 *     prisma/seed-data/a02-book.ts, scripts/extract-book-seed.py and the
 *     public-draft reading decision (progress-status/00-project-foundation/decisions/0003-public-draft-reading.md).
 *   - The YE-03 book (CAT-03 manuscript sync): all twelve chapters as
 *     DRAFT content blocks converted verbatim from the Urdu manuscripts.
 *     Markdown images become validated image blocks with alt text and
 *     captions; their source/licence credits are kept in the textbook asset
 *     register. Separate answer keys remain teacher material. See
 *     prisma/seed-data/ye03-book.ts and scripts/extract-ye03-book-seed.py.
 *   - The planned-books catalogue: PLANNED placeholder rows for every
 *     title in the approved planning documents (progress-status/02-books-and-learning-content/books/README.md v1.0) —
 *     35 core-textbook placeholders and 57 pathway editions, with
 *     chapter placeholders wherever an approved outline exists (the
 *     catalogue's per-course complete chapter lists). No lessons, blocks
 *     or religious content. See prisma/
 *     seed-data/planned-books.ts and scripts/extract-planned-books-seed.py.
 *   - System data: languages (ur, ar, en), the seven roles, a starter
 *     permission set and the system administrator identity that carries
 *     the admin role for the interim access-key sign-in (decision 0005).
 *     This is platform structure, not educational content.
 *
 * What this deliberately does NOT seed: lessons, Quran/Hadith reference
 * rows, real user accounts, assessments, learning resources — those are
 * created through the CMS and authentication flows in later phases.
 * (Chapter content is seeded for YE-01, A02-01 and YE-03 only, verbatim
 * from the preserved manuscripts.)
 *
 * The script is idempotent (upsert by unique key). Status fields are only
 * set on create, never on update, so reseeding can never revert a course
 * that the CMS has since moved through the publishing lifecycle.
 */
import { PrismaClient } from "@prisma/client";

import { catalogueCourses } from "./seed-data/catalogue";
import { a02Book } from "./seed-data/a02-book";
import { ye01Book } from "./seed-data/ye01-book";
import { ye03Book } from "./seed-data/ye03-book";
import { ye04Book } from "./seed-data/ye04-book";
import { plannedBooks } from "./seed-data/planned-books";
import { serializeStringList } from "../src/lib/validation/common";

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
  // Schools A–E (names from the project blueprint; focus lines and one-
  // sentence introductions are structural glosses of those names — they
  // describe the platform's own organisation, not educational content).
  // Applied idempotently via `update`; once the CMS manages these fields,
  // empty the update blocks so reseeding cannot clobber editorial changes.
  // ------------------------------------------------------------------
  const schoolData = [
    {
      code: "A",
      slug: "foundations",
      title: "Foundations of Islam and Muslim Identity",
      focus: "Faith, worship and a confident Muslim identity.",
      introduction:
        "The first school of the programme: the essential beliefs and practices of Islam, and what it means to grow up securely rooted in them.",
      order: 1,
    },
    {
      code: "B",
      slug: "character-spirituality",
      title: "Character, Spirituality and Personal Development",
      focus: "Akhlaq, spiritual growth and personal discipline.",
      introduction:
        "The school of the heart and habits: how knowledge shapes character, worship shapes the inner life, and discipline shapes daily conduct.",
      order: 2,
    },
    {
      code: "C",
      slug: "family-relationships",
      title: "Muslim Family and Relationships",
      focus: "Family life, relationships and responsibilities.",
      introduction:
        "The school of life together: the rights and courtesies of family, marriage, neighbours and community in Islam.",
      order: 3,
    },
    {
      code: "D",
      slug: "modern-world",
      title: "Islam and the Modern World",
      focus: "Living faithfully in contemporary society.",
      introduction:
        "The school of engaged life: how Muslims study, work, use technology and take part in society while keeping their faith intact.",
      order: 4,
    },
    {
      code: "E",
      slug: "civilisation-leadership",
      title: "Islamic Civilisation, Leadership and the Future",
      focus: "Heritage, leadership and service to society.",
      introduction:
        "The final school: the Islamic civilisational heritage, the meaning of leadership and service, and the contribution Muslims bring to the future.",
      order: 5,
    },
  ];
  for (const s of schoolData) {
    await prisma.school.upsert({
      where: { slug: s.slug },
      update: { focus: s.focus, introduction: s.introduction },
      create: {
        programmeId: programme.id,
        code: s.code,
        slug: s.slug,
        title: s.title,
        focus: s.focus,
        introduction: s.introduction,
        order: s.order,
        status: "PUBLISHED",
      },
    });
  }

  // ------------------------------------------------------------------
  // Learning pathways (names and ages from the project blueprint;
  // descriptions and guardian notes are structural glosses of the age
  // design — platform structure, not educational content).
  // ------------------------------------------------------------------
  const pathwayData = [
    {
      slug: "young-explorers",
      code: "YE",
      title: "Young Explorers",
      ageMin: 7,
      ageMax: 10,
      order: 1,
      description:
        "Gentle first steps into Islamic learning, designed for young children: short lessons, warm language and plenty of colour.",
      guardianNote:
        "Designed for guided learning with a parent or guardian nearby; young explorers are never left to wander the platform alone.",
    },
    {
      slug: "growing-muslims",
      code: "GM",
      title: "Growing Muslims",
      ageMin: 11,
      ageMax: 13,
      order: 2,
      description:
        "Structured learning that grows with curious young minds: longer lessons, real questions and steady progression.",
      guardianNote:
        "Guardians receive clear progress summaries, and there is no open child-to-child communication anywhere on the platform.",
    },
    {
      slug: "muslim-teens",
      code: "MT",
      title: "Muslim Teens",
      ageMin: 14,
      ageMax: 17,
      order: 3,
      description:
        "Deeper study and independent thinking for teens: the sources, the reasoning and the confidence to ask honest questions.",
      guardianNote:
        "Encourages independence while keeping guardians informed of progress.",
    },
    {
      slug: "young-adults",
      code: "YA",
      title: "Young Adult Muslims",
      ageMin: 18,
      ageMax: 24,
      order: 4,
      description:
        "Advanced study for young adults building their futures: rigorous texts, serious discussion and leadership foundations.",
      guardianNote: null,
    },
    {
      slug: "adult-family",
      code: "AF",
      title: "Adult and Family Education",
      ageMin: null,
      ageMax: null,
      order: 5,
      description:
        "Open learning for adults and families studying together — the same verified content, paced for grown-up life.",
      guardianNote: null,
    },
  ];
  for (const p of pathwayData) {
    await prisma.learningPathway.upsert({
      where: { slug: p.slug },
      update: { description: p.description, guardianNote: p.guardianNote },
      create: {
        slug: p.slug,
        code: p.code,
        title: p.title,
        description: p.description,
        guardianNote: p.guardianNote,
        ageMin: p.ageMin,
        ageMax: p.ageMax,
        order: p.order,
        status: "PUBLISHED",
      },
    });
  }

  // ------------------------------------------------------------------
  // The 36-course catalogue — PLANNED entries carrying the approved
  // structure from the Master Curriculum Catalogue v1.0 (Prompt 3
  // response) and the Prompt 4 course-to-pathway mapping. All courses are
  // Urdu-primary (the catalogue states Urdu is the primary language of
  // publication). No chapters, lessons or religious content is seeded.
  // ------------------------------------------------------------------
  const schoolByCode = new Map(
    (await prisma.school.findMany()).map((school) => [school.code, school]),
  );
  const pathwayBySlug = new Map(
    (await prisma.learningPathway.findMany()).map((pathway) => [pathway.slug, pathway]),
  );

  for (const entry of catalogueCourses) {
    const school = schoolByCode.get(entry.schoolCode);
    if (!school) {
      throw new Error(`Seed: school ${entry.schoolCode} not found for ${entry.code}`);
    }
    const course = await prisma.course.upsert({
      where: { code: entry.code },
      update: {
        title: entry.title,
        summary: entry.summary,
        description: entry.description,
        objectives: serializeStringList(entry.objectives),
        difficulty: entry.difficulty,
        targetAgeNote: entry.targetAgeNote,
        primaryLanguageId: entry.primaryLanguageId,
        order: entry.order,
      },
      create: {
        schoolId: school.id,
        code: entry.code,
        slug: entry.slug,
        title: entry.title,
        summary: entry.summary,
        description: entry.description,
        objectives: serializeStringList(entry.objectives),
        difficulty: entry.difficulty,
        primaryLanguageId: entry.primaryLanguageId,
        targetAgeNote: entry.targetAgeNote,
        order: entry.order,
        status: "PLANNED",
      },
    });

    for (const pathwaySlug of entry.pathwaySlugs) {
      const pathway = pathwayBySlug.get(pathwaySlug);
      if (!pathway) {
        throw new Error(`Seed: pathway ${pathwaySlug} not found for ${entry.code}`);
      }
      await prisma.coursePathway.upsert({
        where: {
          courseId_pathwayId: {
            courseId: course.id,
            pathwayId: pathway.id,
          },
        },
        update: {},
        create: { courseId: course.id, pathwayId: pathway.id },
      });
    }
  }

  // ------------------------------------------------------------------
  // YE-01 — My First Journey: Knowing Allah (public editorial draft)
  //
  // The owner's first drafting pass for all twelve Young Explorers
  // chapters is complete (editorial rewrites + separate answer keys;
  // answer keys are teacher material and stay out of the reader). All
  // twelve chapters enter as DRAFT content blocks converted verbatim by
  // scripts/extract-ye01-book-seed.py — the same manuscript-sync rules as
  // A02-01 (decision progress-status/00-project-foundation/decisions/0003-public-draft-reading.md):
  //
  //   - The seed SYNCS content (title, slug, summary, reading time,
  //     blocks) to the preserved manuscripts, so the owner's corrections
  //     reach the database.
  //   - STATUS is never written on existing rows except two one-way
  //     upgrades: the book PLANNED→IN_PROGRESS draft-reading upgrade and
  //     the chapter PLANNED→DRAFT placeholder upgrade. A book or chapter
  //     that has moved into review or publication is frozen entirely —
  //     review decisions always survive reseeding.
  // ------------------------------------------------------------------
  const courseA01 = await prisma.course.findUniqueOrThrow({
    where: { code: "A01" },
  });
  const youngExplorers = await prisma.learningPathway.findUniqueOrThrow({
    where: { code: "YE" },
  });

  const yeExisting = await prisma.book.findUnique({
    where: { code: ye01Book.code },
    select: { status: true },
  });
  const yeBookRow = await prisma.book.upsert({
    where: { code: ye01Book.code },
    update: {
      title: ye01Book.title,
      summary: ye01Book.summary,
      description: ye01Book.description,
      // One-way draft-reading upgrade: fires only while the book is still
      // PLANNED, so an editorial decision (review, publication, archive)
      // always wins over the seed.
      ...(yeExisting?.status === "PLANNED" ? { status: "IN_PROGRESS" as const } : {}),
    },
    create: {
      code: ye01Book.code,
      slug: ye01Book.slug,
      title: ye01Book.title,
      summary: ye01Book.summary,
      description: ye01Book.description,
      courseId: courseA01.id,
      pathwayId: youngExplorers.id,
      order: 1,
      status: "IN_PROGRESS",
    },
  });

  for (const chapter of ye01Book.chapters) {
    // 1. Exact slug match.
    let existing = await prisma.chapter.findFirst({
      where: { bookId: yeBookRow.id, slug: chapter.slug },
      include: { blocks: true },
    });
    // 2. Placeholder match by order (provisional slug yields to the
    //    manuscript's own when the placeholder upgrades).
    if (!existing) {
      existing = await prisma.chapter.findFirst({
        where: { bookId: yeBookRow.id, order: chapter.order, status: "PLANNED" },
        include: { blocks: true },
      });
    }

    // 3. Freeze rule: a chapter that has moved beyond DRAFT into review or
    //    publication is never touched by the seed.
    if (existing && !["PLANNED", "DRAFT"].includes(existing.status)) {
      continue;
    }

    // 4. Content sync to the manuscript (pre-CMS phase rule).
    const fields = {
      title: chapter.title,
      slug: chapter.slug,
      summary: chapter.summary,
      readingMinutes: chapter.readingMinutes,
      order: chapter.order,
    };

    let chapterId: string;
    if (!existing) {
      const created = await prisma.chapter.create({
        data: { bookId: yeBookRow.id, ...fields, status: "DRAFT" },
      });
      chapterId = created.id;
    } else {
      const upgraded = await prisma.chapter.update({
        where: { id: existing.id },
        data: {
          ...fields,
          ...(existing.status === "PLANNED" ? { status: "DRAFT" as const } : {}),
        },
      });
      chapterId = upgraded.id;
      if (existing.blocks.length > 0) {
        await prisma.contentBlock.deleteMany({ where: { chapterId } });
      }
    }

    if (chapter.blocks.length > 0) {
      await prisma.contentBlock.createMany({
        data: chapter.blocks.map((block, index) => ({
          chapterId,
          type: block.type,
          order: index + 1,
          data: JSON.stringify(block.data),
        })),
      });
    }
  }

  // ------------------------------------------------------------------
  // A02-01 — The Foundations of Iman (public editorial draft)
  //
  // All twelve chapters are the preserved editorial drafts (verbatim,
  // converted to content blocks by scripts/extract-book-seed.py — see
  // prisma/seed-data/a02-book.ts). The book is IN_PROGRESS: the reader
  // serves its DRAFT chapters with an honest editorial-draft banner
  // (decision progress-status/00-project-foundation/decisions/0003-public-draft-reading.md).
  //
  // While the CMS does not exist (pre-Phase 8), the preserved manuscript
  // is canonical: the seed SYNCS content (title, slug, summary, reading
  // time, blocks) to the manuscript, so corrections the owner makes to
  // the source reach the database. STATUS is never written on existing
  // rows except the PLANNED→DRAFT placeholder upgrade, and a chapter that
  // has moved into review or publication is frozen entirely — review
  // decisions always survive reseeding. When the CMS ships, this sync
  // rule is removed and content belongs to the CMS.
  // ------------------------------------------------------------------
  const courseA02 = await prisma.course.findUniqueOrThrow({
    where: { code: "A02" },
  });

  const a02BookRow = await prisma.book.upsert({
    where: { code: a02Book.code },
    update: {
      title: a02Book.title,
      summary: a02Book.summary,
      description: a02Book.description,
    },
    create: {
      code: a02Book.code,
      slug: a02Book.slug,
      title: a02Book.title,
      summary: a02Book.summary,
      description: a02Book.description,
      courseId: courseA02.id,
      pathwayId: null,
      order: 2,
      status: "IN_PROGRESS",
    },
  });

  let chaptersCreated = 0;
  let blocksCreated = 0;
  let chaptersSynced = 0;
  let chaptersFrozen = 0;
  for (const chapter of a02Book.chapters) {
    // 1. Exact slug match.
    let existing = await prisma.chapter.findFirst({
      where: { bookId: a02BookRow.id, slug: chapter.slug },
      include: { blocks: true },
    });
    // 2. Placeholder match by order (provisional slug yields to the
    //    manuscript's own when the placeholder upgrades).
    if (!existing) {
      existing = await prisma.chapter.findFirst({
        where: { bookId: a02BookRow.id, order: chapter.order, status: "PLANNED" },
        include: { blocks: true },
      });
    }

    // 3. Freeze rule: a chapter that has moved beyond DRAFT into review or
    //    publication is never touched by the seed — its content and status
    //    belong to the editorial workflow, not the manuscript sync.
    if (existing && !["PLANNED", "DRAFT"].includes(existing.status)) {
      chaptersFrozen += 1;
      continue;
    }

    // 4. Content sync (pre-CMS phase rule — decision 0003): while the CMS
    //    does not exist, the preserved manuscript is canonical, so the seed
    //    synchronises title/slug/summary/reading time and the blocks to the
    //    manuscript. STATUS is never written on existing rows except the
    //    PLANNED→DRAFT placeholder upgrade — review decisions always win.
    const fields = {
      title: chapter.title,
      slug: chapter.slug,
      summary: chapter.summary,
      readingMinutes: chapter.readingMinutes,
      order: chapter.order,
    };

    let chapterId: string;
    if (!existing) {
      const created = await prisma.chapter.create({
        data: { bookId: a02BookRow.id, ...fields, status: "DRAFT" },
      });
      chapterId = created.id;
      chaptersCreated += 1;
    } else {
      const upgraded = await prisma.chapter.update({
        where: { id: existing.id },
        data: {
          ...fields,
          ...(existing.status === "PLANNED" ? { status: "DRAFT" } : {}),
        },
      });
      chapterId = upgraded.id;
      chaptersSynced += 1;
      if (existing.blocks.length > 0) {
        await prisma.contentBlock.deleteMany({ where: { chapterId } });
      }
    }

    if (chapter.blocks.length > 0) {
      await prisma.contentBlock.createMany({
        data: chapter.blocks.map((block, index) => ({
          chapterId,
          type: block.type,
          order: index + 1,
          data: JSON.stringify(block.data),
        })),
      });
      blocksCreated += chapter.blocks.length;
    }
  }

  // ------------------------------------------------------------------
  // YE-03 — My Beloved Prophet Muhammad ﷺ (public editorial draft, partial)
  //
  // The owner's first drafting pass covers Chapters 1–6 (editorial
  // rewrites + separate answer keys; answer keys are teacher material
  // and stay out of the reader). The drafted chapters enter as DRAFT
  // content blocks converted verbatim by scripts/extract-ye03-book-seed.py
  // — the same manuscript-sync rules as YE-01 and A02-01 (decision
  // progress-status/00-project-foundation/decisions/0003-public-draft-reading.md):
  //
  //   - The seed SYNCS content (title, slug, summary, reading time,
  //     blocks) to the preserved manuscripts, so the owner's corrections
  //     reach the database.
  //   - STATUS is never written on existing rows except two one-way
  //     upgrades: the book PLANNED→IN_PROGRESS draft-reading upgrade and
  //     the chapter PLANNED→DRAFT placeholder upgrade. A book or chapter
  //     that has moved into review or publication is frozen entirely —
  //     review decisions always survive reseeding.
  //
  // Chapters 7–12 are seeded as PLANNED outline rows from the approved
  // twelve-chapter TOC (the former planned-books placeholder rows,
  // matched and upgraded in place by order). When the owner drafts
  // further chapters, regenerating the seed data promotes them the same
  // way. Course mapping follows the documented working crosswalk to A07
  // (Seerah and Shama'il); the pathway placement is Young Explorers.
  // ------------------------------------------------------------------
  const courseA07 = await prisma.course.findUniqueOrThrow({
    where: { code: "A07" },
  });

  const ye03Existing = await prisma.book.findUnique({
    where: { code: ye03Book.code },
    select: { status: true },
  });
  const ye03BookRow = await prisma.book.upsert({
    where: { code: ye03Book.code },
    update: {
      title: ye03Book.title,
      summary: ye03Book.summary,
      description: ye03Book.description,
      // One-way draft-reading upgrade: fires only while the book is still
      // PLANNED, so an editorial decision (review, publication, archive)
      // always wins over the seed.
      ...(ye03Existing?.status === "PLANNED" ? { status: "IN_PROGRESS" as const } : {}),
    },
    create: {
      code: ye03Book.code,
      slug: ye03Book.slug,
      title: ye03Book.title,
      summary: ye03Book.summary,
      description: ye03Book.description,
      courseId: courseA07.id,
      pathwayId: youngExplorers.id,
      order: 101,
      status: "IN_PROGRESS",
    },
  });

  let ye03ChaptersCreated = 0;
  let ye03ChaptersSynced = 0;
  let ye03ChaptersFrozen = 0;
  let ye03BlocksCreated = 0;
  let ye03PlannedRows = 0;
  for (const chapter of ye03Book.chapters) {
    // 1. Exact slug match.
    let existing = await prisma.chapter.findFirst({
      where: { bookId: ye03BookRow.id, slug: chapter.slug },
      include: { blocks: true },
    });
    // 2. Placeholder match by order (the provisional TOC slug yields to
    //    the manuscript's own when the placeholder upgrades).
    if (!existing) {
      existing = await prisma.chapter.findFirst({
        where: { bookId: ye03BookRow.id, order: chapter.order },
        include: { blocks: true },
      });
    }

    // 3. Freeze rule: a chapter that has moved beyond DRAFT into review
    //    or publication is never touched by the seed.
    if (existing && !["PLANNED", "DRAFT"].includes(existing.status)) {
      ye03ChaptersFrozen += 1;
      continue;
    }

    // 4. Content sync to the manuscript (pre-CMS phase rule). Status is
    //    never written on existing rows except the PLANNED→DRAFT
    //    placeholder upgrade for a drafted chapter — never a downgrade.
    const fields = {
      title: chapter.title,
      slug: chapter.slug,
      summary: chapter.summary,
      readingMinutes: chapter.readingMinutes,
      order: chapter.order,
    };

    let chapterId: string;
    if (!existing) {
      const created = await prisma.chapter.create({
        data: { bookId: ye03BookRow.id, ...fields, status: chapter.status },
      });
      chapterId = created.id;
      if (chapter.status === "DRAFT") {
        ye03ChaptersCreated += 1;
      } else {
        ye03PlannedRows += 1;
      }
    } else {
      const upgraded = await prisma.chapter.update({
        where: { id: existing.id },
        data: {
          ...fields,
          ...(existing.status === "PLANNED" && chapter.status === "DRAFT"
            ? { status: "DRAFT" as const }
            : {}),
        },
      });
      chapterId = upgraded.id;
      ye03ChaptersSynced += 1;
      if (chapter.blocks.length > 0) {
        await prisma.contentBlock.deleteMany({ where: { chapterId } });
      }
    }

    if (chapter.blocks.length > 0) {
      await prisma.contentBlock.createMany({
        data: chapter.blocks.map((block, index) => ({
          chapterId,
          type: block.type,
          order: index + 1,
          data: JSON.stringify(block.data),
        })),
      });
      ye03BlocksCreated += chapter.blocks.length;
    }
  }

  // ------------------------------------------------------------------
  // YE-04 — Discovering Islam: My First Islamic Beliefs (public editorial
  // draft; CAT-04). The owner completed all twelve first-pass chapter
  // manuscripts with separate answer keys and original SVG teaching
  // visuals (courses/YE-04-DISCOVERING-ISLAM-MY-FIRST-ISLAMIC-BELIEFS/),
  // so the former bare planned-books placeholder — whose copy claimed
  // that no specification, manuscript or chapter outline exists yet — is
  // retired and all twelve chapters are seeded as DRAFT from the
  // manuscript (scripts/extract-ye04-book-seed.py). The reader serves
  // them with the honest editorial-draft banner (decision
  // progress-status/00-project-foundation/decisions/0003-public-draft-reading.md):
  // first-pass Urdu drafts, answer keys kept as teacher material,
  // printed-source collation and qualified scholarly review outstanding.
  //
  // Course mapping: A02 (The Foundations of Iman) child-level pathway
  // edition per the documented working crosswalk; Young Explorers, Year
  // One, Term Four. The same freeze rules as YE-03 apply: status is never
  // written on existing rows except the PLANNED→DRAFT upgrade, and a
  // chapter in review or publication is frozen.
  // ------------------------------------------------------------------
  const courseA02ForYe04 = await prisma.course.findUniqueOrThrow({
    where: { code: "A02" },
  });

  const ye04Existing = await prisma.book.findUnique({
    where: { code: ye04Book.code },
    select: { status: true },
  });
  const ye04BookRow = await prisma.book.upsert({
    where: { code: ye04Book.code },
    update: {
      title: ye04Book.title,
      summary: ye04Book.summary,
      description: ye04Book.description,
      // One-way draft-reading upgrade: fires only while the book is still
      // PLANNED, so an editorial decision always wins over the seed.
      ...(ye04Existing?.status === "PLANNED" ? { status: "IN_PROGRESS" as const } : {}),
    },
    create: {
      code: ye04Book.code,
      slug: ye04Book.slug,
      title: ye04Book.title,
      summary: ye04Book.summary,
      description: ye04Book.description,
      courseId: courseA02ForYe04.id,
      pathwayId: youngExplorers.id,
      order: 102,
      status: "IN_PROGRESS",
    },
  });

  let ye04ChaptersCreated = 0;
  let ye04ChaptersSynced = 0;
  let ye04ChaptersFrozen = 0;
  let ye04BlocksCreated = 0;
  for (const chapter of ye04Book.chapters) {
    // 1. Exact slug match.
    let existing = await prisma.chapter.findFirst({
      where: { bookId: ye04BookRow.id, slug: chapter.slug },
      include: { blocks: true },
    });
    // 2. Placeholder match by order (a provisional slug yields to the
    //    manuscript's own when a placeholder upgrades).
    if (!existing) {
      existing = await prisma.chapter.findFirst({
        where: { bookId: ye04BookRow.id, order: chapter.order },
        include: { blocks: true },
      });
    }

    // 3. Freeze rule: a chapter that has moved beyond DRAFT into review
    //    or publication is never touched by the seed.
    if (existing && !["PLANNED", "DRAFT"].includes(existing.status)) {
      ye04ChaptersFrozen += 1;
      continue;
    }

    // 4. Content sync to the manuscript (pre-CMS phase rule). Status is
    //    never written on existing rows except the PLANNED→DRAFT upgrade.
    const fields = {
      title: chapter.title,
      slug: chapter.slug,
      summary: chapter.summary,
      readingMinutes: chapter.readingMinutes,
      order: chapter.order,
    };

    let chapterId: string;
    if (!existing) {
      const created = await prisma.chapter.create({
        data: { bookId: ye04BookRow.id, ...fields, status: "DRAFT" },
      });
      chapterId = created.id;
      ye04ChaptersCreated += 1;
    } else {
      const upgraded = await prisma.chapter.update({
        where: { id: existing.id },
        data: {
          ...fields,
          ...(existing.status === "PLANNED" ? { status: "DRAFT" as const } : {}),
        },
      });
      chapterId = upgraded.id;
      ye04ChaptersSynced += 1;
      if (existing.blocks.length > 0) {
        await prisma.contentBlock.deleteMany({ where: { chapterId } });
      }
    }

    if (chapter.blocks.length > 0) {
      await prisma.contentBlock.createMany({
        data: chapter.blocks.map((block, index) => ({
          chapterId,
          type: block.type,
          order: index + 1,
          data: JSON.stringify(block.data),
        })),
      });
      ye04BlocksCreated += chapter.blocks.length;
    }
  }

  // ------------------------------------------------------------------
  // Planned-books catalogue — placeholders for every title in the
  // approved planning documents (progress-status/02-books-and-learning-content/books/README.md v1.0, the Books &
  // Manuscript Catalogue): 35 core-textbook placeholders (every parent
  // course except A02, whose real book exists) and 57 pathway editions
  // (every pathway title except YE-01 and YE-03, whose real books exist).
  //
  // Policy — "a planned title is not a manuscript" (progress-status/02-books-and-learning-content/books/README.md
  // section 8): every row below is a PLANNED catalogue entry. Chapters
  // are seeded ONLY where an approved outline exists: the Master
  // Curriculum Catalogue's per-course complete chapter lists. No lessons,
  // blocks or religious content are seeded; summaries and descriptions
  // are structural status notes.
  // See prisma/seed-data/planned-books.ts and scripts/
  // extract-planned-books-seed.py for the documented code conventions
  // (single-volume <COURSE>-01, multi-volume course-level <COURSE>,
  // pathway <PATHWAY-ID>).
  //
  // Freeze rules, mirroring the manuscript syncs above:
  //   - While a book is still PLANNED, the seed syncs its title, summary
  //     and description to the catalogue (the planning documents are
  //     canonical until the CMS owns the row).
  //   - A book that has left PLANNED (draft reading, review, publication)
  //     is skipped entirely — its fields, chapters and status belong to
  //     the editorial workflow.
  //   - Chapter rows are create-only. A placeholder whose provisional
  //     slug differs from the catalogue's current slug adopts the
  //     catalogue's slug and title while still PLANNED, so placeholder
  //     corrections reach the database. Real manuscript chapters match by
  //     order through the PLANNED→DRAFT upgrade in the sync sections and
  //     are never touched here.
  // ------------------------------------------------------------------
  const courseByCode = new Map(
    (await prisma.course.findMany({ select: { id: true, code: true } })).map(
      (course) => [course.code, course],
    ),
  );
  const pathwayByCode = new Map(
    (await prisma.learningPathway.findMany({ select: { id: true, code: true } })).map(
      (pathway) => [pathway.code, pathway],
    ),
  );

  let plannedBooksCreated = 0;
  let plannedBooksFrozen = 0;
  let plannedBooksSynced = 0;
  let plannedChaptersCreated = 0;
  let plannedChaptersAdopted = 0;
  for (const entry of plannedBooks) {
    const course = entry.courseCode ? courseByCode.get(entry.courseCode) : null;
    if (entry.courseCode && !course) {
      throw new Error(`Seed: course ${entry.courseCode} not found for ${entry.code}`);
    }
    const pathway = entry.pathwayCode ? pathwayByCode.get(entry.pathwayCode) : null;
    if (entry.pathwayCode && !pathway) {
      throw new Error(`Seed: pathway ${entry.pathwayCode} not found for ${entry.code}`);
    }

    const existingBook = await prisma.book.findUnique({
      where: { code: entry.code },
      select: { id: true, status: true },
    });

    let bookId: string;
    if (!existingBook) {
      const created = await prisma.book.create({
        data: {
          code: entry.code,
          slug: entry.slug,
          title: entry.title,
          summary: entry.summary,
          description: entry.description,
          courseId: course?.id ?? null,
          pathwayId: pathway?.id ?? null,
          order: entry.order,
          status: "PLANNED",
        },
      });
      bookId = created.id;
      plannedBooksCreated += 1;
    } else {
      bookId = existingBook.id;
      // Freeze: a book beyond PLANNED belongs to the editorial workflow.
      if (existingBook.status !== "PLANNED") {
        plannedBooksFrozen += 1;
        continue;
      }
      await prisma.book.update({
        where: { id: bookId },
        data: {
          title: entry.title,
          summary: entry.summary,
          description: entry.description,
          ...(course ? { courseId: course.id } : {}),
          ...(pathway ? { pathwayId: pathway.id } : {}),
          order: entry.order,
        },
      });
      plannedBooksSynced += 1;
    }

    for (const chapter of entry.chapters) {
      // 1. Exact slug match — the placeholder already follows the catalogue.
      const bySlug = await prisma.chapter.findFirst({
        where: { bookId, slug: chapter.slug },
        select: { id: true },
      });
      if (bySlug) continue;

      // 2. Order match — a provisional placeholder adopts the catalogue's
      //    current slug and title (placeholder correction). A chapter that
      //    has entered the editorial workflow is left untouched, and no
      //    duplicate order row is ever created.
      const byOrder = await prisma.chapter.findFirst({
        where: { bookId, order: chapter.order },
        select: { id: true, status: true },
      });
      if (byOrder) {
        if (byOrder.status === "PLANNED") {
          await prisma.chapter.update({
            where: { id: byOrder.id },
            data: { slug: chapter.slug, title: chapter.title },
          });
          plannedChaptersAdopted += 1;
        }
        continue;
      }

      // 3. New placeholder row.
      await prisma.chapter.create({
        data: {
          bookId,
          slug: chapter.slug,
          title: chapter.title,
          order: chapter.order,
          status: "PLANNED",
        },
      });
      plannedChaptersCreated += 1;
    }
  }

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

  // ------------------------------------------------------------------
  // System administrator (Phase 8 interim access, decision 0005)
  //
  // One system identity carries the admin role so the access-key sign-in
  // binds to a real user with real role permissions, and every CMS
  // change is auditable. The password hash is deliberately unusable —
  // credential sign-in arrives in Phase 10; until then the only way in
  // is the ADMIN_ACCESS_KEY. The grant is create-only, like all seeds.
  // ------------------------------------------------------------------
  const adminRole = await prisma.role.findUniqueOrThrow({ where: { key: "admin" } });
  const systemAdmin = await prisma.user.upsert({
    where: { username: "platform-admin" },
    update: {},
    create: {
      username: "platform-admin",
      email: null,
      // Never matches any credential — access is key-based until Phase 10.
      passwordHash: "!access-key-only",
      displayName: "Platform Administrator",
      isActive: true,
    },
  });
  const existingGrant = await prisma.userRole.findFirst({
    where: { userId: systemAdmin.id, roleId: adminRole.id },
  });
  if (!existingGrant) {
    await prisma.userRole.create({
      data: { userId: systemAdmin.id, roleId: adminRole.id },
    });
  }

  // Summary
  const counts = {
    languages: await prisma.language.count(),
    programmes: await prisma.programme.count(),
    schools: await prisma.school.count(),
    pathways: await prisma.learningPathway.count(),
    courses: await prisma.course.count(),
    coursePathways: await prisma.coursePathway.count(),
    books: await prisma.book.count(),
    chapters: await prisma.chapter.count(),
    contentBlocks: await prisma.contentBlock.count(),
    roles: await prisma.role.count(),
    permissions: await prisma.permission.count(),
    rolePermissions: await prisma.rolePermission.count(),
    seedChaptersCreated: chaptersCreated,
    seedChaptersSynced: chaptersSynced,
    seedChaptersFrozen: chaptersFrozen,
    seedBlocksCreated: blocksCreated,
    ye03ChaptersCreated,
    ye03ChaptersSynced,
    ye03ChaptersFrozen,
    ye03BlocksCreated,
    ye03PlannedRows,
    ye04ChaptersCreated,
    ye04ChaptersSynced,
    ye04ChaptersFrozen,
    ye04BlocksCreated,
    plannedBooksCreated,
    plannedBooksSynced,
    plannedBooksFrozen,
    plannedChaptersCreated,
    plannedChaptersAdopted,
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
