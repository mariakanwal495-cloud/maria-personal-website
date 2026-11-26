import { z } from "zod";

/** Thrown when a content file doesn't match its schema. Fails the build loudly. */
export class ContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContentError";
  }
}

/** Validates one value; throws a readable error naming the file. */
export function parseContent<S extends z.ZodType>(
  source: string,
  schema: S,
  data: unknown,
): z.output<S> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ContentError(`Invalid content in ${source}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

/** Validates each item of a collection, naming the failing item, and enforces unique keys. */
export function parseCollection<S extends z.ZodType>(
  source: string,
  schema: S,
  items: readonly unknown[],
  key: (item: z.output<S>) => string,
): z.output<S>[] {
  const parsed = items.map((item, index) => {
    const id =
      item && typeof item === "object" && ("slug" in item || "id" in item)
        ? String((item as { slug?: unknown; id?: unknown }).slug ?? (item as { id?: unknown }).id)
        : `#${index}`;
    return parseContent(`${source} → ${id}`, schema, item);
  });

  const seen = new Set<string>();
  for (const item of parsed) {
    const k = key(item);
    if (seen.has(k)) throw new ContentError(`Duplicate id "${k}" in ${source}`);
    seen.add(k);
  }
  return parsed;
}

/** Fails when a cross-reference points at nothing. */
export function assertReference(
  exists: boolean,
  from: string,
  field: string,
  target: string,
): void {
  if (!exists) {
    throw new ContentError(`${from}: ${field} "${target}" does not match any entry`);
  }
}
