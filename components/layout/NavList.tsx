import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import type { NavItem } from "@/lib/content";
import { cn } from "@/lib/utils";
import { NavLink } from "./NavLink";

type NavListProps = {
  items: NavItem[];
  variant: "desktop" | "mobile" | "footer";
  className?: string;
};

const listClass = {
  desktop: "relative flex items-center gap-0.5",
  mobile: "flex flex-col gap-2",
  footer: "flex flex-col",
} as const;

const linkClass = {
  // Night island links (§4): muted → paper on hover (the gliding highlight sits behind);
  // the current page is filled with the foreground colour (white pill on the night island).
  desktop:
    "relative inline-flex h-11 items-center gap-1.5 rounded-pill px-5 text-[0.9375rem] font-medium text-fg-soft transition-colors duration-300 ease-out-quint hover:text-fg aria-[current=page]:bg-fg aria-[current=page]:text-canvas",
  mobile:
    "group/link inline-flex min-h-14 items-baseline gap-4 text-h1 text-fg aria-[current=page]:text-accent-text",
  footer: "link-draw inline-flex min-h-10 items-center text-small text-fg",
} as const;

/** Mobile links rise in one after another when the menu opens (DESIGN.md §4, 40ms stagger). */
const mobileItemClass =
  "translate-y-4 opacity-0 transition-[translate,opacity] duration-500 ease-out-quint " +
  "[transition-delay:calc(var(--i)*40ms+120ms)] group-open/menu:translate-y-0 group-open/menu:opacity-100 " +
  "starting:group-open/menu:translate-y-4 starting:group-open/menu:opacity-0";

/** Editorial index ("01") beside each link — decorative, hidden from assistive tech. */
function Index({ n, className }: { n: number; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("tabular text-[0.6875rem] font-medium", className)}>
      {String(n).padStart(2, "0")}
    </span>
  );
}

export function NavList({ items, variant, className }: NavListProps) {
  return (
    <ul className={cn(listClass[variant], className)}>
      {items.map((item, i) => {
        const label = (
          <>
            {variant === "mobile" && <Index n={i + 1} className="text-accent-text" />}
            {item.label}
            {variant === "desktop" && <Index n={i + 1} className="-translate-y-1.5 opacity-60" />}
          </>
        );
        return (
          <li
            key={item.href}
            className={variant === "mobile" ? mobileItemClass : undefined}
            style={variant === "mobile" ? ({ "--i": i } as CSSProperties) : undefined}
          >
            <Suspense
              fallback={
                <Link href={item.href} className={linkClass[variant]}>
                  {label}
                </Link>
              }
            >
              <NavLink href={item.href} className={linkClass[variant]}>
                {label}
              </NavLink>
            </Suspense>
          </li>
        );
      })}
    </ul>
  );
}
