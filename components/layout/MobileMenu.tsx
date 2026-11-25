"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/Icon";

type MobileMenuProps = {
  /** Wordmark shown in the menu's top bar. */
  brand: ReactNode;
  /** Server-rendered navigation (NavList variant="mobile"). */
  nav: ReactNode;
  /** CTA / contact details at the bottom of the menu. */
  footer?: ReactNode;
};

/**
 * Full-screen mobile menu (DESIGN.md §4) built on a native modal <dialog>:
 * the browser provides the focus trap, inert background, Esc to close
 * and focus return to the trigger. Body scroll is locked while open.
 */
export function MobileMenu({ brand, nav, footer }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => dialogRef.current?.close(), []);

  const show = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    setOpen(true);
  };

  const handleClose = () => {
    document.documentElement.style.overflow = "";
    setOpen(false);
    // Return focus to the trigger explicitly (not every open path focuses it first).
    triggerRef.current?.focus();
  };

  // Navigating via a link inside the menu closes it.
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if ((event.target as HTMLElement).closest("a")) close();
  };

  // Close if the viewport grows to the desktop layout while open.
  useEffect(() => {
    const desktop = window.matchMedia("(width >= 64rem)");
    const onChange = (e: MediaQueryListEvent) => e.matches && close();
    desktop.addEventListener("change", onChange);
    return () => {
      desktop.removeEventListener("change", onChange);
      document.documentElement.style.overflow = "";
    };
  }, [close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={show}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        className="inline-flex size-11 items-center justify-center rounded-pill border-[1.5px] border-border-strong text-fg transition-colors duration-300 hover:border-fg lg:hidden"
      >
        <MenuIcon />
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Menu"
        data-theme="night"
        onClose={handleClose}
        onClick={handleClick}
        className={
          "group/menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none p-0 backdrop:bg-transparent " +
          "opacity-0 transition-[opacity,display,overlay] transition-discrete duration-300 ease-out-quint " +
          "open:opacity-100 starting:open:opacity-0"
        }
      >
        <div className="container-page flex min-h-full flex-col">
          <div className="flex h-(--header-h) items-center justify-between">
            {brand}
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center rounded-pill border-[1.5px] border-border-strong text-fg transition-colors duration-300 hover:border-fg"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Main" className="flex-1 pt-10">
            {nav}
          </nav>

          {footer && (
            <div className="pt-10 pb-[max(2rem,env(safe-area-inset-bottom))]">{footer}</div>
          )}
        </div>
      </dialog>
    </>
  );
}
