import type { CSSProperties } from "react";
import { RevealWords } from "@/components/motion/RevealWords";
import { ContentImage } from "@/components/ui/ContentImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { SealBadge } from "@/components/ui/SealBadge";
import { Text } from "@/components/ui/Text";
import type { Project } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";
import { brandStyle } from "./brand";

const rise = (step: number): CSSProperties => ({ animationDelay: `${step * 80}ms` });
const pad = (n: number) => String(n).padStart(2, "0");

/** Fine-pointer hover only (DESIGN.md §15). */
const hover = "[@media(hover:hover)_and_(pointer:fine)]:group-hover/stack";

/**
 * The fanned stack, back to front: resting position + the spread on hover (transform only).
 * Back cards are dealt in first, the front card last.
 */
const CARDS = [
  {
    place: "left-0 top-[14%]",
    rest: "-rotate-[9deg]",
    spread: `${hover}:-translate-x-[14%] ${hover}:-rotate-[14deg]`,
  },
  {
    place: "right-0 top-[6%]",
    rest: "rotate-[8deg]",
    spread: `${hover}:translate-x-[14%] ${hover}:rotate-[13deg]`,
  },
  {
    place: "left-1/2 top-0 -translate-x-1/2",
    rest: "-rotate-[1deg]",
    spread: `${hover}:-translate-y-[4%] ${hover}:rotate-0`,
  },
] as const;

type WorkIndexHeroProps = {
  count: number;
  /** Approved one-line positioning (e.g. the footer line); omitted while a TODO. */
  intro?: string;
  /** Disciplines with visible work, e.g. ["Logo", "Brand Identity", "Packaging"]. */
  disciplines: string[];
  /** Up to three projects whose card images form the stack (desktop only, decorative). */
  stack: Project[];
  /** Ring text for the seal (verified role + services). */
  sealText: string;
};

/**
 * Work index header (DESIGN.md §8.4 v4): title column — eyebrow with the count, `Selected
 * work` at display-xl whose words rise in, the approved one-liner — beside a fanned stack
 * of three real project cards on their key colours that spreads on hover, with the seal.
 * A meta row closes it: project count and disciplines. Compact on mobile (no stack).
 */
export function WorkIndexHero({ count, intro, disciplines, stack, sealText }: WorkIndexHeroProps) {
  const cards = stack.slice(0, CARDS.length);

  return (
    <header className="mb-(--stack-lg)">
      <div className="grid gap-(--stack-lg) lg:grid-cols-12 lg:items-center lg:gap-(--gutter)">
        <div className={cards.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}>
          <Eyebrow className="animate-rise-in" style={rise(0)}>
            Portfolio
          </Eyebrow>
          <Heading
            id="work-heading"
            as="h1"
            size="display-xl"
            accentEm
            className="mt-(--stack-md) max-w-[10ch]"
          >
            <RevealWords text="Selected *work*" mode="enter" delay={80} />
          </Heading>
          {intro && !isTodo(intro) && (
            <Text
              variant="lead"
              tone="soft"
              className="mt-(--stack-md) max-w-[34ch] animate-rise-in"
              style={rise(3)}
            >
              {intro}
            </Text>
          )}
        </div>

        {cards.length > 0 && (
          <div aria-hidden="true" className="relative hidden lg:col-span-5 lg:block">
            <div className="group/stack relative mx-auto aspect-[6/5] w-[88%] max-w-[28rem]">
              {cards.map((project, i) => {
                const card = CARDS[CARDS.length - cards.length + i];
                return (
                  <div
                    key={project.slug}
                    className={cn("absolute w-[48%] animate-rise-in", card.place)}
                    style={rise(2 + i)}
                  >
                    <div
                      style={brandStyle(project)}
                      className={cn(
                        "rounded-md bg-(--brand) p-2 shadow-hover transition-[rotate,translate] duration-700 ease-out-quint",
                        card.rest,
                        card.spread,
                      )}
                    >
                      <ContentImage
                        image={{ ...(project.cardImage ?? project.cover), alt: "" }}
                        sizes="(min-width: 1024px) 15vw, 50vw"
                        aspectClassName="aspect-[4/5]"
                        className="rounded-sm"
                      />
                    </div>
                  </div>
                );
              })}
              <div className="absolute -bottom-6 -left-4 animate-rise-in" style={rise(6)}>
                <SealBadge text={sealText} glyph="✦" className="relative" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Meta row: facts derived from the visible projects only. */}
      <div
        className="mt-(--stack-lg) flex animate-rise-in flex-wrap items-center justify-between gap-x-8 gap-y-3 border-y border-border py-(--stack-sm) text-label text-fg-muted uppercase"
        style={rise(4)}
      >
        <p>
          Index <span className="tabular text-fg">— {pad(count)}</span> projects
        </p>
        {disciplines.length > 0 && (
          <p className="flex flex-wrap items-center gap-x-3">
            {disciplines.map((label, i) => (
              <span key={label} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="text-accent-text">
                    ✦
                  </span>
                )}
                {label}
              </span>
            ))}
          </p>
        )}
      </div>
    </header>
  );
}
