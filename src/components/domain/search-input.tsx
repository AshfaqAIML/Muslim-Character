import { Search } from "lucide-react";

import { cn } from "@/lib/utils";

export interface SearchInputProps extends React.ComponentProps<"input"> {
  /** Hint shown in the trailing kbd chip (e.g. "⌘K"). Hidden on small screens. */
  hint?: string;
}

/**
 * Search field primitive. Presentational only — platform search behaviour is
 * implemented in Phase 13.
 */
export function SearchInput({ className, hint, ...props }: SearchInputProps) {
  return (
    <div className={cn("relative", className)}>
      <Search
        className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        type="search"
        role="searchbox"
        className="h-10 w-full rounded-md border border-input bg-card ps-9 pe-16 text-sm text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        {...props}
      />
      {hint ? (
        <kbd className="pointer-events-none absolute end-3 top-1/2 hidden -translate-y-1/2 rounded-sm border border-border bg-muted px-1.5 py-0.5 font-sans text-[11px] font-medium text-muted-foreground sm:block">
          {hint}
        </kbd>
      ) : null}
    </div>
  );
}
