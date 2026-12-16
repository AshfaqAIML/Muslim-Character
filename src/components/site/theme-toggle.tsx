"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "tmg-theme";

/**
 * Reads the theme class on <html> as an external store, so any source of
 * truth (inline boot script, this toggle, a future settings page) keeps the
 * UI in sync without setState-in-effect.
 */
function useIsDarkMode(): boolean {
  const subscribe = React.useCallback((onStoreChange: () => void) => {
    const observer = new MutationObserver(onStoreChange);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const getSnapshot = React.useCallback(
    () => document.documentElement.classList.contains("dark"),
    [],
  );

  // Server/light default; corrected immediately after hydration if needed.
  return React.useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/**
 * Light/dark theme toggle. The initial class is applied by the inline script
 * in the root layout before paint, so this component only flips the class
 * and persists the choice.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const isDark = useIsDarkMode();

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // Private browsing modes may block storage — theme still applies.
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className={cn("text-muted-foreground hover:text-foreground", className)}
    >
      {/* Icon swap is CSS-driven, so server and client markup match */}
      <Sun className="size-4 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-4 dark:block" aria-hidden="true" />
    </Button>
  );
}
