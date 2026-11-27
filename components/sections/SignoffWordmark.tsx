import { cn } from "@/lib/utils";

// Fine pointers only; the rise is skipped with reduced motion (the colour change stays).
const letterClass = cn(
  "inline-block transition-[translate,color] duration-500 ease-out-quint",
  "[@media(hover:hover)]:hover:text-accent",
  "[@media(hover:hover)]:motion-safe:hover:-translate-y-[14%]",
  // Neighbours of the hovered letter lift halfway.
  "[@media(hover:hover)]:motion-safe:[&:has(+span:hover)]:-translate-y-[6%]",
  "[@media(hover:hover)]:motion-safe:[span:hover+&]:-translate-y-[6%]",
);

/**
 * Sign-off wordmark (DESIGN.md §12.1): Maria's name at `signoff` size, under the CTA band
 * headline. On fine pointers the hovered letter rises and turns
 * accent while its neighbours lift a little — a small wave. Decorative: the real, linked
 * wordmark is in the header and footer.
 */
export function SignoffWordmark({ name }: { name: string }) {
  const letters = [...name];

  return (
    <div aria-hidden="true" className="reveal overflow-hidden select-none">
      {/* Top padding leaves room for the hover rise inside the clip. */}
      <p className="flex pt-[0.16em] pb-[0.04em] text-signoff font-medium text-fg">
        {letters.map((letter, i) => (
          <span key={i} className={letterClass}>
            {letter}
          </span>
        ))}
        <span className={cn(letterClass, "text-accent")}>.</span>
      </p>
    </div>
  );
}
