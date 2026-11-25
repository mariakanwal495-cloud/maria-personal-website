import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import type { NavItem } from "@/content/site";
import { cn } from "@/lib/utils";
import { NavLink } from "./NavLink";

type NavListProps = {
  items: NavItem[];
  variant: "desktop" | "mobile" | "footer";
  className?: string;
};

const listClass = {
  desktop: "flex items-center gap-8",
  mobile: "flex flex-col gap-2",
  footer: "flex flex-col gap-1",
} as const;

const linkClass = {
  desktop: "link-draw inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-fg",
  mobile: "inline-flex min-h-14 items-center text-h1 text-fg aria-[current=page]:text-accent",
  footer: "link-draw inline-flex min-h-11 items-center text-body text-fg",
} as const;

/** Mobile links rise in one after another when the menu opens (DESIGN.md §4, 40ms stagger). */
const mobileItemClass =
  "translate-y-4 opacity-0 transition-[translate,opacity] duration-500 ease-out-quint " +
  "[transition-delay:calc(var(--i)*40ms+120ms)] group-open/menu:translate-y-0 group-open/menu:opacity-100 " +
  "starting:group-open/menu:translate-y-4 starting:group-open/menu:opacity-0";

export function NavList({ items, variant, className }: NavListProps) {
  return (
    <ul className={cn(listClass[variant], className)}>
      {items.map((item, i) => (
        <li
          key={item.href}
          className={variant === "mobile" ? mobileItemClass : undefined}
          style={variant === "mobile" ? ({ "--i": i } as CSSProperties) : undefined}
        >
          <Suspense
            fallback={
              <Link href={item.href} className={linkClass[variant]}>
                {item.label}
              </Link>
            }
          >
            <NavLink href={item.href} className={linkClass[variant]}>
              {item.label}
            </NavLink>
          </Suspense>
        </li>
      ))}
    </ul>
  );
}
