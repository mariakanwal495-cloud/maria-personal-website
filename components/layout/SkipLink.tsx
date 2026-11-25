/** First focusable element on every page (DESIGN.md §4, §16). */
export function SkipLink() {
  return (
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:inline-flex focus:h-12 focus:items-center focus:rounded-pill focus:bg-ink focus:px-6 focus:text-small focus:font-semibold focus:text-paper"
    >
      Skip to content
    </a>
  );
}
