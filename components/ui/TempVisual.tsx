import { isDev } from "@/lib/content/todo";
import { cn } from "@/lib/utils";

type TempVisualProps = {
  /** What the real asset will be, e.g. "Maria's portrait". */
  label: string;
  /** Large decorative glyph (e.g. an initial). */
  glyph?: string;
  className?: string;
};

/**
 * TEMPORARY stand-in for a missing asset, so layouts can be judged in the development
 * preview (CLAUDE.md §3.5). Clearly labelled, never a fake photo, and renders NOTHING in
 * production. Replace by supplying the real asset in content/.
 */
export function TempVisual({ label, glyph, className }: TempVisualProps) {
  if (!isDev) return null;
  return (
    <div
      data-theme="night"
      role="img"
      aria-label={`Temporary placeholder: ${label}`}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-md border border-dashed border-night-muted",
        className,
      )}
    >
      {glyph && (
        <span
          aria-hidden="true"
          className="font-serif text-[clamp(8rem,22vw,20rem)] leading-none text-night-line italic"
        >
          {glyph}
        </span>
      )}
      <span className="absolute top-4 left-4 rounded-pill bg-accent px-3 py-1 text-label text-paper uppercase">
        Temporary
      </span>
      <span className="absolute inset-x-4 bottom-4 text-small text-fg-muted">{label}</span>
    </div>
  );
}
