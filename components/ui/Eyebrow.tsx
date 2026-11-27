import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = ComponentPropsWithoutRef<"p"> & {
  /** Optional section number, e.g. "01" (DESIGN.md §9). */
  index?: string;
  /** Render as a heading when the label IS the section title (keeps the outline correct). */
  as?: "p" | "h2" | "h3";
};

/** Uppercase label above headings (DESIGN.md §1.3 `label`). */
export function Eyebrow({ index, as: Tag = "p", className, children, ...props }: EyebrowProps) {
  return (
    <Tag
      className={cn("flex items-center gap-3 text-label text-fg-muted uppercase", className)}
      {...props}
    >
      {index && <span className="tabular text-fg">{index}</span>}
      {index && <span aria-hidden="true" className="h-px w-6 bg-border-strong" />}
      <span>{children}</span>
    </Tag>
  );
}
