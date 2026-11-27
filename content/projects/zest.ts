import type { ImageInput, ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * ZEST — added 2026-11-27 from Maria's files (public/work/ZEST → source-material/work/ZEST).
 * Web copies (WebP, long edge ≤ 2800px; GIFs resized) in /public/images/projects/zest/.
 *
 * VERIFIED from the images: the name, logo, palette, typography and applications shown.
 * Brand statement exactly as written on image 01 of Maria’s presentation.
 *
 * ⛔ Stays a draft until Maria confirms ownership (client vs. self-initiated), her role and
 *    display permission. Categories are inferred from the images — confirm with Maria.
 */
const dir = "/images/projects/zest";

const img = {
  brandStatement: {
    src: `${dir}/zest-01-brand-statement.webp`,
    alt: "ZEST logo over a pattern of lime slices, above the brand statement about a pocket-sized fruit energy drink",
    width: 2800,
    height: 2205,
  },
  flavoursCitrus: {
    src: `${dir}/zest-02-lime-and-citrus-flavours.webp`,
    alt: "Flavour names “lime zest” and “citrus pop” beside photos of lime and orange slices",
    width: 2800,
    height: 1750,
  },
  flavoursBerry: {
    src: `${dir}/zest-03-berry-flavours.webp`,
    alt: "Flavour names “blue berry spark” and “berry blast” beside photos of blueberries and strawberries",
    width: 2800,
    height: 1751,
  },
  sachetsOnFruit: {
    src: `${dir}/zest-04-sachets-on-fruit.webp`,
    alt: "Four ZEST sachets in green, purple, pink and orange, each on a background of its fruit",
    width: 2800,
    height: 1867,
  },
  sachetRange: {
    src: `${dir}/zest-05-sachet-range.webp`,
    alt: "Four ZEST sachets on black: lime zest, citrus pop, blue berry spark and berry blast",
    width: 2800,
    height: 1867,
  },
  limeSlice: {
    src: `${dir}/zest-06-energy-that-feels-light.webp`,
    alt: "“Energy that feels light” written across a lime slice with bubbles",
    width: 2800,
    height: 1723,
  },
  colourPalette: {
    src: `${dir}/zest-07-colour-palette.webp`,
    alt: "Colour palette: four overlapping circles in purple, raspberry, orange and green on black",
    width: 2800,
    height: 1751,
  },
  logoGrid: {
    src: `${dir}/zest-08-logo-grid.webp`,
    alt: "ZEST wordmark on a grid, with the “e” drawn as a black leaf-topped fruit",
    width: 2800,
    height: 1859,
  },
  typography: {
    src: `${dir}/zest-09-typography.webp`,
    alt: "Typography page: Circular as the primary typeface, with the alphabet and fruit shapes",
    width: 2800,
    height: 1751,
  },
  logoFruit: {
    src: `${dir}/zest-10-logo-with-fruit.webp`,
    alt: "ZEST wordmark in white on black with an illustrated strawberry, blueberries, orange and lime",
    width: 2800,
    height: 1867,
  },
} satisfies Record<string, ImageInput>;

export const zest = {
  slug: "zest",
  status: "draft",

  title: "ZEST",
  summary: todo("one-line summary of the ZEST project"),
  /** PROVISIONAL — inferred from the images; keep false until Maria confirms. */
  categories: ["logo", "brand-identity", "packaging"],
  categoriesConfirmed: false,

  client: {
    name: todo("is ZEST a client project or self-initiated? client name if applicable"),
    display: "pending",
  },
  workPermission: "pending",

  year: todo("year of the ZEST project"),
  role: todo("Maria's role on ZEST"),
  services: [],
  deliverables: [],

  brief: [
    "ZEST turns the freshness of real fruit into a pocket-sized energy drink. Open the sachet like you’re peeling a fresh fruit, mix with water, and enjoy clean, zero-sugar refreshment anytime.",
  ],
  approach: [todo("ZEST — design approach, in Maria's words")],
  outcome: [todo("ZEST — outcome, in Maria's words")],
  results: [],

  cover: img.sachetRange,
  cardImage: img.logoFruit,
  showcase: [img.sachetsOnFruit, img.limeSlice],
  /** Homepage hero wall: stills that survive a tall crop (GIFs are skipped there). */
  heroImages: [
    img.sachetRange,
    img.logoFruit,
    img.sachetsOnFruit,
    img.limeSlice,
    img.colourPalette,
  ],

  gallery: [
    { layout: "full", items: [{ type: "image", ...img.brandStatement }] },
    { layout: "full", items: [{ type: "image", ...img.logoGrid }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.flavoursCitrus },
        { type: "image", ...img.flavoursBerry },
      ],
    },
    {
      layout: "two",
      items: [
        { type: "image", ...img.colourPalette },
        { type: "image", ...img.typography },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.sachetsOnFruit }] },
    { layout: "full", items: [{ type: "image", ...img.sachetRange }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.limeSlice },
        { type: "image", ...img.logoFruit },
      ],
    },
  ],
  process: [],

  /** Key colour from the project's palette (DESIGN.md §8.6). */
  brand: { color: "#60D51A", ink: "dark" },
  featured: true,
  order: 5,
} satisfies ProjectInput;
