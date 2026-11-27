import type { CSSProperties } from "react";
import { ContentImage } from "@/components/ui/ContentImage";
import { SealBadge } from "@/components/ui/SealBadge";
import { TempVisual } from "@/components/ui/TempVisual";
import type { Image as ImageContent } from "@/lib/content/schema";
import { isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";

type PhotoStackProps = {
  /** 1–3 photos of Maria; the first is the front card (her portrait). */
  photos: ImageContent[];
  /** Ring text for the seal on the front card — verified words only. */
  sealText: string;
  /** Initial used on the temporary portrait panel. */
  initial: string;
};

type Slot = {
  /** Position + width inside the stack frame. */
  position: string;
  /** Resting transform — the fanned pile. */
  rest: string;
  /** Hover transform (fine pointers) — the pile opens out. */
  spread: string;
};

/** Slot 0 is the front card. Layouts per photo count keep the pile balanced. */
const LAYOUTS: Record<1 | 2 | 3, Slot[]> = {
  1: [{ position: "left-[14%] top-[3%] w-[72%]", rest: "rotate(-2deg)", spread: "rotate(1deg)" }],
  2: [
    {
      position: "left-0 bottom-0 w-[62%] z-20",
      rest: "rotate(-3deg)",
      spread: "translate(-4%, 0) rotate(-6deg)",
    },
    {
      position: "right-0 top-0 w-[56%] z-10",
      rest: "rotate(5deg)",
      spread: "translate(5%, -2%) rotate(9deg)",
    },
  ],
  3: [
    {
      position: "left-[21%] bottom-0 w-[58%] z-30",
      rest: "rotate(-2deg)",
      spread: "translateY(-3%) rotate(0deg)",
    },
    {
      position: "left-0 top-[4%] w-[52%] z-10",
      rest: "rotate(-8deg)",
      spread: "translate(-7%, 2%) rotate(-12deg)",
    },
    {
      position: "right-0 top-0 w-[52%] z-20",
      rest: "rotate(7deg)",
      spread: "translate(7%, -2%) rotate(11deg)",
    },
  ],
};

/** Deal-in order: back cards first, the portrait lands last (DESIGN.md §14.2). */
const DEAL_ORDER = [2, 0, 1];

/**
 * About hero photo stack (DESIGN.md §11.1): Maria's photos as captioned "Fig." cards in a
 * fanned pile, with the rotating seal on her portrait. Cards deal in on load and the pile
 * opens out on hover (fine pointers, transform only). Missing photos are labelled temporary
 * panels in development and are simply left out in production.
 */
export function PhotoStack({ photos, sealText, initial }: PhotoStackProps) {
  const count = Math.min(photos.length, 3) as 1 | 2 | 3;
  if (count < 1) return null;
  const slots = LAYOUTS[count];

  return (
    <div className="group relative mx-auto aspect-[10/11] w-full max-w-[30rem] lg:max-w-none">
      {photos.slice(0, count).map((photo, i) => (
        <div
          key={i}
          className={cn("absolute animate-rise-in", slots[i].position)}
          style={{ animationDelay: `${240 + DEAL_ORDER[i] * 120}ms` }}
        >
          <figure
            className="relative [transform:var(--rest)] rounded-lg border border-border bg-surface p-2 transition-transform duration-700 ease-out-quint [@media(hover:hover)]:group-hover:[transform:var(--spread)]"
            style={{ "--rest": slots[i].rest, "--spread": slots[i].spread } as CSSProperties}
          >
            {isTodo(photo.src) ? (
              <TempVisual
                label={i === 0 ? "Maria's portrait (4:5)" : `Photo of Maria ${i + 1} (4:5)`}
                glyph={i === 0 ? initial : undefined}
                className="aspect-[4/5]"
              />
            ) : (
              <ContentImage
                image={photo}
                sizes="(min-width: 1024px) 24vw, 60vw"
                aspectClassName="aspect-[4/5]"
                eager={i === 0}
                objectPosition={i === 0 ? "50% 15%" : undefined}
              />
            )}
            <figcaption className="flex items-baseline justify-between gap-3 px-1 pt-2.5 pb-0.5 text-label text-fg-muted uppercase">
              <span className="tabular">Fig. {String(i + 1).padStart(2, "0")}</span>
              {photo.caption && !isTodo(photo.caption) && (
                <span className="truncate">{photo.caption}</span>
              )}
            </figcaption>
            {i === 0 && (
              <SealBadge
                text={sealText}
                glyph="✦"
                className="absolute -right-6 -bottom-6 size-28! md:-right-10 md:size-32!"
              />
            )}
          </figure>
        </div>
      ))}
    </div>
  );
}
