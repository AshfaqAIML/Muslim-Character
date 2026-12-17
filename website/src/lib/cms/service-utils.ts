/**
 * Shared CMS service types.
 */
import { z } from "zod";
import { AdminAuthError } from "../auth";
import { fieldErrorsOf } from "./schemas";

/** Uniform result returned by every CMS service call. */
export type ActionResult<T = undefined> =
  | { ok: true; data?: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

export class CmsError extends Error {
  constructor(
    message: string,
    public readonly fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.name = "CmsError";
  }
}

/** Prisma unique-constraint code (P2002) → friendly message. */
export function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: string }).code === "P2002"
  );
}

/**
 * Run a service body with uniform error handling: authorisation errors,
 * validation errors and Prisma violations become safe ActionResult values.
 */
export async function runCms<T>(body: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    const data = await body();
    return { ok: true, data };
  } catch (error) {
    if (error instanceof AdminAuthError) {
      return { ok: false, error: "You are not permitted to do this. Sign in again if needed." };
    }
    if (error instanceof CmsError) {
      return { ok: false, error: error.message, fieldErrors: error.fieldErrors };
    }
    if (error instanceof z.ZodError) {
      return {
        ok: false,
        error: "Please correct the highlighted fields.",
        fieldErrors: fieldErrorsOf(error),
      };
    }
    if (isUniqueViolation(error)) {
      return {
        ok: false,
        error: "That code or slug is already in use — codes and slugs must be unique.",
      };
    }
    console.error("cms service error", error);
    return { ok: false, error: "The change could not be saved. Please try again." };
  }
}
