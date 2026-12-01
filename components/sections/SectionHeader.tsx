import type { ReactNode } from "react";
import { RevealWords } from "@/components/motion/RevealWords";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  /** UI label from DESIGN.md (e.g. "Services") — not marketing copy. */
  label: string;
  /** Optional headline from content. If missing, the label itself becomes the h2. */
  headline?: string;
  /** Optional link/action, aligned right on desktop (left alignment only). */
  action?: ReactNode;
  align?: "left" | "center";
  id?: string;
  className?: string;
};

/**
 * Section heading (DESIGN.md §1.3, §9): label over a hairline, then a large headline with
 * one serif-italic accent. Never invents copy — without a headline the label is the h2.
 */
export function SectionHeader({
  label,
  headline,
  action,
  align = "left",
  id,
  className,
}: SectionHeaderProps) {
  const hasHeadline = headline !== undefined && !isTodo(headline);
  const centered = align === "center";

  if (!hasHeadline) {
    return (
      <div
        className={cn(
          "mb-(--stack-lg) flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
          centered && "items-center text-center md:justify-center",
          className,
        )}
      >
        <Heading id={id} as="h2" size="h2">
          <RevealWords text={label} />
        </Heading>
        {action && !centered && <div className="shrink-0">{action}</div>}
      </div>
    );
  }

  return (
    <div className={cn("mb-(--stack-lg)", centered && "mx-auto text-center", className)}>
      <Eyebrow
        className={cn(
          "reveal",
          centered ? "justify-center" : "border-b border-border-strong pb-(--stack-sm)",
        )}
      >
        {label}
      </Eyebrow>
      <div
        className={cn(
          "mt-(--stack-md) flex flex-col gap-6",
          !centered && "md:flex-row md:items-end md:justify-between",
        )}
      >
        <Heading
          id={id}
          as="h2"
          size="h1"
          className={cn(centered ? "mx-auto max-w-[18ch]" : "max-w-[16ch]")}
        >
          <RevealWords text={headline} />
        </Heading>
        {action && !centered && <div className="shrink-0 reveal">{action}</div>}
      </div>
    </div>
  );
}
