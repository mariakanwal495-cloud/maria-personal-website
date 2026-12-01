import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";

const COLUMNS = { full: "", two: "md:grid-cols-2", three: "md:grid-cols-3" } as const;
const SIZES = {
  full: "(min-width: 1280px) 1216px, 100vw",
  two: "(min-width: 768px) 50vw, 100vw",
  three: "(min-width: 768px) 33vw, 100vw",
} as const;

/**
 * Case-study gallery (DESIGN.md §8.5 step 5): the full presentation in rows of one, two or
 * three, each image whole at its own ratio (boards are never cropped). Each row rises in
 * as it scrolls into view.
 */
export function Gallery({ rows, title }: { rows: Project["gallery"]; title: string }) {
  if (rows.length === 0) return null;
  const count = rows.reduce((total, row) => total + row.items.length, 0);

  return (
    <section aria-labelledby="gallery-heading" className="pb-(--section-y-sm)">
      <Container>
        <div className="mb-(--stack-md) flex items-end justify-between gap-4 border-b border-border-strong pb-(--stack-sm)">
          <h2
            id="gallery-heading"
            className="flex items-center gap-3 text-label text-fg-muted uppercase"
          >
            <span aria-hidden="true" className="size-2.5 rounded-pill bg-(--brand)" />
            The full identity
          </h2>
          <p className="tabular text-label whitespace-nowrap text-fg-muted uppercase">
            <span className="max-sm:hidden">{title} · </span>
            {String(count).padStart(2, "0")} pieces
          </p>
        </div>

        <div className="flex flex-col gap-3 md:gap-4">
          {rows.map((row, r) => (
            <div
              key={r}
              className={cn("grid reveal items-start gap-3 md:gap-4", COLUMNS[row.layout])}
            >
              {row.items.map((item) =>
                item.type === "image" ? (
                  <ContentImage key={item.src} image={item} sizes={SIZES[row.layout]} />
                ) : null,
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
