import type { ImageInput, ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Forge — added 2026-11-27 from Maria's files (public/work/Forge → source-material/work/Forge).
 * Web copies (WebP, long edge ≤ 2800px; GIFs resized) in /public/images/projects/forge/.
 *
 * VERIFIED from the images: the name, logo, palette, typography and applications shown.
 *
 * ⛔ Stays a draft until Maria confirms ownership (client vs. self-initiated), her role and
 *    display permission. Categories are inferred from the images — confirm with Maria.
 */
const dir = "/images/projects/forge";

const img = {
  logoAnimation: {
    src: `${dir}/forge-logo-animation.gif`,
    alt: "Animated Forge “F” symbol in black on orange",
    width: 1000,
    height: 1250,
  },
  logoOnBlack: {
    src: `${dir}/forge-01-logo-on-black.webp`,
    alt: "Forge logo: the orange “F” symbol and wordmark with the line “Raising the strength bar”, on black",
    width: 2800,
    height: 1750,
  },
  symbolPhoto: {
    src: `${dir}/forge-02-symbol-with-athlete.webp`,
    alt: "The orange Forge “F” symbol framing a black-and-white photo of a man training in a gym",
    width: 2800,
    height: 1831,
  },
  flag: {
    src: `${dir}/forge-03-flag.webp`,
    alt: "Orange flag with the Forge wordmark against a dark background",
    width: 2800,
    height: 1867,
  },
  tankTop: {
    src: `${dir}/forge-04-tank-top.webp`,
    alt: "Man lifting a barbell in a black Forge tank top with orange trim, in a gym",
    width: 2800,
    height: 1960,
  },
  gymPoster: {
    src: `${dir}/forge-05-gym-poster.webp`,
    alt: "Framed Forge poster on a concrete pillar in a gym",
    width: 2800,
    height: 1867,
  },
  card: {
    src: `${dir}/forge-06-card-on-weights.webp`,
    alt: "Orange Forge card resting on a stack of weight plates",
    width: 2800,
    height: 1750,
  },
  waterBottle: {
    src: `${dir}/forge-07-water-bottle.webp`,
    alt: "Orange Forge water bottle on a dark background",
    width: 2800,
    height: 1867,
  },
  lightbox: {
    src: `${dir}/forge-08-illuminated-sign.webp`,
    alt: "Illuminated orange Forge sign above a doorway on a brick wall",
    width: 2800,
    height: 1750,
  },
  symbolConstruction: {
    src: `${dir}/forge-09-symbol-construction.webp`,
    alt: "The Forge “F” symbol drawn as an orange outline with anchor points, on black",
    width: 2240,
    height: 2800,
  },
  colourPalette: {
    src: `${dir}/forge-10-colour-palette.webp`,
    alt: "Colour palette: orange, white and black, shown as stripes over a weight plate",
    width: 2240,
    height: 2800,
  },
  typography: {
    src: `${dir}/forge-11-typography.webp`,
    alt: "Typography page: Orbitron as the primary typeface, with the alphabet, numerals and an outlined Forge wordmark in orange on black",
    width: 2800,
    height: 1750,
  },
  socialStories: {
    src: `${dir}/forge-12-social-stories.webp`,
    alt: "Three Forge social media stories with gym photography and orange headlines",
    width: 2800,
    height: 1750,
  },
} satisfies Record<string, ImageInput>;

export const forge = {
  slug: "forge",
  status: "draft",

  title: "Forge",
  summary: todo("one-line summary of the Forge project"),
  /** PROVISIONAL — inferred from the images; keep false until Maria confirms. */
  categories: ["logo", "brand-identity"],
  categoriesConfirmed: false,

  client: {
    name: todo("is Forge a client project or self-initiated? client name if applicable"),
    display: "pending",
  },
  workPermission: "pending",

  year: todo("year of the Forge project"),
  role: todo("Maria's role on Forge"),
  services: [],
  deliverables: [],

  brief: [todo("Forge — brief, in Maria's words")],
  approach: [todo("Forge — design approach, in Maria's words")],
  outcome: [todo("Forge — outcome, in Maria's words")],
  results: [],

  cover: img.tankTop,
  cardImage: img.logoOnBlack,
  showcase: [img.lightbox, img.waterBottle],
  /** Homepage hero wall: stills that survive a tall crop (GIFs are skipped there). */
  heroImages: [img.lightbox, img.waterBottle, img.card, img.flag, img.tankTop, img.gymPoster],

  gallery: [
    { layout: "full", items: [{ type: "image", ...img.logoOnBlack }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.logoAnimation },
        { type: "image", ...img.symbolConstruction },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.symbolPhoto }] },
    { layout: "full", items: [{ type: "image", ...img.typography }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.colourPalette },
        { type: "image", ...img.flag },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.tankTop }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.gymPoster },
        { type: "image", ...img.card },
      ],
    },
    {
      layout: "two",
      items: [
        { type: "image", ...img.waterBottle },
        { type: "image", ...img.lightbox },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.socialStories }] },
  ],
  process: [],

  /** Key colour from the project's palette (DESIGN.md §8.6). */
  brand: { color: "#FF4C23", ink: "dark" },
  featured: true,
  order: 4,
} satisfies ProjectInput;
