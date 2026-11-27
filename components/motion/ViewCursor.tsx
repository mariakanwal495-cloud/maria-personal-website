"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Custom "View" cursor over project media (DESIGN.md §8.3): an 88px ink circle that
 * follows the pointer with a light lerp. Fine pointers only, off with reduced motion.
 * Purely decorative — the links inside keep their own focus styles and names.
 */
export function ViewCursor({
  children,
  label = "View",
  className,
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  const enabled = useMediaQuery(QUERY);
  const area = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = area.current;
    const cursor = dot.current;
    if (!enabled || !el || !cursor) return;

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let frame = 0;
    let shown = false;

    const render = () => {
      x += (tx - x) * 0.15;
      y += (ty - y) * 0.15;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(render) : 0;
    };
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      tx = event.clientX - rect.left;
      ty = event.clientY - rect.top;
      if (!shown) {
        x = tx;
        y = ty;
        shown = true;
        cursor.dataset.visible = "true";
      }
      if (!frame) frame = requestAnimationFrame(render);
    };
    const leave = () => {
      shown = false;
      cursor.dataset.visible = "false";
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return (
    <div
      ref={area}
      className={cn("relative", enabled && "cursor-none [&_*]:cursor-none", className)}
    >
      {children}
      {enabled && (
        <div
          ref={dot}
          aria-hidden="true"
          data-visible="false"
          className="group/cursor pointer-events-none absolute top-0 left-0 z-10"
        >
          <span className="flex size-22 scale-0 items-center justify-center rounded-pill bg-ink text-small font-semibold text-paper opacity-0 transition-[scale,opacity] duration-300 ease-out-quint group-data-[visible=true]/cursor:scale-100 group-data-[visible=true]/cursor:opacity-100">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
