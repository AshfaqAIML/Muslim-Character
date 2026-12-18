/**
 * Block editor form specifications (Phase 8, decision
 * progress-status/00-project-foundation/decisions/0004-cms-block-editor.md).
 *
 * The editor is purpose-built and schema-driven: each block type gets a
 * guided form generated from this registry, while validation stays with
 * the Zod schemas in src/lib/validation/blocks.ts (the same schemas the
 * public reader parses with). The registry only describes presentation —
 * field order, labels, input kinds and direction hints for Urdu/Arabic.
 */
import type { BlockType } from "../validation/blocks";

export type FieldKind =
  | "text" // single-line input
  | "lines" // textarea, one list item per line
  | "textarea" // free multi-line text
  | "number"
  | "select" // enum choice
  | "url";

/** A field whose options come from a database table at render time. */
export type LookupKind = "media" | "quran" | "hadith" | "source" | "assessment" | "resource";

export interface BlockFieldSpec {
  name: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  /** Text direction hint for Urdu/Arabic inputs. */
  dir?: "rtl" | "ltr";
  /** Placeholder shown in the input. */
  placeholder?: string;
  /** Short help text under the label. */
  help?: string;
  /** Select options for enum fields. */
  options?: { value: string; label: string }[];
  /** Populate options from a database lookup (media library, references). */
  lookup?: LookupKind;
  /** Lookup restricted to this asset type. */
  lookupType?: "image" | "audio" | "video" | "document";
  /** Show only when another field has this value (simple dependency). */
  showWhen?: { field: string; notEquals?: string };
  rows?: number;
}

export interface BlockFormSpec {
  type: BlockType;
  label: string;
  description: string;
  fields: BlockFieldSpec[];
  /** Custom editor component for nested structures. */
  custom?: "table" | "vocabulary";
}

const LANGUAGE_OPTIONS = [
  { value: "ur", label: "Urdu" },
  { value: "en", label: "English" },
  { value: "ar", label: "Arabic" },
];

const REFERENCES_HELP =
  "Registered references appear once the verification workflow (Phase 9) builds the register.";

