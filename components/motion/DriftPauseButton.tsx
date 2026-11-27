"use client";

import { useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/**
 * Pause / play control for the hero image drift (WCAG 2.2.2, DESIGN.md §16).
 * Sets `data-paused` on the nearest `[data-drift-root]`; CSS does the rest.
 * Hidden with reduced motion, where nothing moves.
 */
export function DriftPauseButton({ className }: { className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);

  const toggle = () => {
    const next = !paused;
    ref.current?.closest("[data-drift-root]")?.setAttribute("data-paused", String(next));
    setPaused(next);
  };

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={paused}
      onClick={toggle}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-pill border border-border bg-canvas/80 text-fg backdrop-blur-md transition-colors duration-300 ease-out-quint hover:border-fg motion-reduce:hidden",
        className,
      )}
    >
      {paused ? <PlayIcon size={16} /> : <PauseIcon size={16} />}
      <span className="sr-only">Pause image motion</span>
    </button>
  );
}
