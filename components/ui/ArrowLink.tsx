import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn, isExternalHref } from "@/lib/utils";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icon";
import { VisuallyHidden } from "./VisuallyHidden";

type ArrowLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  newTab?: boolean;
};

/** Ghost / text link with arrow — "View all work →" (DESIGN.md §5.1). */
export function ArrowLink({ href, newTab = false, className, children, ...props }: ArrowLinkProps) {
  const external = isExternalHref(href);
  const Arrow = newTab ? ArrowUpRightIcon : ArrowRightIcon;
  const classes = cn(
    "group inline-flex min-h-11 items-center gap-2 font-medium text-fg",
    className,
  );
  const content = (
    <>
      <span className="link-draw">{children}</span>
      <Arrow
        size={18}
        className="transition-transform duration-300 ease-out-quint group-hover:translate-x-1"
      />
      {newTab && <VisuallyHidden> (opens in a new tab)</VisuallyHidden>}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
