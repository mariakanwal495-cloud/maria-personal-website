import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn, isExternalHref } from "@/lib/utils";
import { ArrowRightIcon } from "./Icon";
import { VisuallyHidden } from "./VisuallyHidden";

/** Buttons — DESIGN.md §5. Pill shape, text-roll hover, theme-aware via semantic tokens. */

export type ButtonVariant = "primary" | "secondary" | "accent";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group relative inline-flex shrink-0 items-center justify-center gap-2 rounded-pill font-semibold leading-[1.3] whitespace-nowrap select-none " +
  "transition-[background-color,color,border-color,scale] duration-300 ease-out-quint active:scale-[0.98] " +
  "disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-btn text-btn-fg hover:bg-btn-hover",
  secondary: "border-[1.5px] border-fg text-fg hover:bg-fg hover:text-canvas",
  // Royal blue — the main "Start a project" in the hero + closing CTA only (§5.1, §2.4).
  accent: "bg-accent text-white hover:bg-btn hover:text-btn-fg",
};

const sizes: Record<ButtonSize, string> = {
  // `sm` is 40px tall; the pseudo-element extends the hit area to the 44px minimum (§5.2).
  sm: "h-10 px-4 text-[0.875rem] before:absolute before:inset-x-0 before:-inset-y-0.5 before:content-['']",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-14 px-8 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Label rendered twice; the copy slides in on hover (Superside-style text roll). */
function RollLabel({ children }: { children: ReactNode }) {
  const motion =
    "block transition-transform duration-[400ms] ease-out-quint group-hover:-translate-y-full";
  return (
    <span className="relative block overflow-hidden">
      <span className={motion}>{children}</span>
      <span aria-hidden="true" className={cn(motion, "absolute inset-x-0 top-full")}>
        {children}
      </span>
    </span>
  );
}

function ButtonInner({ children, icon }: { children: ReactNode; icon: boolean }) {
  return (
    <>
      <RollLabel>{children}</RollLabel>
      {icon && (
        <ArrowRightIcon
          size={18}
          className="transition-transform duration-300 ease-out-quint group-hover:translate-x-1"
        />
      )}
    </>
  );
}

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show a trailing arrow. */
  icon?: boolean;
};

export function Button({
  variant,
  size,
  icon = false,
  className,
  children,
  type = "button",
  ...props
}: SharedProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      <ButtonInner icon={icon}>{children}</ButtonInner>
    </button>
  );
}

type ButtonLinkProps = SharedProps &
  Omit<ComponentPropsWithoutRef<"a">, "href"> & {
    href: string;
    /** Open in a new tab (adds rel + screen-reader hint, §16). */
    newTab?: boolean;
  };

export function ButtonLink({
  href,
  variant,
  size,
  icon = false,
  newTab = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className });
  const content = (
    <>
      <ButtonInner icon={icon}>{children}</ButtonInner>
      {newTab && <VisuallyHidden> (opens in a new tab)</VisuallyHidden>}
    </>
  );

  if (isExternalHref(href)) {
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
