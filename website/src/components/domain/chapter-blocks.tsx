import Image from "next/image";
import { BookMarked, CheckCircle2, ClipboardList, Lightbulb } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { ParsedBlock } from "@/lib/library";

/**
 * Chapter block renderer — the reading surface of the digital library.
 *
 * Every block type the CMS can store gets an explicit rendering; content is
 * shown verbatim, never summarised or rewritten. Types that depend on later
 * phases (media, quizzes, reference rows) render an honest placeholder
 * instead of being silently dropped.
 */

function BlockHeading({ block }: { block: ParsedBlock }) {
  if (block.type !== "heading") return null;
  const { text, level } = block.data as { text: string; level: 2 | 3 | 4 };
  const Tag = (level === 4 ? "h4" : level === 3 ? "h3" : "h2") as "h2" | "h3" | "h4";
  return (
    <Tag
      lang="ur"
      dir="rtl"
      className={cn(
        "font-urdu text-foreground",
        level === 2 && "mt-14 text-2xl leading-[2] first:mt-0 md:text-3xl md:leading-[1.9]",
        level === 3 && "mt-10 text-xl leading-[2] md:text-2xl md:leading-[2]",
        level === 4 && "mt-8 text-lg leading-[2]",
      )}
    >
      {text}
      {level === 2 ? (
        <span
          aria-hidden="true"
          className="mt-4 block h-px w-24 bg-gradient-to-l from-gold-400/70 to-transparent"
        />
      ) : null}
    </Tag>
  );
}

function BlockParagraph({ block }: { block: ParsedBlock }) {
  if (block.type !== "paragraph") return null;
  const { text } = block.data as { text: string };
  return (
    <p
      lang="ur"
      dir="rtl"
      className="whitespace-pre-line font-urdu text-[1.05em] text-foreground/90"
      style={{ lineHeight: "inherit" }}
    >
      {text}
    </p>
  );
}

function BlockArabic({ block }: { block: ParsedBlock }) {
  if (block.type !== "arabic_text") return null;
  const { text } = block.data as { text: string };
  return (
    <blockquote
      lang="ar"
      dir="rtl"
      className="mx-auto max-w-[52ch] whitespace-pre-line py-3 text-center font-arabic text-[1.35em] leading-[2.3] text-foreground"
    >
      ﴿&nbsp;{text}&nbsp;﴾
    </blockquote>
  );
}

function BlockTranslation({ block }: { block: ParsedBlock }) {
  if (block.type !== "urdu_translation" && block.type !== "english_translation") return null;
  const { text } = block.data as { text: string };
  const isUrdu = block.type === "urdu_translation";
  return (
    <p
      lang={isUrdu ? "ur" : "en"}
      dir={isUrdu ? "rtl" : "ltr"}
      className={cn(
        "text-[0.95em] text-muted-foreground",
        isUrdu && "font-urdu",
      )}
    >
      {text}
    </p>
  );
}

function BlockCitation({ block }: { block: ParsedBlock }) {
  if (block.type !== "reference_citation") return null;
  const { citationText } = block.data as { citationText?: string };
  if (!citationText) return null;
  return (
    <p
      lang="ur"
      dir="rtl"
      className="font-urdu text-[0.8em] leading-[2.2] text-muted-foreground"
    >
      <span
        aria-hidden="true"
        className="me-2 inline-block h-3 w-0.5 translate-y-0.5 rounded-full bg-gold-400/80"
      />
      {citationText}
    </p>
  );
}

