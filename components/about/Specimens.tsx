import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Decorative specimens for the "Drawn to" cards (DESIGN.md §11.1) — drawn with the site's
 * own type and colour tokens, never images presented as work. All decorative (the card
 * title carries the meaning). Hover states are fine-pointer enhancements only.
 * Class names are written out in full so Tailwind can find them.
 */

const ease = "transition-[opacity,transform] duration-500 ease-out-quint";

/** 01 · Typography: a sans "Aa" that turns into the serif italic on hover. */
function TypeSpecimen() {
  return (
    <>
      <span className="absolute inset-x-0 top-[30%] h-px bg-border" />
      <span className="absolute inset-x-0 top-[70%] h-px bg-border" />
      <span className="relative text-[clamp(5rem,9vw,8rem)] leading-none text-fg">
        <span
          className={cn(
            "block font-medium tracking-[-0.04em]",
            ease,
            "[@media(hover:hover)]:group-hover:-translate-y-2 [@media(hover:hover)]:group-hover:opacity-0",
          )}
        >
          Aa
        </span>
        <span
          className={cn(
            "absolute inset-0 translate-y-2 text-center font-serif text-accent-text italic opacity-0",
            ease,
            "[@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100",
          )}
        >
          Aa
        </span>
      </span>
    </>
  );
}

const SWATCHES = ["bg-night", "border border-line bg-paper-50", "bg-ink-500", "bg-accent"];

/** 02 · Colour: overlapping swatches that fan apart on hover. */
function ColourSpecimen() {
  return (
    <span className="flex">
      {SWATCHES.map((swatch, i) => (
        <span
          key={swatch}
          className={cn(
            "size-16 rounded-pill transition-transform duration-500 ease-out-quint not-first:-ml-5 md:size-20",
            "[@media(hover:hover)]:group-hover:[transform:translateX(var(--shift))]",
            swatch,
          )}
          style={{ "--shift": `${(i - 1.5) * 14}px` } as CSSProperties}
        />
      ))}
    </span>
  );
}

/** 03 · Detail: a construction grid around a mark that turns on hover. */
export function DetailSpecimen() {
  return (
    <>
      <svg
        viewBox="0 0 160 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        className="absolute inset-0 size-full text-border"
      >
        <line x1="0" y1="60" x2="160" y2="60" />
        <line x1="80" y1="0" x2="80" y2="120" />
        <circle
          cx="80"
          cy="60"
          r="30"
          className="origin-center transition-transform duration-700 ease-out-quint [transform-box:fill-box] [@media(hover:hover)]:group-hover:scale-125"
        />
        {/* Crop marks */}
        <path d="M12 20V12h8M148 20V12h-8M12 100v8h8M148 100v8h-8" />
      </svg>
      <span className="relative font-serif text-[clamp(3.5rem,6vw,5rem)] leading-none text-accent-text italic transition-transform duration-700 ease-out-quint [@media(hover:hover)]:group-hover:rotate-90">
        ✦
      </span>
    </>
  );
}

/** In the order of `about.drawnTo`: typography · colour combinations · small details. */
export const SPECIMENS = [TypeSpecimen, ColourSpecimen, DetailSpecimen];
