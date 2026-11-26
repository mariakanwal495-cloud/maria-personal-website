import { isDev, todoLabel } from "@/lib/content/todo";
import { cn } from "@/lib/utils";

type PlaceholderProps = {
  /** A `TODO(content): …` string, or a plain description of what's missing. */
  label: string;
  /** `block` for images/sections, `inline` for short text. */
  variant?: "block" | "inline";
  className?: string;
};

/**
 * Marks missing content during development (CLAUDE.md §3).
 * Renders NOTHING in production — the surrounding UI must cope with its absence.
 */
export function Placeholder({ label, variant = "inline", className }: PlaceholderProps) {
  if (!isDev) return null;
  const text = todoLabel(label) === "Content needed" ? label : todoLabel(label);

  if (variant === "block") {
    return (
      <div
        className={cn(
          "flex min-h-32 items-center justify-center rounded-md border border-dashed border-border-strong bg-paper-200 p-6 text-center text-label text-ink-500 uppercase",
          className,
        )}
      >
        Content needed · {text}
      </div>
    );
  }

  return (
    <span
      className={cn(
        "inline-block rounded-sm border border-dashed border-border-strong px-2 py-0.5 text-small text-fg-muted",
        className,
      )}
    >
      [{text}]
    </span>
  );
}
