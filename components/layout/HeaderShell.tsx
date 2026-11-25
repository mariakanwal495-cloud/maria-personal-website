"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Sticky header behaviour (DESIGN.md §4):
 * - transparent at the top, blurred paper background + hairline after 8px of scroll
 * - hides on scroll down, reveals on scroll up
 * - never hidden while something inside it has keyboard focus (CSS: has-[:focus-visible])
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      setScrolled(y > 8);
      const delta = y - lastY;
      if (Math.abs(delta) < 6) return; // ignore jitter
      setHidden(delta > 0 && y > 160);
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      data-hidden={hidden}
      className={
        "sticky top-0 z-50 border-b border-transparent " +
        "transition-[translate,background-color,border-color] duration-300 ease-out-quint " +
        "data-[scrolled=true]:border-border data-[scrolled=true]:bg-canvas/85 data-[scrolled=true]:backdrop-blur-md " +
        "has-[:focus-visible]:translate-y-0! data-[hidden=true]:-translate-y-full"
      }
    >
      {children}
    </header>
  );
}
