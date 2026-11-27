import type { CSSProperties } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

const rise = (step: number): CSSProperties => ({ animationDelay: `${step * 80}ms` });

/**
 * Work index header (DESIGN.md §8.4 v3): a compact title row on the canvas — eyebrow and
 * `Work` with the project count — so the grid starts near the fold.
 */
export function WorkIndexHero({ count }: { count: number }) {
  return (
    <header className="mb-(--stack-lg) border-b border-border pb-(--stack-md)">
      <Eyebrow className="animate-rise-in" style={rise(0)}>
        Selected work
      </Eyebrow>
      <Heading
        id="work-heading"
        as="h1"
        size="display"
        className="mt-(--stack-sm) flex items-start gap-3 animate-rise-in"
        style={rise(1)}
      >
        Work
        {count > 0 && (
          <span className="tabular mt-2 text-label text-fg-muted">
            ({String(count).padStart(2, "0")})
          </span>
        )}
      </Heading>
    </header>
  );
}