function BlockTable({ block }: { block: ParsedBlock }) {
  if (block.type !== "table") return null;
  const { headers, rows } = block.data as {
    headers: string[];
    rows: string[][];
  };
  return (
    <div
      dir="rtl"
      className="my-4 overflow-x-auto rounded-lg border border-border bg-card/60"
    >
      <Table>
        <TableHeader>
          <TableRow>
            {headers.map((h, i) => (
              <TableHead key={i} lang="ur" className="font-urdu text-end text-[0.95em]">
                {h}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, r) => (
            <TableRow key={r}>
              {row.map((cell, c) => (
                <TableCell key={c} lang="ur" className="text-end">
                  <span className="font-urdu text-[0.95em] leading-[2]">{cell}</span>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function BlockImage({ block }: { block: ParsedBlock }) {
  if (block.type !== "image") return null;
  const { url, alt, caption, align } = block.data as {
    url?: string;
    alt?: string;
    caption?: string;
    align?: "start" | "center" | "end";
  };

  // Uploaded CMS assets continue to use the media-library placeholder until
  // their signed/public delivery URL is attached to the chapter view.
  if (!url) return <BlockPlaceholder block={block} />;

  const alignment =
    align === "start" ? "me-auto" : align === "end" ? "ms-auto" : "mx-auto";

  return (
    <figure dir="rtl" className={cn("my-7 w-full max-w-3xl", alignment)}>
      <div className="overflow-hidden rounded-xl border border-border bg-card/60 p-2 shadow-sm">
        <Image
          src={url}
          alt={alt || "تعلیمی تصویر"}
          width={1200}
          height={800}
          unoptimized
          sizes="(max-width: 768px) 100vw, 720px"
          className="mx-auto max-h-[34rem] w-full rounded-lg object-contain"
        />
      </div>
      {caption ? (
        <figcaption
          lang="ur"
          className="mt-2 text-center font-urdu text-sm leading-[2] text-muted-foreground"
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function BlockVocabulary({ block }: { block: ParsedBlock }) {
  if (block.type !== "vocabulary") return null;
  const { items } = block.data as {
    items: Array<{ term: string; termArabic?: string; meaning: string; example?: string }>;
  };
  return (
    <dl dir="rtl" className="my-4 divide-y divide-border rounded-lg border border-border bg-card/60">
      {items.map((item, i) => (
        <div key={i} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-6">
          <dt lang="ur" className="font-urdu text-[1em] font-semibold text-foreground sm:w-40 sm:shrink-0">
            {item.term}
          </dt>
          <dd lang="ur" dir="rtl" className="font-urdu text-[0.95em] leading-[2] text-foreground/85">
            {item.meaning}
            {item.example ? <span className="text-muted-foreground"> — {item.example}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function BlockObjectives({ block }: { block: ParsedBlock }) {
  if (block.type !== "learning_objectives") return null;
  const { items } = block.data as { items: string[] };
  return (
    <aside
      dir="rtl"
      className="my-6 rounded-lg border border-primary/25 bg-primary/[0.06] p-5"
      aria-label="اس باب میں ہم کیا سیکھیں گے"
    >
      <p className="flex items-center gap-2 font-urdu text-[1.05em] font-semibold text-foreground">
        <BookMarked className="size-4 shrink-0 text-primary" aria-hidden="true" />
        اس باب میں ہم کیا سیکھیں گے؟
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-2 size-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span lang="ur" className="font-urdu text-[0.95em] leading-[2] text-foreground/90">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function BlockActivity({ block }: { block: ParsedBlock }) {
  if (block.type !== "activity") return null;
  const { title, instructions } = block.data as { title: string; instructions: string };
  return (
    <section
      dir="rtl"
      className="my-6 rounded-lg border border-border bg-card/70 p-5"
      aria-label={title}
    >
      <p className="flex items-center gap-2 font-urdu text-[1.05em] font-semibold text-foreground">
        <ClipboardList className="size-4 shrink-0 text-gold-600 dark:text-gold-400" aria-hidden="true" />
        {title}
      </p>
      <div
        lang="ur"
        className="mt-3 whitespace-pre-line font-urdu text-[0.95em] leading-[2.1] text-foreground/90"
      >
        {instructions}
      </div>
    </section>
  );
}

function BlockExample({ block }: { block: ParsedBlock }) {
  if (block.type !== "example") return null;
  const { title, text } = block.data as { title?: string; text: string };
  return (
    <div dir="rtl" className="my-4 rounded-lg border-s-2 border-s-gold-400/70 bg-gold-500/[0.07] p-4">
      {title ? (
        <p lang="ur" className="font-urdu text-[1em] font-semibold text-foreground">{title}</p>
      ) : null}
      <p lang="ur" className="mt-1 font-urdu text-[0.95em] leading-[2.1] text-foreground/90">{text}</p>
    </div>
  );
}

function BlockReflection({ block }: { block: ParsedBlock }) {
  if (block.type !== "reflection") return null;
  const { prompt, hint } = block.data as { prompt: string; hint?: string };
  return (
    <aside
      dir="rtl"
      className="my-4 rounded-lg border border-dashed border-primary/35 bg-primary/[0.04] p-4"
    >
      <p className="flex items-start gap-2">
        <Lightbulb className="mt-2 size-4 shrink-0 text-primary" aria-hidden="true" />
        <span lang="ur" className="font-urdu text-[0.95em] leading-[2.1] text-foreground/90">
          {prompt}
        </span>
      </p>
      {hint ? (
        <p lang="ur" className="mt-2 font-urdu text-[0.85em] leading-[2] text-muted-foreground">
          اشارہ: {hint}
        </p>
      ) : null}
    </aside>
  );
}

function BlockTeacherNote({ block }: { block: ParsedBlock }) {
  if (block.type !== "teacher_note") return null;
  const { text } = block.data as { text: string };
  return (
    <aside
      dir="rtl"
      className="my-4 rounded-lg border border-border bg-secondary/60 p-4"
      aria-label="Note for teachers"
    >
      <Badge variant="secondary" className="mb-2">Teacher note</Badge>
      <p lang="ur" className="font-urdu text-[0.95em] leading-[2.1] text-foreground/85">{text}</p>
    </aside>
  );
}

/**
 * Media / assessment / reference-row blocks: these depend on CMS-managed
 * assets (Phase 8+) or scholarly reference rows (Phase 9). Draft chapters
 * carry none of them; if one appears, say so honestly instead of dropping it.
 */
function BlockPlaceholder({ block }: { block: ParsedBlock }) {
  const labels: Partial<Record<ParsedBlock["type"], string>> = {
    image: "Image",
    video_embed: "Video",
    audio: "Audio",
    quiz: "Assessment",
    downloadable_resource: "Downloadable resource",
    quran_quotation: "Qur'an quotation",
    hadith_quotation: "Hadith quotation",
  };
  const label = labels[block.type] ?? block.type;
  return (
    <p
      dir="rtl"
      className="my-4 rounded-lg border border-dashed border-border px-4 py-3 text-center text-xs text-muted-foreground"
    >
      {label} — یہ خانہ ادارہِ مواد (CMS) کے مکمل ہونے پر کھلے گا۔
    </p>
  );
}

const HANDLED: ReadonlySet<ParsedBlock["type"]> = new Set([
  "heading",
  "paragraph",
  "image",
  "arabic_text",
  "urdu_translation",
  "english_translation",
  "reference_citation",
  "table",
  "vocabulary",
  "learning_objectives",
  "activity",
  "example",
  "reflection",
  "teacher_note",
]);

/** Render a chapter's blocks in reading order. */
export function ChapterBlocks({ blocks }: { blocks: ParsedBlock[] }) {
  return (
    <>
      {blocks.map((block) => {
        if (!HANDLED.has(block.type)) {
          return <BlockPlaceholder key={block.id} block={block} />;
        }
        switch (block.type) {
          case "heading":
            return <BlockHeading key={block.id} block={block} />;
          case "paragraph":
            return <BlockParagraph key={block.id} block={block} />;
          case "image":
            return <BlockImage key={block.id} block={block} />;
          case "arabic_text":
            return <BlockArabic key={block.id} block={block} />;
          case "urdu_translation":
          case "english_translation":
            return <BlockTranslation key={block.id} block={block} />;
          case "reference_citation":
            return <BlockCitation key={block.id} block={block} />;
          case "table":
            return <BlockTable key={block.id} block={block} />;
          case "vocabulary":
            return <BlockVocabulary key={block.id} block={block} />;
          case "learning_objectives":
            return <BlockObjectives key={block.id} block={block} />;
          case "activity":
            return <BlockActivity key={block.id} block={block} />;
          case "example":
            return <BlockExample key={block.id} block={block} />;
          case "reflection":
            return <BlockReflection key={block.id} block={block} />;
          case "teacher_note":
            return <BlockTeacherNote key={block.id} block={block} />;
          default:
            return null;
        }
      })}
    </>
  );
}
