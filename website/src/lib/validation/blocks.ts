/**
 * Content block architecture — the 20 block types (Prompt 3).
 *
 * Blocks are stored as rows in ContentBlock with a `type` discriminator and
 * a `data` column holding a serialized JSON payload. Each payload shape is
 * defined here with Zod and validated on read and write. Religious text
 * blocks point at canonical reference rows (QuranReference / HadithReference)
 * so citations are reusable and verifiable.
 *
 * Language-tagged fields inside payloads follow the platform language
 * policy: Urdu is primary, Arabic for original texts, English supplementary.
 */
import { z } from "zod";
import { cuidSchema, slugSchema } from "./common";

export const BLOCK_TYPES = [
  "heading",
  "paragraph",
  "arabic_text",
  "urdu_translation",
  "english_translation",
  "quran_quotation",
  "hadith_quotation",
  "reference_citation",
  "image",
  "video_embed",
  "audio",
  "table",
  "vocabulary",
  "learning_objectives",
  "example",
  "activity",
  "reflection",
  "quiz",
  "downloadable_resource",
  "teacher_note",
] as const;

export type BlockType = (typeof BLOCK_TYPES)[number];

// ---------------------------------------------------------------------------
// Per-type data schemas
// ---------------------------------------------------------------------------

const headingData = z.object({
  text: z.string().min(1).max(300),
  /** 2 | 3 | 4 heading level within the chapter body */
  level: z.union([z.literal(2), z.literal(3), z.literal(4)]).default(2),
  /** Optional anchor id for internal links (kebab-case) */
  anchorId: slugSchema.optional(),
});

const paragraphData = z.object({
  /** Paragraph text in the content's primary language (usually Urdu) */
  text: z.string().min(1).max(20_000),
  /** Explicit language tag of `text`, e.g. "ur" | "en" */
  language: z.string().min(2).max(5).default("ur"),
  /** Override direction when it differs from the language default */
  dir: z.enum(["rtl", "ltr"]).optional(),
});

/** Standalone Arabic passage that is not Quran/Hadith (du'a, poetry, terms). */
const arabicTextData = z.object({
  text: z.string().min(1).max(20_000),
  /** Optional inline transliteration */
  transliteration: z.string().max(20_000).optional(),
  /** Optional short source note (e.g. "Du'a after salah") */
  contextNote: z.string().max(1_000).optional(),
});

/** Urdu translation paired with a preceding arabic_text block. */
const urduTranslationData = z.object({
  text: z.string().min(1).max(20_000),
});

/** English translation paired with a preceding arabic_text block. */
const englishTranslationData = z.object({
  text: z.string().min(1).max(20_000),
});

/** Quranic quotation — the text and citation live in QuranReference. */
const quranQuotationData = z.object({
  quranReferenceId: cuidSchema,
  /** Optional author commentary under the quotation */
  note: z.string().max(5_000).optional(),
});

/** Hadith quotation — the text and citation live in HadithReference. */
const hadithQuotationData = z.object({
  hadithReferenceId: cuidSchema,
  note: z.string().max(5_000).optional(),
});

/** Bibliographic citation (SourceReference row or inline citation text). */
const referenceCitationData = z.object({
  sourceReferenceId: cuidSchema.optional(),
  /** Inline citation used when no SourceReference row exists */
  citationText: z.string().max(1_000).optional(),
}).refine(
  (d) => Boolean(d.sourceReferenceId ?? d.citationText),
  { message: "Either sourceReferenceId or citationText is required" },
);

const imageData = z.object({
  /** Existing CMS-uploaded media asset. */
  mediaAssetId: cuidSchema.optional(),
  /** Approved HTTPS source for a credited external or repository-hosted image. */
  url: z.string().url().refine((value) => {
    const parsed = new URL(value);
    return parsed.protocol === "https:" &&
      ["upload.wikimedia.org", "raw.githubusercontent.com"].includes(parsed.hostname);
  }, "Image URLs must use an approved HTTPS image host").optional(),
  /** Accessible description for screen readers and unavailable-image fallback. */
  alt: z.string().min(1).max(500).default("تعلیمی تصویر"),
  caption: z.string().max(500).optional(),
  /** start | center | end alignment within the column */
  align: z.enum(["start", "center", "end"]).default("center"),
}).refine((data) => Boolean(data.mediaAssetId ?? data.url), {
  message: "Either mediaAssetId or an approved image URL is required",
});

const videoEmbedData = z.object({
  /** Either an uploaded asset or an external embed URL (validated URL) */
  mediaAssetId: cuidSchema.optional(),
  url: z.string().url().optional(),
  caption: z.string().max(500).optional(),
}).refine((d) => Boolean(d.mediaAssetId ?? d.url), {
  message: "Either mediaAssetId or url is required",
});

const audioData = z.object({
  mediaAssetId: cuidSchema,
  /** Transcript in the content language, when available */
  transcript: z.string().max(20_000).optional(),
  caption: z.string().max(500).optional(),
});

const tableData = z.object({
  caption: z.string().max(500).optional(),
  headers: z.array(z.string().min(1)).min(1).max(20),
  rows: z.array(z.array(z.string()).min(1).max(20)).min(1).max(500),
  dir: z.enum(["rtl", "ltr"]).default("rtl"),
});

const vocabularyData = z.object({
  items: z
    .array(
      z.object({
        term: z.string().min(1).max(300),
        /** Arabic term text when the term is Arabic script */
        termArabic: z.string().max(300).optional(),
        meaning: z.string().min(1).max(1_000),
        example: z.string().max(1_000).optional(),
      }),
    )
    .min(1)
    .max(100),
});