export const BLOCK_FORM_SPECS: Record<BlockType, BlockFormSpec> = {
  heading: {
    type: "heading",
    label: "Heading",
    description: "Section heading inside the chapter body.",
    fields: [
      { name: "text", label: "Heading text", kind: "text", required: true, dir: "rtl", placeholder: "عنوان" },
      {
        name: "level",
        label: "Level",
        kind: "select",
        options: [
          { value: "2", label: "Heading 2" },
          { value: "3", label: "Heading 3" },
          { value: "4", label: "Heading 4" },
        ],
      },
      { name: "anchorId", label: "Anchor id (optional)", kind: "text", placeholder: "section-anchor" },
    ],
  },
  paragraph: {
    type: "paragraph",
    label: "Paragraph",
    description: "Body paragraph in the content's primary language (usually Urdu).",
    fields: [
      {
        name: "text",
        label: "Text",
        kind: "textarea",
        required: true,
        dir: "rtl",
        rows: 6,
        placeholder: "یہاں متن لکھیں…",
      },
      { name: "language", label: "Language", kind: "select", options: LANGUAGE_OPTIONS, help: "Defaults to Urdu." },
      { name: "dir", label: "Direction override", kind: "select", options: [
        { value: "", label: "Language default" },
        { value: "rtl", label: "Right to left" },
        { value: "ltr", label: "Left to right" },
      ] },
    ],
  },
  arabic_text: {
    type: "arabic_text",
    label: "Arabic passage",
    description: "Standalone Arabic text (du'a, poetry, terms) — not Quran or Hadith.",
    fields: [
      { name: "text", label: "Arabic text", kind: "textarea", required: true, dir: "rtl", rows: 4, placeholder: "النص العربي…" },
      { name: "transliteration", label: "Transliteration (optional)", kind: "textarea", rows: 2, dir: "ltr" },
      { name: "contextNote", label: "Context note (optional)", kind: "text", dir: "rtl" },
    ],
  },
  urdu_translation: {
    type: "urdu_translation",
    label: "Urdu translation",
    description: "Urdu translation paired with a preceding Arabic passage block.",
    fields: [
      { name: "text", label: "Urdu translation", kind: "textarea", required: true, dir: "rtl", rows: 4 },
    ],
  },
  english_translation: {
    type: "english_translation",
    label: "English translation",
    description: "English translation paired with a preceding Arabic passage block.",
    fields: [
      { name: "text", label: "English translation", kind: "textarea", required: true, dir: "ltr", rows: 4 },
    ],
  },
  quran_quotation: {
    type: "quran_quotation",
    label: "Quran quotation",
    description: "Quotation from the Quran register (text and citation live in the reference row).",
    fields: [
      { name: "quranReferenceId", label: "Quran reference", kind: "select", lookup: "quran", required: true, help: REFERENCES_HELP },
      { name: "note", label: "Commentary under the quotation (optional)", kind: "textarea", dir: "rtl", rows: 3 },
    ],
  },
  hadith_quotation: {
    type: "hadith_quotation",
    label: "Hadith quotation",
    description: "Quotation from the Hadith register (text and citation live in the reference row).",
    fields: [
      { name: "hadithReferenceId", label: "Hadith reference", kind: "select", lookup: "hadith", required: true, help: REFERENCES_HELP },
      { name: "note", label: "Commentary under the quotation (optional)", kind: "textarea", dir: "rtl", rows: 3 },
    ],
  },
  reference_citation: {
    type: "reference_citation",
    label: "Source citation",
    description: "Bibliographic citation — a registered source or inline citation text.",
    fields: [
      { name: "sourceReferenceId", label: "Registered source (optional)", kind: "select", lookup: "source", help: REFERENCES_HELP },
      {
        name: "citationText",
        label: "Inline citation text",
        kind: "text",
        dir: "rtl",
        placeholder: "کتاب: مصنف، جلد، صفحہ",
        help: "Required when no registered source is chosen.",
        showWhen: { field: "sourceReferenceId", notEquals: "__any__" },
      },
    ],
  },
  image: {
    type: "image",
    label: "Image",
    description: "Image from the media library (alt text is enforced there).",
    fields: [
      { name: "mediaAssetId", label: "Media asset", kind: "select", lookup: "media", lookupType: "image", required: true },
      { name: "caption", label: "Caption (optional)", kind: "text", dir: "rtl" },
      {
        name: "align",
        label: "Alignment",
        kind: "select",
        options: [
          { value: "center", label: "Centre" },
          { value: "start", label: "Start" },
          { value: "end", label: "End" },
        ],
      },
    ],
  },
  video_embed: {
    type: "video_embed",
    label: "Video embed",
    description: "An uploaded video asset or an external embed URL.",
    fields: [
      { name: "mediaAssetId", label: "Uploaded video (optional)", kind: "select", lookup: "media", lookupType: "video" },
      { name: "url", label: "Embed URL (optional)", kind: "url", placeholder: "https://…" },
      { name: "caption", label: "Caption (optional)", kind: "text", dir: "rtl" },
    ],
  },
  audio: {
    type: "audio",
    label: "Audio",
    description: "Audio recitation or explanation from the media library.",
    fields: [
      { name: "mediaAssetId", label: "Media asset", kind: "select", lookup: "media", lookupType: "audio", required: true },
      { name: "transcript", label: "Transcript (optional)", kind: "textarea", dir: "rtl", rows: 4 },
      { name: "caption", label: "Caption (optional)", kind: "text", dir: "rtl" },
    ],
  },
  table: {
    type: "table",
    label: "Table",
    description: "Structured table with headers and rows.",
    custom: "table",
    fields: [
      { name: "caption", label: "Caption (optional)", kind: "text", dir: "rtl" },
      {
        name: "dir",
        label: "Direction",
        kind: "select",
        options: [
          { value: "rtl", label: "Right to left" },
          { value: "ltr", label: "Left to right" },
        ],
      },
    ],
  },
  vocabulary: {
    type: "vocabulary",
    label: "Vocabulary",
    description: "Term/meaning list with optional Arabic terms and examples.",
    custom: "vocabulary",
    fields: [],
  },
  learning_objectives: {
    type: "learning_objectives",
    label: "Learning objectives",
    description: "What the reader should learn — one objective per line.",
    fields: [
      { name: "items", label: "Objectives", kind: "lines", required: true, dir: "rtl", rows: 5, placeholder: "ایک سطر میں ایک ہدف" },
    ],
  },
  example: {
    type: "example",
    label: "Example",
    description: "Illustrative example or story.",
    fields: [
      { name: "title", label: "Title (optional)", kind: "text", dir: "rtl" },
      { name: "text", label: "Example text", kind: "textarea", required: true, dir: "rtl", rows: 5 },
    ],
  },
  activity: {
    type: "activity",
    label: "Activity",
    description: "Guided activity with instructions and materials.",
    fields: [
      { name: "title", label: "Title", kind: "text", required: true, dir: "rtl" },
      { name: "instructions", label: "Instructions", kind: "textarea", required: true, dir: "rtl", rows: 5 },
      { name: "materials", label: "Materials (one per line)", kind: "lines", dir: "rtl", rows: 3 },
      { name: "expectedOutcome", label: "Expected outcome (optional)", kind: "textarea", dir: "rtl", rows: 2 },
    ],
  },
  reflection: {
    type: "reflection",
    label: "Reflection",
    description: "Reflection prompt for the reader.",
    fields: [
      { name: "prompt", label: "Prompt", kind: "textarea", required: true, dir: "rtl", rows: 3 },
      { name: "hint", label: "Hint (optional)", kind: "textarea", dir: "rtl", rows: 2 },
    ],
  },
  quiz: {
    type: "quiz",
    label: "Quiz",
    description: "Embeds an assessment at this position (assessments arrive in Phase 11).",
    fields: [
      { name: "assessmentId", label: "Assessment", kind: "select", lookup: "assessment", required: true, help: "Assessments are built in Phase 11." },
      { name: "intro", label: "Intro line (optional)", kind: "text", dir: "rtl" },
    ],
  },
  downloadable_resource: {
    type: "downloadable_resource",
    label: "Downloadable resource",
    description: "Links a learning resource for download.",
    fields: [
      { name: "learningResourceId", label: "Learning resource", kind: "select", lookup: "resource", required: true },
      { name: "note", label: "Note (optional)", kind: "text", dir: "rtl" },
    ],
  },
  teacher_note: {
    type: "teacher_note",
    label: "Teacher note",
    description: "Note for teachers (optionally shared with guardians).",
    fields: [
      { name: "text", label: "Note", kind: "textarea", required: true, dir: "rtl", rows: 4 },
      {
        name: "visibleTo",
        label: "Visible to",
        kind: "select",
        options: [
          { value: "teacher", label: "Teachers only" },
          { value: "teacher_and_guardian", label: "Teachers and guardians" },
        ],
      },
    ],
  },
};

/** Ordered groups for the type picker. */
export const BLOCK_TYPE_GROUPS: { group: string; types: BlockType[] }[] = [
  { group: "Text", types: ["heading", "paragraph", "example"] },
  { group: "Arabic & translation", types: ["arabic_text", "urdu_translation", "english_translation"] },
  { group: "Religious texts & citations", types: ["quran_quotation", "hadith_quotation", "reference_citation"] },
  { group: "Media", types: ["image", "audio", "video_embed"] },
  { group: "Structured", types: ["table", "vocabulary", "learning_objectives"] },
  { group: "Learning", types: ["activity", "reflection", "quiz", "downloadable_resource", "teacher_note"] },
];
