import { useId } from "react";
import { cn } from "@/lib/utils";

type SealBadgeProps = {
  /** Text set around the ring — verified wording only (e.g. role + services). */
  text: string;
  /** Glyph in the centre, set in the serif italic. */
  glyph: string;
  /** Must include a position (`relative` or `absolute …`) — the ring is laid over it. */
  className: string;
};

const R = 64;
const CIRCUMFERENCE = Math.round(2 * Math.PI * R);

/**
 * Circular seal badge (DESIGN.md §11): ring text that turns slowly, like a packaging seal.
 * Decorative (`aria-hidden`) — its words are always available elsewhere on the page.
 * Static with reduced motion.
 */
export function SealBadge({ text, glyph, className }: SealBadgeProps) {
  const pathId = useId();
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex size-36 items-center justify-center overflow-hidden rounded-pill bg-fg text-canvas md:size-40",
        className,
      )}
    >
      <svg viewBox="0 0 160 160" className="absolute inset-0 size-full spin-slow">
        <defs>
          <path
            id={pathId}
            d={`M80,80 m-${R},0 a${R},${R} 0 1,1 ${R * 2},0 a${R},${R} 0 1,1 -${R * 2},0`}
          />
        </defs>
        <text className="fill-current text-[11px] font-medium tracking-[0.18em] uppercase">
          <textPath href={`#${pathId}`} textLength={CIRCUMFERENCE} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="font-serif text-h2 leading-none italic">{glyph}</span>
    </div>
  );
}
