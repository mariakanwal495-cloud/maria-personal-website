"use client";

import { useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from "react";

type Indicator = { x: number; w: number; visible: boolean; instant: boolean };

/**
 * Desktop nav island (DESIGN.md §4): a compact night pill around the links, with a
 * highlight that glides to whichever link is hovered or keyboard-focused.
 * The links themselves are server-rendered children; this leaf only moves the highlight.
 */
export function NavIsland({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState<Indicator>({ x: 0, w: 0, visible: false, instant: true });

  const moveTo = (target: EventTarget) => {
    const link = (target as HTMLElement).closest("a");
    const root = rootRef.current;
    if (!link || !root || !root.contains(link)) return;
    const a = link.getBoundingClientRect();
    const r = root.getBoundingClientRect();
    // Appear in place the first time; glide only between links.
    setInd((prev) => ({ x: a.left - r.left, w: a.width, visible: true, instant: !prev.visible }));
  };

  const hide = () => setInd((prev) => ({ ...prev, visible: false }));

  return (
    <div
      ref={rootRef}
      data-theme="night"
      onPointerOver={(e: PointerEvent) => moveTo(e.target)}
      onPointerLeave={hide}
      onFocus={(e: FocusEvent) => moveTo(e.target)}
      onBlur={(e: FocusEvent) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) hide();
      }}
      className="relative rounded-pill border border-night-line p-1 shadow-hover"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1 left-0 rounded-pill bg-night-line ease-out-quint"
        style={{
          width: ind.w,
          transform: `translateX(${ind.x}px)`,
          opacity: ind.visible ? 1 : 0,
          transitionProperty: ind.instant ? "opacity" : "transform, width, opacity",
          transitionDuration: "300ms",
        }}
      />
      {children}
    </div>
  );
}
