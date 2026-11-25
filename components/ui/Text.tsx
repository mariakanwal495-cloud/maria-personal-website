import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

type Variant = "lead" | "body" | "small" | "quote";
type Tone = "default" | "soft" | "muted";

const variantClass: Record<Variant, string> = {
  lead: "text-lead",
  body: "text-body",
  small: "text-small",
  quote: "text-quote",
};

const toneClass: Record<Tone, string> = {
  default: "text-fg",
  soft: "text-fg-soft",
  muted: "text-fg-muted",
};

type TextProps<T extends ElementType> = {
  as?: T;
  variant?: Variant;
  tone?: Tone;
  /** Limit line length to a comfortable reading measure (DESIGN.md §1.4). */
  measure?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export function Text<T extends ElementType = "p">({
  as,
  variant = "body",
  tone = "default",
  measure = false,
  className,
  ...props
}: TextProps<T>) {
  const Tag: ElementType = as ?? "p";
  return (
    <Tag
      className={cn(
        variantClass[variant],
        toneClass[tone],
        measure && (variant === "lead" ? "max-w-[52ch]" : "max-w-[62ch]"),
        className,
      )}
      {...props}
    />
  );
}
