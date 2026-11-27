import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type Level = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";
type Size = "display-xl" | "display" | "h1" | "h2" | "h3" | "h4";

const sizeClass: Record<Size, string> = {
  "display-xl": "text-display-xl",
  display: "text-display",
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
  h4: "text-h4",
};

type HeadingProps = ComponentPropsWithoutRef<"h2"> & {
  /** Semantic element — keeps the document outline correct (one h1 per page). */
  as: Level;
  /** Visual size from the type scale (DESIGN.md §1.3). Defaults to match `as`. */
  size?: Size;
  /**
   * Colour the single italic accent word (<em>) with the theme's accent text colour
   * (accent-deep on paper, accent-light on night — DESIGN.md §2.2).
   */
  accentEm?: boolean;
};

export function Heading({ as: Tag, size, accentEm = false, className, ...props }: HeadingProps) {
  const resolved: Size = size ?? (Tag === "p" || Tag === "h5" || Tag === "h6" ? "h4" : Tag);
  return (
    <Tag
      className={cn(sizeClass[resolved], accentEm && "[&_em]:text-accent-text", className)}
      {...props}
    />
  );
}
