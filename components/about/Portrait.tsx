import { ContentImage } from "@/components/ui/ContentImage";
import { SealBadge } from "@/components/ui/SealBadge";
import { TempVisual } from "@/components/ui/TempVisual";
import type { Image as ImageContent } from "@/lib/content/schema";
import { isTodo } from "@/lib/content/todo";

type PortraitProps = {
  /** Maria's portrait — the only photo of her on the page (her choice). */
  photo: ImageContent;
  /** Ring text for the seal — verified words only. */
  sealText: string;
  /** Her name, for the caption and the temporary panel. */
  name: string;
};

/**
 * About hero portrait (DESIGN.md §11.1): one captioned "Fig. 01" print, slightly tilted,
 * over a hairline frame offset the other way — depth without a second photo. Deals in on
 * load; on fine-pointer hover the print straightens and the frame settles (transform only).
 */
export function Portrait({ photo, sealText, name }: PortraitProps) {
  return (
    <div className="group relative mx-auto w-full max-w-[26rem] animate-rise-in [animation-delay:240ms] lg:mr-0">
      <div
        aria-hidden
        className="absolute inset-0 rotate-[4deg] rounded-lg border border-border transition-transform duration-700 ease-out-quint [@media(hover:hover)]:group-hover:rotate-[2deg]"
      />
      <figure className="relative -rotate-2 rounded-lg border border-border bg-surface p-2 transition-transform duration-700 ease-out-quint [@media(hover:hover)]:group-hover:rotate-0">
        {isTodo(photo.src) ? (
          <TempVisual
            label="Maria's portrait (4:5)"
            glyph={name.charAt(0)}
            className="aspect-[4/5]"
          />
        ) : (
          <ContentImage
            image={photo}
            sizes="(min-width: 1024px) 26rem, 90vw"
            aspectClassName="aspect-[4/5]"
            eager
            objectPosition="50% 15%"
          />
        )}
        <figcaption className="flex items-baseline justify-between gap-3 px-1 pt-2.5 pb-0.5 text-label text-fg-muted uppercase">
          <span className="tabular">Fig. 01</span>
          <span className="truncate">{name}</span>
        </figcaption>
        <SealBadge
          text={sealText}
          glyph="✦"
          className="absolute -right-6 -bottom-6 size-28! md:-right-10 md:size-32!"
        />
      </figure>
    </div>
  );
}
