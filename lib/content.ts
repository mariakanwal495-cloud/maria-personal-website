/**
 * Content helpers — see CLAUDE.md §3 (content policy).
 *
 * Missing content is written as `"TODO(content): <what is needed>"`.
 * - Development: rendered as a visible <Placeholder>.
 * - Production: the element/section is omitted.
 *
 * Phase 2 extends this file with typed schemas and loaders.
 */

export const TODO_PREFIX = "TODO(content)";

export type Todo = `${typeof TODO_PREFIX}: ${string}`;

export const isDev = process.env.NODE_ENV !== "production";

/** True when a value is a content placeholder (or empty). */
export function isTodo(value: unknown): value is Todo | undefined | null | "" {
  if (value === undefined || value === null || value === "") return true;
  return typeof value === "string" && value.startsWith(TODO_PREFIX);
}

/** Returns the value only if it is real, verified content. */
export function verified<T>(value: T | Todo | undefined | null): T | undefined {
  return isTodo(value) ? undefined : (value as T);
}

/** Human-readable description of what a placeholder is waiting for. */
export function todoLabel(value: unknown): string {
  if (typeof value === "string" && value.startsWith(TODO_PREFIX)) {
    return value.slice(TODO_PREFIX.length).replace(/^:\s*/, "");
  }
  return "Content needed";
}
