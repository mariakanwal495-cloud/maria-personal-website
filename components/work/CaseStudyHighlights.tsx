import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { isTodo, type Image } from "@/lib/content";

const MIN_IMAGES = 3;

/**
 * Highlights (DESIGN.md §8.5 v2): the project's strongest stills in one swipeable row with
 * scroll snap — each at its own ratio and the same height, bleeding off the right edge so
 * it reads as "there's more". Native scrolling (touch, trackpad, keyboard via focus).
 */
export function CaseStudyHighlights({ images, title }: { images: Image[]; title: string }) {
  const stills = images.filter((img) => !isTodo(img.src) && !img.src.endsWith(".gif"));
  if (stills.length < MIN_IMAGES) return null;

  return (
    <section aria-labelledby="highlights-heading" className="py-(--section-y-sm)">
      <Container>
        <div className="mb-(--stack-md) flex items-end justify-between gap-4 border-b border-border-strong pb-(--stack-sm)">
          <h2
            id="highlights-heading"
            className="flex items-center gap-3 text-label text-fg-muted uppercase"
          >
            <span aria-hidden="true" className="size-2.5 rounded-pill bg-(--brand)" />
            Highlights <span className="tabular">({String(stills.length).padStart(2, "0")})</span>
          </h2>
          <p aria-hidden="true" className="text-label text-fg-muted uppercase">
            Scroll →
          </p>
        </div>
      </Container>

      <div
        role="region"
        aria-label={`${title} highlights, scrollable`}
        tabIndex={0}
        className="flex snap-x snap-mandatory scroll-px-(--page-margin) [scrollbar-width:none] gap-3 overflow-x-auto px-(--page-margin) pb-2 outline-offset-4 md:gap-4 xl:scroll-px-[max(var(--page-margin),calc((100vw-var(--content-max))/2))] xl:px-[max(var(--page-margin),calc((100vw-var(--content-max))/2))] [&::-webkit-scrollbar]:hidden"
      >
        {stills.map((image) => (
          <div
            key={image.src}
            className="h-[min(62svh,34rem)] shrink-0 snap-start md:h-[min(70svh,40rem)]"
          >
            <ContentImage
              image={image}
              sizes="(min-width: 768px) 60vw, 85vw"
              className="h-full w-auto"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
