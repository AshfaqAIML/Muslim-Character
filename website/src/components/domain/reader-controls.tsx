"use client";

import * as React from "react";
import {
  AlignJustify,
  Bookmark,
  Check,
  Minus,
  Plus,
  Settings2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface ReaderControlsProps {
  /** Current reading font size in px (17–26 recommended for Nastaliq). */
  fontSize?: number;
  onFontSizeChange?: (px: number) => void;
  /** Whether the table of contents panel is open. */
  tocOpen?: boolean;
  onTocOpenChange?: (open: boolean) => void;
  /** Whether the current position is bookmarked. */
  bookmarked?: boolean;
  onBookmarkedChange?: (bookmarked: boolean) => void;
  /** Nastaliq line-height preference. */
  lineHeight?: "compact" | "comfortable" | "spacious";
  onLineHeightChange?: (lh: "compact" | "comfortable" | "spacious") => void;
  className?: string;
}

const MIN_FONT = 16;
const MAX_FONT = 28;

const lineHeightValues = {
  compact: 1.85,
  comfortable: 2.05,
  spacious: 2.3,
} as const;

type LineHeightKey = keyof typeof lineHeightValues;

/**
 * Toolbar for the book reading experience (Phase 7 wires it to the reader
 * layout). All controls are icon buttons with accessible names; the settings
 * menu adjusts Nastaliq-specific reading preferences.
 */
export function ReaderControls({
  fontSize: fontSizeProp,
  onFontSizeChange,
  tocOpen: tocOpenProp,
  onTocOpenChange,
  bookmarked: bookmarkedProp,
  onBookmarkedChange,
  lineHeight: lineHeightProp,
  onLineHeightChange,
  className,
}: ReaderControlsProps) {
  // Uncontrolled fallbacks let the component demo standalone.
  const [fontSizeState, setFontSizeState] = React.useState(19);
  const [tocOpenState, setTocOpenState] = React.useState(false);
  const [bookmarkedState, setBookmarkedState] = React.useState(false);
  const [lineHeightState, setLineHeightState] =
    React.useState<"compact" | "comfortable" | "spacious">("comfortable");

  const fontSize = fontSizeProp ?? fontSizeState;
  const tocOpen = tocOpenProp ?? tocOpenState;
  const bookmarked = bookmarkedProp ?? bookmarkedState;
  const lineHeight = lineHeightProp ?? lineHeightState;

  const changeFontSize = (delta: number) => {
    const next = Math.min(MAX_FONT, Math.max(MIN_FONT, fontSize + delta));
    setFontSizeState(next);
    onFontSizeChange?.(next);
  };

  return (
    <div
      role="toolbar"
      aria-label="Reading controls"
      className={cn(
        "inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1 shadow-xs",
        className,
      )}
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-pressed={tocOpen}
            aria-label="Toggle table of contents"
            onClick={() => {
              const next = !tocOpen;
              setTocOpenState(next);
              onTocOpenChange?.(next);
            }}
          >
            <AlignJustify className="size-4" aria-hidden="true" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Table of contents</TooltipContent>
      </Tooltip>

      <div className="flex items-center" role="group" aria-label="Text size">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Decrease text size"
              disabled={fontSize <= MIN_FONT}
              onClick={() => changeFontSize(-1)}
            >
              <Minus className="size-4" aria-hidden="true" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Smaller text</TooltipContent>
        </Tooltip>
        <span className="w-10 text-center text-xs tabular-nums text-muted-foreground" aria-live="polite">
          {fontSize}px
        </span>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Increase text size"
              disabled={fontSize >= MAX_FONT}
              onClick={() => changeFontSize(1)}
            >
              <Plus className="size-4" aria-hidden="true" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Larger text</TooltipContent>
        </Tooltip>
      </div>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-pressed={bookmarked}
            aria-label={bookmarked ? "Remove bookmark" : "Bookmark this position"}
            onClick={() => {
              const next = !bookmarked;
              setBookmarkedState(next);
              onBookmarkedChange?.(next);
            }}
            className={cn(bookmarked && "text-gold-600 dark:text-gold-400")}
          >
            <Bookmark
              className="size-4"
              aria-hidden="true"
              fill={bookmarked ? "currentColor" : "none"}
            />
          </Button>
        </TooltipTrigger>
        <TooltipContent>{bookmarked ? "Bookmarked" : "Bookmark"}</TooltipContent>
      </Tooltip>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Reading settings">
            <Settings2 className="size-4" aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Line spacing</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={lineHeight}
            onValueChange={(value) => {
              const next = value as "compact" | "comfortable" | "spacious";
              setLineHeightState(next);
              onLineHeightChange?.(next);
            }}
          >
            {(Object.keys(lineHeightValues) as LineHeightKey[]).map((key) => (
              <DropdownMenuRadioItem key={key} value={key}>
                <span className="capitalize">{key}</span>
                <span className="ms-auto text-xs tabular-nums text-muted-foreground">
                  {lineHeightValues[key].toFixed(2)}
                </span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <div className="px-2 py-1.5 text-xs leading-relaxed text-muted-foreground">
            <p className="flex items-center gap-1.5">
              <Check className="size-3.5 text-success" aria-hidden="true" />
              Urdu text uses Nastaliq with generous spacing
            </p>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
