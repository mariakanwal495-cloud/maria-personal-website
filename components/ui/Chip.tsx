import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type ChipProps = ComponentPropsWithoutRef<"button"> & {
  /** Selected state — exposed to assistive tech via aria-pressed (DESIGN.md §8.4). */
  selected?: boolean;
};

/** Pill toggle used for filters and service-interest pickers. */
export function Chip({ selected = false, className, type = "button", ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        "inline-flex h-11 items-center rounded-pill border-[1.5px] border-border-strong px-5 text-small font-medium text-fg",
        "transition-[background-color,color,border-color] duration-300 ease-out-quint",
        "hover:border-fg aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-canvas",
        className,
      )}
      {...props}
    />
  );
}
