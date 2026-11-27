import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export type FooterLinkItem = { href: string; label: string; external?: boolean };

/**
 * Footer link column (DESIGN.md §13 v2): on hover an accent arrow slides in, the label
 * nudges right, and the other links in the column dim. External links keep a ↗ that
 * turns → (decorative; the new-tab note is for assistive tech).
 */
export function FooterLinkList({
  items,
  className,
}: {
  items: FooterLinkItem[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "flex flex-col [@media(hover:hover)]:[&:has(a:hover)_a:not(:hover)]:opacity-45",
        className,
      )}
    >
      {items.map((item) => {
        const content = (
          <>
            <ArrowRightIcon
              size={14}
              className="absolute left-0 -translate-x-2 text-accent-text opacity-0 transition-[opacity,translate] duration-300 ease-out-quint group-hover:translate-x-0 group-hover:opacity-100"
            />
            <span className="transition-transform duration-300 ease-out-quint group-hover:translate-x-5">
              {item.label}
            </span>
            {item.external && (
              <>
                <ArrowRightIcon
                  size={12}
                  className="ml-1.5 -rotate-45 text-fg-muted transition-[rotate,translate,color] duration-300 ease-out-quint group-hover:translate-x-5 group-hover:rotate-0 group-hover:text-accent-text"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </>
            )}
          </>
        );
        const linkClass =
          "group relative inline-flex min-h-10 items-center text-small text-fg transition-opacity duration-300 ease-out-quint";

        return (
          <li key={item.href}>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {content}
              </a>
            ) : (
              <Link href={item.href} className={linkClass}>
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
