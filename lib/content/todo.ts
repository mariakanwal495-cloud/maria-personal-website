/**
 * TODO(content) placeholder helpers — CLAUDE.md §3 (content policy).
 *
 * Missing content is written as `"TODO(content): <what is needed>"` (use `todo()`).
 * - Development: rendered as a visible <Placeholder>.
 * - Production: the element / entry / section is omitted.
 */

export const TODO_PREFIX = "TODO(content)";

export type Todo = `${typeof TODO_PREFIX}: ${string}`;

/** Creates a typed placeholder: `todo("client name")` → `"TODO(content): client name"`. */
export function todo(what: string): Todo {
  return `${TODO_PREFIX}: ${what}`;
}

/**
 * TEMPORARY copy for the development preview — CLAUDE.md §3.6.
 * `draft("Brands built *from the ground up*")` → `"DRAFT(copy): Brands built …"`.
 * - Development (drafts shown): rendered as ordinary text, prefix removed.
 * - Production: treated exactly like a TODO → the element is omitted.
 * Never contains factual claims. Every draft must be replaced by Maria's approved copy.
 */
export const DRAFT_PREFIX = "DRAFT(copy)";

export type Draft = `${typeof DRAFT_PREFIX}: ${string}`;

export function draft(text: string): Draft {
  return `${DRAFT_PREFIX}: ${text}`;
}

export function isDraft(value: unknown): value is Draft {
  return typeof value === "string" && value.startsWith(`${DRAFT_PREFIX}: `);
}

export const isDev = process.env.NODE_ENV !== "production";

/**
 * Whether unpublished / incomplete entries are returned by loaders.
 * On in development so placeholders are visible; set CONTENT_SHOW_DRAFTS=false
 * to preview exactly what production will render.
 */
export const showDrafts = isDev && process.env.CONTENT_SHOW_DRAFTS !== "false";

/** True when a value is a content placeholder (or empty). */
export function isTodo(value: unknown): value is Todo | undefined | null | "" {
  if (value === undefined || value === null || value === "") return true;
  return typeof value === "string" && value.startsWith(TODO_PREFIX);
}

/** Returns the value only if it is real, verified content. */
export function verified<T>(value: T | Todo | undefined | null): Exclude<T, Todo> | undefined {
  return isTodo(value) ? undefined : (value as Exclude<T, Todo>);
}

/** Keeps only real entries of a list (drops TODO placeholders). */
export function verifiedList<T>(values: readonly (T | Todo)[]): Exclude<T, Todo>[] {
  return values.filter((v) => !isTodo(v)) as Exclude<T, Todo>[];
}

/** Human-readable description of what a placeholder is waiting for. */
export function todoLabel(value: unknown): string {
  if (typeof value === "string" && value.startsWith(TODO_PREFIX)) {
    return value.slice(TODO_PREFIX.length).replace(/^:\s*/, "");
  }
  return "Content needed";
}

/**
 * Resolves temporary DRAFT copy inside a content tree:
 * shown as plain text when drafts are visible, turned into a TODO (→ hidden) otherwise.
 */
export function resolveDrafts<T>(value: T): T {
  if (isDraft(value)) {
    const text = value.slice(DRAFT_PREFIX.length + 2);
    return (showDrafts ? text : todo(`approved copy to replace the draft "${text}"`)) as T;
  }
  if (Array.isArray(value)) return value.map(resolveDrafts) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, v]) => [key, resolveDrafts(v)]),
    ) as T;
  }
  return value;
}

/** Dot-paths of every temporary DRAFT string inside a value (for content reports). */
export function findDrafts(value: unknown, path = ""): { path: string; text: string }[] {
  if (isDraft(value)) return [{ path, text: value.slice(DRAFT_PREFIX.length + 2) }];
  if (Array.isArray(value)) return value.flatMap((item, i) => findDrafts(item, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, v]) =>
      findDrafts(v, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

/** Dot-paths of every TODO placeholder inside a value (for content reports). */
export function findTodos(value: unknown, path = ""): { path: string; label: string }[] {
  if (typeof value === "string") {
    return value.startsWith(TODO_PREFIX) ? [{ path, label: todoLabel(value) }] : [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => findTodos(item, `${path}[${i}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, v]) => findTodos(v, path ? `${path}.${key}` : key));
  }
  return [];
}
