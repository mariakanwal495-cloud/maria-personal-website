"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Sticky header behaviour (DESIGN.md §4):
 * - a floating "island": the bar inside is a pill; it gains a raised surface after 8px of scroll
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
      id="top"
      data-scrolled={scrolled}
      data-hidden={hidden}
      className={
        "group/header sticky top-0 z-50 flex h-(--header-h) items-center " +
        "transition-[translate] duration-300 ease-out-quint " +
        "has-[:focus-visible]:translate-y-0! data-[hidden=true]:-translate-y-[120%]"
      }
    >
      {children}
    </header>
  );
}
