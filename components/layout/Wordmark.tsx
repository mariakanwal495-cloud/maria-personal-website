import Link from "next/link";
import { getSite } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Wordmark (DESIGN.md §4) — a typographic PLACEHOLDER until Maria supplies her logo SVG:
 * an accent seal with her initial in the serif italic, then her name with a brand dot.
 * Swap the inner markup for the SVG when available; keep the accessible name.
 */
export function Wordmark({ className }: { className?: string }) {
  const site = getSite();
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className={cn("group inline-flex min-h-11 items-center gap-2.5 rounded-pill", className)}
    >
      <span
        aria-hidden="true"
        className="inline-flex size-8 items-center justify-center rounded-pill bg-accent font-serif text-[1.35rem] leading-none text-paper italic transition-transform duration-500 ease-out-quint group-hover:-rotate-12"
      >
        {site.name.charAt(0)}
      </span>
      <span aria-hidden="true" className="text-h4 font-medium tracking-[-0.03em] text-fg">
        {site.name}
        <span className="text-accent">.</span>
      </span>
    </Link>
  );
}
