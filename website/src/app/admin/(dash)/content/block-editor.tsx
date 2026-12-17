"use client";

/**
 * Schema-driven block form (Phase 8, decision progress-status/00-project-foundation/decisions/0004-cms-block-editor.md).
 *
 * Renders the fields described by the BlockFormSpec registry; nested
 * structures (tables, vocabulary) get small dedicated editors. On submit
 * the values are collected into a JSON payload the server action
 * validates with the shared Zod schemas.
 */
import { useActionState, useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { StateMessage, SubmitButton } from "@/components/admin/form-controls";
import {
  createBlockAction,
  updateBlockAction,
} from "./actions";
import { useDialogAction } from "@/components/admin/use-dialog-action";
import {
  BLOCK_FORM_SPECS,
  BLOCK_TYPE_GROUPS,
  type BlockFieldSpec,
  type BlockFormSpec,
} from "@/lib/cms/block-forms";
import type { BlockType } from "@/lib/validation/blocks";
import type { ActionResult } from "@/lib/cms/service-utils";

export interface LookupOptions {
  media: { value: string; label: string }[];
  quran: { value: string; label: string }[];
  hadith: { value: string; label: string }[];
  source: { value: string; label: string }[];
  assessment: { value: string; label: string }[];
  resource: { value: string; label: string }[];
}

// ---------------------------------------------------------------------------
// Value collection
// ---------------------------------------------------------------------------

function collectValue(field: BlockFieldSpec, raw: string): unknown {
  const trimmed = raw.trim();
  switch (field.kind) {
    case "lines":
      return raw
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
    case "number": {
      if (trimmed === "") return undefined;
      const parsed = Number.parseInt(trimmed, 10);
      return Number.isFinite(parsed) ? parsed : undefined;
    }
    case "select":
      return trimmed === "" ? undefined : trimmed;
    default:
      return trimmed === "" ? undefined : trimmed;
  }
}

// ---------------------------------------------------------------------------
// Custom editors (table, vocabulary)
// ---------------------------------------------------------------------------

function TableEditor({
  value,
  onChange,
}: {
  value: { caption?: string; headers: string[]; rows: string[][]; dir?: string };
  onChange: (value: { caption?: string; headers: string[]; rows: string[][]; dir?: string }) => void;
}) {
  const headers = value.headers.length ? value.headers : [""];
  const rows = value.rows.length ? value.rows : [headers.map(() => "")];

  const setHeader = (index: number, text: string) => {
    const next = [...headers];
    next[index] = text;
    onChange({ ...value, headers: next });
  };
  const setCell = (row: number, column: number, text: string) => {
    const next = rows.map((r) => [...r]);
    next[row][column] = text;
    onChange({ ...value, rows: next });
  };

  return (
    <div className="grid gap-3">
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50">
              {headers.map((header, index) => (
                <th key={index} className="min-w-32 border-b border-border px-2 py-1.5">
                  <Input
                    aria-label={`Header ${index + 1}`}
                    value={header}
                    dir="rtl"
                    onChange={(event) => setHeader(index, event.target.value)}
                    className="h-8 border-transparent bg-transparent"
                  />
                </th>
              ))}
              <th className="w-10 border-b border-border px-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  title="Add column"
                  onClick={() =>
                    onChange({
                      ...value,
                      headers: [...headers, ""],
                      rows: rows.map((r) => [...r, ""]),
                    })
                  }
                >
                  +
                </Button>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, columnIndex) => (
                  <td key={columnIndex} className="border-b border-border/50 px-2 py-1">
                    <Input
                      aria-label={`Row ${rowIndex + 1} column ${columnIndex + 1}`}
                      value={cell}
                      dir="rtl"
                      onChange={(event) => setCell(rowIndex, columnIndex, event.target.value)}
                      className="h-8 border-transparent bg-transparent"
                    />
                  </td>
                ))}
                <td className="px-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    title="Remove row"
                    onClick={() =>
                      onChange({ ...value, rows: rows.filter((_, i) => i !== rowIndex) })
                    }
                  >
                    ×
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onChange({ ...value, rows: [...rows, headers.map(() => "")] })}
        >
          Add row
        </Button>
        {headers.length > 1 ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              onChange({
                ...value,
                headers: headers.slice(0, -1),
                rows: rows.map((r) => r.slice(0, -1)),
              })
            }
          >
            Remove column
          </Button>
        ) : null}
      </div>
    </div>
  );
}

interface VocabItem {
  term: string;
  termArabic?: string;
  meaning: string;
  example?: string;
}

