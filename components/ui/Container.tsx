import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

type ContainerProps<T extends ElementType> = {
  as?: T;
  /** `page` = margins + max width (default). `bleed` = full width capped at 1920px. */
  width?: "page" | "bleed";
  /** Applies the 4 / 8 / 12 column grid (DESIGN.md §3.2). */
  grid?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export function Container<T extends ElementType = "div">({
  as,
  width = "page",
  grid = false,
  className,
  ...props
}: ContainerProps<T>) {
  const Tag: ElementType = as ?? "div";
  return (
    <Tag
      className={cn(
        width === "page" ? "container-page" : "container-bleed",
        grid && "grid-page",
        className,
      )}
      {...props}
    />
  );
}
