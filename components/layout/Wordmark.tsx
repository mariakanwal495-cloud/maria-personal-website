import Link from "next/link";
import { getSite } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Text wordmark — placeholder until Maria supplies a logo SVG (DESIGN.md §4).
 * Swap the inner <span> for the SVG when available; keep the accessible name.
 */
export function Wordmark({ className }: { className?: string }) {
  const site = getSite();
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className={cn(
        "inline-flex min-h-11 items-center text-h4 font-medium tracking-[-0.02em] text-fg",
        className,
      )}
    >
      <span aria-hidden="true">{site.name}</span>
    </Link>
  );
}
