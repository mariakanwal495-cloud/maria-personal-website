type ClassValue = string | false | null | undefined;

/** Joins class names, skipping falsy values. (Kept dependency-free on purpose.) */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

/** True for absolute URLs and non-HTTP schemes (mailto:, tel:) that should not use next/link. */
export function isExternalHref(href: string): boolean {
  return /^(?:[a-z][a-z\d+\-.]*:|\/\/)/i.test(href);
}
