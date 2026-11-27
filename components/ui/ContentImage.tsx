import Image from "next/image";
import type { CSSProperties } from "react";
import type { Image as ImageContent } from "@/lib/content/schema";
import { isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";
import { Placeholder } from "./Placeholder";

type ContentImageProps = {
  image: ImageContent;
  /** Responsive `sizes` hint — always required (CLAUDE.md §7). */
  sizes: string;
  /** Aspect-ratio class for the frame, e.g. "aspect-[4/5]". Defaults to the image's own ratio. */
  aspectClassName?: string;
  /** cover = crop to frame (cards); contain = show the whole artwork (DESIGN.md §7). */
  fit?: "cover" | "contain";
  /** Scale the image on hover of the nearest `.group` (DESIGN.md §7). */
  zoomOnHover?: boolean;
  /** Above-the-fold images only (first 1–2): loads eagerly with high priority. */
  eager?: boolean;
  /** CSS object-position when cropping, e.g. "50% 15%" to keep a face in frame. */
  objectPosition?: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * Renders a content image inside a ratio-locked, rounded frame (no layout shift).
 * TODO images render a placeholder in development and nothing in production.
 */
export function ContentImage({
  image,
  sizes,
  aspectClassName,
  fit = "cover",
  zoomOnHover = false,
  eager = false,
  objectPosition,
  className,
  style,
}: ContentImageProps) {
  if (isTodo(image.src)) {
    return (
      <Placeholder
        label={image.src}
        variant="block"
        className={cn("min-h-0", aspectClassName ?? "aspect-[4/3]", className)}
      />
    );
  }

  const ratio = image.width && image.height ? `${image.width} / ${image.height}` : undefined;

  return (
    <div
      className={cn("relative overflow-hidden rounded-md bg-paper-200", aspectClassName, className)}
      style={{ aspectRatio: aspectClassName ? undefined : ratio, ...style }}
    >
      <Image
        src={image.src}
        alt={isTodo(image.alt) ? "" : image.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        style={objectPosition ? { objectPosition } : undefined}
        className={cn(
          fit === "cover" ? "object-cover" : "object-contain",
          zoomOnHover &&
            "transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]",
        )}
      />
    </div>
  );
}