const learningObjectivesData = z.object({
  items: z.array(z.string().min(1).max(500)).min(1).max(50),
});

const exampleData = z.object({
  title: z.string().max(300).optional(),
  text: z.string().min(1).max(20_000),
});

const activityData = z.object({
  title: z.string().min(1).max(300),
  instructions: z.string().min(1).max(20_000),
  materials: z.array(z.string().max(300)).max(20).default([]),
  expectedOutcome: z.string().max(2_000).optional(),
});

const reflectionData = z.object({
  prompt: z.string().min(1).max(5_000),
  hint: z.string().max(2_000).optional(),
});

/** Embeds an Assessment (quiz) at this position in the chapter. */
const quizData = z.object({
  assessmentId: cuidSchema,
  /** Optional intro line shown above the embedded quiz */
  intro: z.string().max(500).optional(),
});

const downloadableResourceData = z.object({
  learningResourceId: cuidSchema,
  note: z.string().max(500).optional(),
});

const teacherNoteData = z.object({
  text: z.string().min(1).max(20_000),
  /** teacher notes may also be shared with guardians */
  visibleTo: z.enum(["teacher", "teacher_and_guardian"]).default("teacher"),
});

// ---------------------------------------------------------------------------
// Discriminated union of all block payloads
// ---------------------------------------------------------------------------

export const contentBlockDataSchemas = {
  heading: headingData,
  paragraph: paragraphData,
  arabic_text: arabicTextData,
  urdu_translation: urduTranslationData,
  english_translation: englishTranslationData,
  quran_quotation: quranQuotationData,
  hadith_quotation: hadithQuotationData,
  reference_citation: referenceCitationData,
  image: imageData,
  video_embed: videoEmbedData,
  audio: audioData,
  table: tableData,
  vocabulary: vocabularyData,
  learning_objectives: learningObjectivesData,
  example: exampleData,
  activity: activityData,
  reflection: reflectionData,
  quiz: quizData,
  downloadable_resource: downloadableResourceData,
  teacher_note: teacherNoteData,
} as const;

/** A fully validated block: type + parsed data. */
export type ContentBlockPayload = {
  [K in BlockType]: { type: K; data: z.infer<(typeof contentBlockDataSchemas)[K]> };
}[BlockType];

export const contentBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("heading"), data: headingData }),
  z.object({ type: z.literal("paragraph"), data: paragraphData }),
  z.object({ type: z.literal("arabic_text"), data: arabicTextData }),
  z.object({ type: z.literal("urdu_translation"), data: urduTranslationData }),
  z.object({ type: z.literal("english_translation"), data: englishTranslationData }),
  z.object({ type: z.literal("quran_quotation"), data: quranQuotationData }),
  z.object({ type: z.literal("hadith_quotation"), data: hadithQuotationData }),
  z.object({ type: z.literal("reference_citation"), data: referenceCitationData }),
  z.object({ type: z.literal("image"), data: imageData }),
  z.object({ type: z.literal("video_embed"), data: videoEmbedData }),
  z.object({ type: z.literal("audio"), data: audioData }),
  z.object({ type: z.literal("table"), data: tableData }),
  z.object({ type: z.literal("vocabulary"), data: vocabularyData }),
  z.object({ type: z.literal("learning_objectives"), data: learningObjectivesData }),
  z.object({ type: z.literal("example"), data: exampleData }),
  z.object({ type: z.literal("activity"), data: activityData }),
  z.object({ type: z.literal("reflection"), data: reflectionData }),
  z.object({ type: z.literal("quiz"), data: quizData }),
  z.object({ type: z.literal("downloadable_resource"), data: downloadableResourceData }),
  z.object({ type: z.literal("teacher_note"), data: teacherNoteData }),
]);

// ---------------------------------------------------------------------------
// Serialization helpers (ContentBlock.data column)
// ---------------------------------------------------------------------------

export class BlockValidationError extends Error {
  constructor(
    message: string,
    public readonly blockType?: string,
  ) {
    super(message);
    this.name = "BlockValidationError";
  }
}

/** Parse and validate a stored block payload. Throws BlockValidationError. */
export function parseBlockData(type: string, data: string): ContentBlockPayload["data"] {
  if (!BLOCK_TYPES.includes(type as BlockType)) {
    throw new BlockValidationError(`Unknown block type: ${type}`, type);
  }
  let raw: unknown;
  try {
    raw = JSON.parse(data);
  } catch {
    throw new BlockValidationError(`Block data is not valid JSON (type: ${type})`, type);
  }
  const schema = contentBlockDataSchemas[type as BlockType];
  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new BlockValidationError(
      `Invalid block payload for type ${type}: ${result.error.issues
        .map((i) => `${i.path.join(".") || "(root)"}: ${i.message}`)
        .join("; ")}`,
      type,
    );
  }
  return result.data;
}

/** Validate and serialize a block payload for storage. */
export function serializeBlockData(type: BlockType, data: unknown): string {
  const schema = contentBlockDataSchemas[type];
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new BlockValidationError(
      `Invalid block payload for type ${type}: ${result.error.issues
        .map((i) => `${i.path.join(".") || "(root)"}: ${i.message}`)
        .join("; ")}`,
      type,
    );
  }
  return JSON.stringify(result.data);
}

/** Type guard for block type strings (e.g. from request input). */
export function isBlockType(value: string): value is BlockType {
  return BLOCK_TYPES.includes(value as BlockType);
}
