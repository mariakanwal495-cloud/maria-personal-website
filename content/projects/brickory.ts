import type { ImageInput, ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Brickory — added 2026-11-27 from Maria's files (public/work/Brickory → source-material/work/Brickory).
 * Web copies (WebP, long edge ≤ 2800px; GIFs resized) in /public/images/projects/brickory/.
 *
 * VERIFIED from the images: the name, logo, palette, typography and applications shown.
 * Brand statement exactly as written on image 02 of Maria’s presentation.
 *
 * ⛔ Stays a draft until Maria confirms ownership (client vs. self-initiated), her role and
 *    display permission. Categories are inferred from the images — confirm with Maria.
 */
const dir = "/images/projects/brickory";

const img = {
  logoOnNavy: {
    src: `${dir}/brickory-01-logo-on-navy.webp`,
    alt: "Brickory logo: a yellow outline of two stacked bricks beside the yellow wordmark and the line “laid right, brick by brick”, on navy",
    width: 2800,
    height: 1750,
  },
  brandStatement: {
    src: `${dir}/brickory-02-brand-statement.webp`,
    alt: "Brand statement describing Brickory as a design-led studio for brick-based construction and exterior design, with key phrases highlighted in yellow",
    width: 2800,
    height: 1750,
  },
  wordmarkConstruction: {
    src: `${dir}/brickory-03-wordmark-construction.webp`,
    alt: "The Brickory wordmark in muted navy on a navy background, overlaid with construction guide lines",
    width: 2800,
    height: 1750,
  },
  colourPalette: {
    src: `${dir}/brickory-04-colour-palette.webp`,
    alt: "Colour palette: yellow, navy and white, each shown as a brick shape",
    width: 2800,
    height: 1750,
  },
  typography: {
    src: `${dir}/brickory-05-typography.webp`,
    alt: "Typography page: Nature as the primary typeface, with the alphabet, numerals and symbols in yellow on navy",
    width: 2800,
    height: 1750,
  },
  businessCards: {
    src: `${dir}/brickory-06-business-cards.webp`,
    alt: "Yellow, navy and white Brickory business cards laid out in a diagonal grid",
    width: 2800,
    height: 1867,
  },
  brandPattern: {
    src: `${dir}/brickory-07-brand-pattern.webp`,
    alt: "Brand pattern: rows of yellow brick shapes on navy",
    width: 2800,
    height: 1750,
  },
  flags: {
    src: `${dir}/brickory-08-flags.webp`,
    alt: "Three Brickory flags in navy and yellow against a cloudy sky",
    width: 2800,
    height: 1867,
  },
  billboard: {
    src: `${dir}/brickory-09-billboard.webp`,
    alt: "Yellow Brickory billboard reading “Thoughtful Brickwork for Strong Exteriors” on a dark wall",
    width: 2800,
    height: 1867,
  },
  logoAnimation: {
    src: `${dir}/brickory-logo-animation.gif`,
    alt: "Animation of the Brickory brick symbol in white outline over a photo of a red-brick building",
    width: 1000,
    height: 625,
  },
} satisfies Record<string, ImageInput>;

export const brickory = {
  slug: "brickory",
  status: "draft",

  title: "Brickory",
  summary: todo("one-line summary of the Brickory project"),
  /** PROVISIONAL — inferred from the images; keep false until Maria confirms. */
  categories: ["logo", "brand-identity"],
  categoriesConfirmed: false,

  client: {
    name: todo("is Brickory a client project or self-initiated? client name if applicable"),
    display: "pending",
  },
  workPermission: "pending",

  year: todo("year of the Brickory project"),
  role: todo("Maria's role on Brickory"),
  services: [],
  deliverables: [],

  brief: [
    "Brickory is a design-led studio specializing in brick-based construction and exterior design. We focus on creating spaces defined by clarity, structure, and lasting value, approaching every project with careful planning, material honesty, and precise detailing to shape durable, functional builds made to endure.",
  ],
  approach: [todo("Brickory — design approach, in Maria's words")],
  outcome: [todo("Brickory — outcome, in Maria's words")],
  results: [],

  cover: img.flags,
  cardImage: img.logoOnNavy,
  showcase: [img.businessCards, img.billboard],
  /** Homepage hero wall: stills that survive a tall crop (GIFs are skipped there). */
  heroImages: [img.flags, img.businessCards, img.billboard, img.brandPattern],

  gallery: [
    { layout: "full", items: [{ type: "image", ...img.logoOnNavy }] },
    { layout: "full", items: [{ type: "image", ...img.brandStatement }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.wordmarkConstruction },
        { type: "image", ...img.colourPalette },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.typography }] },
    { layout: "full", items: [{ type: "image", ...img.businessCards }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.brandPattern },
        { type: "image", ...img.logoAnimation },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.flags }] },
    { layout: "full", items: [{ type: "image", ...img.billboard }] },
  ],
  process: [],

  /** Key colour from the project's palette (DESIGN.md §8.6). */
  brand: { color: "#FFCE00", ink: "dark" },
  featured: true,
  order: 7,
} satisfies ProjectInput;
