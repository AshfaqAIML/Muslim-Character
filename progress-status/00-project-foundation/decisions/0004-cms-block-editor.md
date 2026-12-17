# ADR 0004: Purpose-built schema-driven block editor (not Tiptap or Lexical)

Date: 2026-12-17
Status: Accepted

## Context

Phase 8 requires a structured content editor for the CMS. The roadmap
suggested "Tiptap or Lexical — decision documented". Both are rich-text
editors that model a document as a single editable tree.

The Muslim Generation's content architecture (Phase 3) is different: a
chapter or lesson is an **ordered list of 20 typed blocks** — paragraph,
heading, arabic_text, urdu_translation, quran_quotation, table,
vocabulary, activity, reflection, teacher_note, … — each with a payload
validated by a per-type Zod schema (`src/lib/validation/blocks.ts`).
Several types carry structured, non-prose data (vocabulary term lists,
tables with headers/rows, Quran/Hadith quotations that point at
reference rows, activities with materials lists). Religious accuracy
rules make verbatim, field-level control more important than free-form
writing freedom.

## Decision

Build a **purpose-built, schema-driven block editor**:

- A field-descriptor registry (`src/lib/cms/block-forms.ts`) describes,
  for each of the 20 block types, which inputs to show (labels, text
  kinds, direction hints for Urdu/Arabic, enum options, database
  lookups).
- The editor renders a guided form per block type from that registry;
  two nested structures (table, vocabulary) get small dedicated editors.
- Submitted payloads are validated by the **same Zod schemas the public
  reader parses with** — the schema stays the single source of truth,
  and nothing invalid can reach the database through the CMS.
- Every block preview is rendered by the production `ChapterBlocks`
  renderer, so editors see exactly what readers will see.
- Reordering uses explicit up/down actions; no drag-and-drop dependency.

Tiptap or Lexical is **not adopted**. If a future need for genuinely
free-form rich text appears (e.g. long-form English essays), a rich-text
widget can be embedded inside a single block type later without
replacing this architecture.

## Consequences

- Zero new editor dependencies; the bundle stays small.
- Forms stay in lock-step with validation: a schema change is a form
  change (the registry mirrors the schemas; the verifier asserts the 20
  types round-trip).
- Non-technical editors get labelled fields with placeholders and
  direction hints instead of a Word-like canvas — safer for structured
  religious content (citations, translations, vocabulary).
- The registry must be extended whenever a new block type is added
  (documented in the file header).
