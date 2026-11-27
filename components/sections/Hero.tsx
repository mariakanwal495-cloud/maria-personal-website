import Image from "next/image";
import type { CSSProperties } from "react";
import { DriftPauseButton } from "@/components/motion/DriftPauseButton";
import { AccentText } from "@/components/ui/AccentText";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import type { Image as ImageContent, NavItem } from "@/lib/content/schema";
import { isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";

type HeroProps = {
  name: string;
  roles: string[];
  /** Approved headline (TODO → the h1 falls back to Maria's verified name). */
  headline: string;
  subline: string;
  primaryCta: NavItem;
  /** Only passed when there is visible work to view. */
  secondaryCta?: NavItem;
  /** Images from visible projects only. */
  images: ImageContent[];
};

/** Entrance stagger (DESIGN.md §14.2 #1): 80ms between hero blocks. */
const rise = (step: number): CSSProperties => ({ animationDelay: `${step * 80}ms` });

/** Fewer than this per column and the loop would show a gap. */
const MIN_PER_COLUMN = 4;
const TILE_RATIOS = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]"];

/** Round-robin the images into columns, repeating them until each column can loop. */
function toColumns(images: ImageContent[], count: number): ImageContent[][] {
  const columns: ImageContent[][] = Array.from({ length: count }, () => []);
  const total = Math.max(images.length, count * MIN_PER_COLUMN);
  for (let i = 0; i < total; i++) columns[i % count].push(images[i % images.length]);
  return columns;
}

/**
 * Homepage hero (DESIGN.md §6.1): an inset night panel — headline, value statement and
 * CTAs on the left; Maria's work drifting in vertical columns on the right (desktop) or
 * a horizontal row (mobile / tablet). Text never sits on top of images.
 */
export function Hero({
  name,
  roles,
  headline,
  subline,
  primaryCta,
  secondaryCta,
  images,
}: HeroProps) {
  const hasHeadline = !isTodo(headline);
  const hasImages = images.length > 0;

  return (
    <section aria-labelledby="hero-heading" className="px-(--hero-inset) pt-1 md:pt-2">
      <div
        data-theme="night"
        data-drift-root
        className={cn(
          "relative isolate overflow-hidden rounded-lg",
          // Full-height panel only when there is work to fill it.
          hasImages && "lg:min-h-[min(calc(100svh-var(--header-h)-1rem),60rem)]",
        )}
      >
        {/* Inner padding minus the inset keeps the text aligned with the header's wordmark. */}
        <div
          className="container-page grid lg:min-h-[inherit] lg:grid-cols-12 lg:gap-(--gutter)"
          style={{ paddingInline: "calc(var(--page-margin) - var(--hero-inset))" }}
        >
          <div
            className={cn(
              "flex flex-col justify-center py-(--section-y)",
              hasImages ? "lg:col-span-7 xl:col-span-6" : "lg:col-span-10",
            )}
          >
            <Eyebrow className="animate-rise-in" style={rise(0)}>
              {hasHeadline ? `${name} — ${roles.join(" · ")}` : roles.join(" · ")}
            </Eyebrow>
            <Heading
              id="hero-heading"
              as="h1"
              size="display"
              accentEm
              className="mt-(--stack-md) max-w-[15ch] animate-rise-in"
              style={rise(1)}
            >
              {hasHeadline ? <AccentText text={headline} /> : name}
            </Heading>

            {!isTodo(subline) && (
              <Text
                variant="lead"
                tone="soft"
                className="mt-(--stack-md) max-w-[38ch] animate-rise-in"
                style={rise(2)}
              >
                {subline}
              </Text>
            )}

            <div
              className="mt-(--stack-lg) flex animate-rise-in flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              style={rise(3)}
            >
              <ButtonLink href={primaryCta.href} size="lg" variant="accent" icon>
                {primaryCta.label}
              </ButtonLink>
              {secondaryCta && (
                <ButtonLink href={secondaryCta.href} size="lg" variant="secondary">
                  {secondaryCta.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>

        {hasImages && (
          <div role="group" aria-label="Selected work images">
            <HeroColumns images={images} />
            <HeroRow images={images} />
            <DriftPauseButton className="absolute right-3 bottom-3 z-10 md:right-4 md:bottom-4" />
          </div>
        )}
      </div>
    </section>
  );
}

/** Desktop: 2–3 columns drifting in opposite directions, bleeding off the panel's right edge. */
function HeroColumns({ images }: { images: ImageContent[] }) {
  const columns = toColumns(images, 3);
  return (
    <div
      data-drift-area
      className="absolute inset-y-0 right-0 hidden w-[44%] gap-4 drift-mask-y pr-4 lg:flex xl:w-[46%]"
    >
      {columns.map((column, c) => (
        <div key={c} className={cn("min-w-0 flex-1 overflow-hidden", c === 2 && "hidden xl:block")}>
          <ul className={cn("flex flex-col gap-4", c % 2 === 0 ? "drift-up" : "drift-down")}>
            {[...column, ...column].map((image, i) => (
              <li key={i} aria-hidden={i >= column.length || undefined}>
                <HeroTile
                  image={image}
                  ratio={TILE_RATIOS[(i + c) % TILE_RATIOS.length]}
                  sizes="(min-width: 1280px) 15vw, 21vw"
                  eager={i === 0 && c < 2}
                  decorative={i >= column.length}
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Mobile / tablet: one row drifting sideways below the text. */
function HeroRow({ images }: { images: ImageContent[] }) {
  const row = toColumns(images, 1)[0];
  return (
    <div data-drift-area className="overflow-hidden drift-mask-x pb-(--stack-lg) lg:hidden">
      <ul className="flex w-max drift-left gap-3 md:gap-4">
        {[...row, ...row].map((image, i) => (
          <li key={i} aria-hidden={i >= row.length || undefined} className="h-48 md:h-64">
            <HeroTile
              image={image}
              ratio={TILE_RATIOS[i % TILE_RATIOS.length]}
              sizes="(min-width: 768px) 30vw, 45vw"
              decorative={i >= row.length}
              className="h-full w-auto"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function HeroTile({
  image,
  ratio,
  sizes,
  eager = false,
  decorative = false,
  className,
}: {
  image: ImageContent;
  ratio: string;
  sizes: string;
  eager?: boolean;
  decorative?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-md bg-night-surface", ratio, className)}>
      <Image
        src={image.src}
        alt={decorative || isTodo(image.alt) ? "" : image.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="object-cover"
      />
    </div>
  );
}
