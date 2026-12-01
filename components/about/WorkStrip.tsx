import { DriftPauseButton } from "@/components/motion/DriftPauseButton";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Image as ImageContent } from "@/lib/content/schema";

type WorkStripProps = {
  /** Images from visible projects only. */
  images: ImageContent[];
  href: string;
};

const RATIOS = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]"];
/** Fewer tiles than this and the loop would show a gap on wide screens. */
const MIN_TILES = 8;

/**
 * A drifting row of her real work between the personal sections (DESIGN.md §11.1) —
 * same drift as the hero row, with a pause button; static with reduced motion.
 * Tiles are not links (keeps tab stops low); "View all work" is the action.
 */
export function WorkStrip({ images, href }: WorkStripProps) {
  if (images.length === 0) return null;
  const row = Array.from(
    { length: Math.max(images.length, MIN_TILES) },
    (_, i) => images[i % images.length],
  );

  return (
    <section aria-labelledby="about-work-heading" data-drift-root className="pb-(--section-y)">
      <Container className="mb-(--stack-md) flex flex-wrap items-center justify-between gap-x-4">
        <Eyebrow as="h2" id="about-work-heading">
          Selected work
        </Eyebrow>
        <ArrowLink href={href}>View all work</ArrowLink>
      </Container>

      <div className="relative">
        <div data-drift-area className="overflow-hidden drift-mask-x">
          <ul className="flex w-max drift-left gap-3 md:gap-4">
            {[...row, ...row].map((image, i) => {
              const copy = i >= images.length;
              return (
                <li key={i} aria-hidden={copy || undefined} className="h-56 md:h-80">
                  <ContentImage
                    image={copy ? { ...image, alt: "" } : image}
                    sizes="(min-width: 768px) 26vw, 45vw"
                    aspectClassName={RATIOS[i % RATIOS.length]}
                    className="h-full w-auto"
                  />
                </li>
              );
            })}
          </ul>
        </div>
        <DriftPauseButton className="absolute right-3 bottom-3 z-10 md:right-4 md:bottom-4" />
      </div>
    </section>
  );
}
