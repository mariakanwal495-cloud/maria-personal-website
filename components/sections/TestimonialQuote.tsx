import { ContentImage } from "@/components/ui/ContentImage";
import { Placeholder } from "@/components/ui/Placeholder";
import type { Testimonial } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";

/** "Role, Company" from verified parts only. */
export function testimonialByline(t: Testimonial): string {
  return [t.role, t.company].filter((v) => v && !isTodo(v)).join(", ");
}

function initials(name: string): string {
  if (isTodo(name)) return "?";
  return name
    .split(/\s+/)
    .filter((part) => /^\p{L}/u.test(part))
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

/**
 * The person's photo (only with permission, via content) or their initials — black/white,
 * never accent (DESIGN.md §2.4). Decorative: the name is always written next to it.
 */
export function Avatar({
  testimonial: t,
  size = "md",
  className,
}: {
  testimonial: Testimonial;
  size?: "sm" | "md";
  className?: string;
}) {
  const box = size === "sm" ? "size-10 text-small" : "size-12 text-body";
  if (t.avatar && !isTodo(t.avatar.src)) {
    return (
      <span aria-hidden="true" className={cn("block shrink-0", box, className)}>
        <ContentImage
          image={{ ...t.avatar, alt: "" }}
          sizes="48px"
          aspectClassName="aspect-square"
          className="rounded-pill"
        />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-pill border border-current font-medium tracking-[-0.02em]",
        box,
        className,
      )}
    >
      {initials(t.name)}
    </span>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5 text-fg" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="size-3.5"
          fill={i < rating ? "currentColor" : "none"}
        >
          <path
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
            d="m10 1.8 2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z"
          />
        </svg>
      ))}
    </span>
  );
}

/**
 * One slide of the quote card (DESIGN.md §10): the exact quote, then the person and —
 * only when sourced — the rating. Never paraphrased.
 */
export function TestimonialQuote({ testimonial: t }: { testimonial: Testimonial }) {
  const byline = testimonialByline(t);
  const hasName = !isTodo(t.name);
  const hasRating = t.rating !== undefined;
  const source = isTodo(t.ratingSource) ? undefined : t.ratingSource;

  return (
    <figure className="flex h-full flex-col gap-(--stack-lg)">
      <blockquote className="text-h3 font-normal text-fg">
        {isTodo(t.quote) ? (
          <Placeholder label={t.quote} />
        ) : (
          <p className="max-w-[34ch]">{t.quote}</p>
        )}
      </blockquote>

      <figcaption className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-border pt-(--stack-md)">
        <span className="flex items-center gap-4">
          <Avatar testimonial={t} className="text-fg" />
          <span className="flex flex-col">
            <span className="font-semibold text-fg">
              {hasName ? t.name : <Placeholder label={t.name} />}
            </span>
            {byline && <span className="text-small text-fg-muted">{byline}</span>}
          </span>
        </span>
        {hasRating && (
          <span className="flex items-center gap-2 text-small text-fg-muted">
            <Stars rating={t.rating!} />
            <span className="sr-only">Rated {t.rating} out of 5</span>
            {source ? (
              <span>on {source}</span>
            ) : (
              <Placeholder label={t.ratingSource ?? "TODO(content): rating source"} />
            )}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