function VocabularyEditor({
  value,
  onChange,
}: {
  value: { items: VocabItem[] };
  onChange: (value: { items: VocabItem[] }) => void;
}) {
  const items = value.items.length ? value.items : [{ term: "", meaning: "" }];
  const setItem = (index: number, patch: Partial<VocabItem>) => {
    const next = items.map((item, i) => (i === index ? { ...item, ...patch } : item));
    onChange({ items: next });
  };

  return (
    <div className="grid gap-3">
      {items.map((item, index) => (
        <div
          key={index}
          className="grid gap-2 rounded-lg border border-border p-3 sm:grid-cols-2"
        >
          <div className="grid gap-1.5">
            <Label className="text-xs text-muted-foreground">Term (Urdu)</Label>
            <Input
              value={item.term}
              dir="rtl"
              onChange={(event) => setItem(index, { term: event.target.value })}
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-xs text-muted-foreground">Term (Arabic, optional)</Label>
            <Input
              value={item.termArabic ?? ""}
              dir="rtl"
              onChange={(event) => setItem(index, { termArabic: event.target.value })}
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-xs text-muted-foreground">Meaning</Label>
            <Input
              value={item.meaning}
              dir="rtl"
              onChange={(event) => setItem(index, { meaning: event.target.value })}
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-xs text-muted-foreground">Example (optional)</Label>
            <Input
              value={item.example ?? ""}
              dir="rtl"
              onChange={(event) => setItem(index, { example: event.target.value })}
            />
          </div>
          {items.length > 1 ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="justify-self-start text-destructive"
              onClick={() => onChange({ items: items.filter((_, i) => i !== index) })}
            >
              Remove term
            </Button>
          ) : null}
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => onChange({ items: [...items, { term: "", meaning: "" }] })}
      >
        Add term
      </Button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// The form
// ---------------------------------------------------------------------------

export function BlockFormFields({
  spec,
  initialData,
  lookups,
  onPayload,
}: {
  spec: BlockFormSpec;
  initialData: Record<string, unknown>;
  lookups: LookupOptions;
  onPayload: (payload: Record<string, unknown>) => void;
}) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const field of spec.fields) {
      const value = initialData[field.name];
      if (value === undefined || value === null) initial[field.name] = "";
      else if (Array.isArray(value)) initial[field.name] = value.join("\n");
      else initial[field.name] = String(value);
    }
    return initial;
  });
  const [table, setTable] = useState<{
    caption?: string;
    headers: string[];
    rows: string[][];
    dir?: string;
  }>(() => ({
    caption: (initialData.caption as string) ?? "",
    headers: (initialData.headers as string[]) ?? [""],
    rows: (initialData.rows as string[][]) ?? [],
    dir: (initialData.dir as string) ?? "rtl",
  }));
  const [vocab, setVocab] = useState<{ items: VocabItem[] }>(() => ({
    items: (initialData.items as VocabItem[]) ?? [{ term: "", meaning: "" }],
  }));

  const buildPayload = () => {
    const payload: Record<string, unknown> = {};
    for (const field of spec.fields) {
      const value = collectValue(field, values[field.name] ?? "");
      if (value !== undefined) payload[field.name] = value;
    }
    if (spec.custom === "table") {
      payload.caption = table.caption?.trim() || undefined;
      payload.headers = table.headers.map((h) => h.trim()).filter(Boolean);
      payload.rows = table.rows.map((row) => row.map((c) => c.trim()));
      payload.dir = table.dir ?? "rtl";
    }
    if (spec.custom === "vocabulary") {
      payload.items = vocab.items
        .map((item) => ({
          term: item.term.trim(),
          termArabic: item.termArabic?.trim() || undefined,
          meaning: item.meaning.trim(),
          example: item.example?.trim() || undefined,
        }))
        .filter((item) => item.term && item.meaning);
    }
    return payload;
  };

  // Report the payload upward on every change.
  useEffect(() => {
    onPayload(buildPayload());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, table, vocab]);

  if (spec.custom === "vocabulary") {
    return (
      <div className="grid gap-4">
        <div className="rounded-md border border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
          Vocabulary terms with meanings, optional Arabic spellings and examples.
        </div>
        <VocabularyEditor value={vocab} onChange={setVocab} />
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {spec.custom === "table" ? (
        <>
          {spec.fields
            .filter((field) => field.name === "caption")
            .map((field) => (
              <div key={field.name} className="grid gap-1.5">
                <Label htmlFor={`block-${field.name}`} className="text-[13px] font-medium">
                  {field.label}
                </Label>
                <Input
                  id={`block-${field.name}`}
                  dir={field.dir}
                  value={values[field.name] ?? ""}
                  onChange={(event) =>
                    setValues((v) => ({ ...v, [field.name]: event.target.value }))
                  }
                />
              </div>
            ))}
          <TableEditor value={table} onChange={setTable} />
          {spec.fields
            .filter((field) => field.name === "dir")
            .map((field) => (
              <div key={field.name} className="grid gap-1.5">
                <Label className="text-[13px] font-medium">{field.label}</Label>
                <div className="flex gap-2">
                  {["rtl", "ltr"].map((option) => (
                    <Button
                      key={option}
                      type="button"
                      size="sm"
                      variant={table.dir === option ? "primary" : "outline"}
                      onClick={() => setTable((t) => ({ ...t, dir: option }))}
                    >
                      {option === "rtl" ? "Right to left" : "Left to right"}
                    </Button>
                  ))}
                </div>
              </div>
            ))}
        </>
      ) : (
        spec.fields.map((field) => {
          const options =
            field.lookup ? lookups[field.lookup] : (field.options ?? []);
          return (
            <div key={field.name} className="grid gap-1.5">
              <Label htmlFor={`block-${field.name}`} className="text-[13px] font-medium">
                {field.label}
                {field.required ? <span className="ml-1 text-destructive">*</span> : null}
              </Label>
              {field.kind === "textarea" || field.kind === "lines" ? (
                <Textarea
                  id={`block-${field.name}`}
                  dir={field.dir}
                  rows={field.rows ?? (field.kind === "lines" ? 4 : 5)}
                  placeholder={field.placeholder}
                  value={values[field.name] ?? ""}
                  onChange={(event) =>
                    setValues((v) => ({ ...v, [field.name]: event.target.value }))
                  }
                />
              ) : field.kind === "select" ? (
                <select
                  id={`block-${field.name}`}
                  value={values[field.name] ?? ""}
                  onChange={(event) =>
                    setValues((v) => ({ ...v, [field.name]: event.target.value }))
                  }
                  className="h-9 rounded-md border border-input bg-card px-3 text-sm text-foreground"
                >
                  <option value="">
                    {field.required ? "Choose…" : "— none —"}
                  </option>
                  {options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <Input
                  id={`block-${field.name}`}
                  type={field.kind === "number" ? "number" : field.kind === "url" ? "url" : "text"}
                  dir={field.dir}
                  placeholder={field.placeholder}
                  value={values[field.name] ?? ""}
                  onChange={(event) =>
                    setValues((v) => ({ ...v, [field.name]: event.target.value }))
                  }
                />
              )}
              {field.help ? (
                <p className="text-xs text-muted-foreground">{field.help}</p>
              ) : null}
              {field.lookup && options.length === 0 ? (
                <p className="text-xs text-amber-600 dark:text-amber-400">
                  Nothing registered yet — this list fills as the related workflow phase
                  adds entries.
                </p>
              ) : null}
            </div>
          );
        })
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dialogs
// ---------------------------------------------------------------------------

export function AddBlockDialog({
  chapterId,
  lessonId,
  lookups,
}: {
  chapterId: string;
  lessonId?: string;
  lookups: LookupOptions;
}) {
  const [type, setType] = useState<BlockType | null>(null);
  const [payload, setPayload] = useState<Record<string, unknown>>({});
  const [open, setOpen] = useState(false);
  const [state, action] = useActionState<ActionResult | null, FormData>(
    async (prev, formData) => {
      const result = await createBlockAction(prev, formData);
      if (result.ok) {
        setOpen(false);
        setType(null);
      }
      return result;
    },
    null,
  );

  const spec = type ? BLOCK_FORM_SPECS[type] : null;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setType(null);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="primary">Add block</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add content block</DialogTitle>
          <DialogDescription>
            Each block is one structured piece of the chapter. Values are validated by
            the platform&apos;s content schemas before saving.
          </DialogDescription>
        </DialogHeader>

        {!type ? (
          <div className="grid gap-4">
            {BLOCK_TYPE_GROUPS.map((group) => (
              <div key={group.group}>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {group.group}
                </p>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {group.types.map((blockType) => {
                    const blockSpec = BLOCK_FORM_SPECS[blockType];
                    return (
                      <button
                        key={blockType}
                        type="button"
                        onClick={() => {
                          setType(blockType);
                          setPayload({});
                        }}
                        className="rounded-lg border border-border px-3 py-2.5 text-left transition-colors hover:border-primary/50 hover:bg-muted/50"
                      >
                        <p className="text-sm font-medium text-foreground">
                          {blockSpec.label}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                          {blockSpec.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <form action={action} className="grid gap-4">
            <input type="hidden" name="chapterId" value={chapterId} />
            {lessonId ? <input type="hidden" name="lessonId" value={lessonId} /> : null}
            <input type="hidden" name="type" value={type} />
            <input type="hidden" name="data" value={JSON.stringify(payload)} />
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">{spec?.label}</p>
              <Button type="button" variant="ghost" size="sm" onClick={() => setType(null)}>
                ← Change type
              </Button>
            </div>
            {spec ? (
              <BlockFormFields
                spec={spec}
                initialData={{}}
                lookups={lookups}
                onPayload={setPayload}
              />
            ) : null}
            <StateMessage state={state} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <SubmitButton>Add block</SubmitButton>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function EditBlockDialog({
  blockId,
  type,
  data,
  lookups,
  label,
}: {
  blockId: string;
  type: BlockType;
  data: Record<string, unknown>;
  lookups: LookupOptions;
  label: string;
}) {
  const spec = useMemo(() => BLOCK_FORM_SPECS[type], [type]);
  const [payload, setPayload] = useState<Record<string, unknown>>(data);
  const { state, formAction: action, open, setOpen } = useDialogAction(updateBlockAction);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          {label}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Edit — {spec.label}</DialogTitle>
          <DialogDescription>{spec.description}</DialogDescription>
        </DialogHeader>
        <form action={action} className="grid gap-4">
          <input type="hidden" name="blockId" value={blockId} />
          <input type="hidden" name="data" value={JSON.stringify(payload)} />
          <BlockFormFields spec={spec} initialData={data} lookups={lookups} onPayload={setPayload} />
          <StateMessage state={state} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <SubmitButton>Save block</SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
