import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  /** Colour theme for this section (DESIGN.md §2.3). */
  theme?: "paper" | "night";
  /** Vertical rhythm: standard sections, large (hero/CTA/spotlight), or none. */
  spacing?: "default" | "compact" | "large" | "none";
};

const spacingClass = {
  default: "py-(--section-y)",
  compact: "py-(--section-y-sm)",
  large: "py-(--section-y-lg)",
  none: "",
} as const;

export function Section({ theme, spacing = "default", className, ...props }: SectionProps) {
  return <section data-theme={theme} className={cn(spacingClass[spacing], className)} {...props} />;
}
