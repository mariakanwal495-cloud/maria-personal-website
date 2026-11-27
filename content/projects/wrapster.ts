import type { ImageInput, ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Wrapster — added 2026-11-27 from Maria's files (public/work/Wrapster → source-material/work/Wrapster).
 * Web copies (WebP, long edge ≤ 2800px; GIFs resized) in /public/images/projects/wrapster/.
 *
 * VERIFIED from the images: the name, logo, palette, typography and applications shown.
 *
 * ⛔ Stays a draft until Maria confirms ownership (client vs. self-initiated), her role and
 *    display permission. Categories are inferred from the images — confirm with Maria.
 */
const dir = "/images/projects/wrapster";

const img = {
  staffTshirts: {
    src: `${dir}/wrapster-01-staff-tshirts.webp`,
    alt: "Two cooks seen from behind in Wrapster T-shirts, one reading “I don’t talk, I wrap”, in a kitchen",
    width: 2178,
    height: 2800,
  },
  takeawayBag: {
    src: `${dir}/wrapster-02-takeaway-bag.webp`,
    alt: "Man in sunglasses biting a burger, holding a Wrapster takeaway bag printed with “Burgers”",
    width: 2240,
    height: 2800,
  },
  posterAndPackaging: {
    src: `${dir}/wrapster-03-poster-and-packaging.webp`,
    alt: "“Best tacos in the town” Wrapster poster on concrete steps beside a burger box, fries and a cup",
    width: 2240,
    height: 2800,
  },
  wrapsPoster: {
    src: `${dir}/wrapster-04-wraps-poster.webp`,
    alt: "Wrapster poster: a hand holding a wrap above the word “Wraps” in orange",
    width: 2240,
    height: 2800,
  },
  logoSketch: {
    src: `${dir}/wrapster-05-logo-sketch.webp`,
    alt: "Pencil sketch of the Wrapster lettering on textured paper",
    width: 2240,
    height: 2800,
  },
  hangingSign: {
    src: `${dir}/wrapster-06-hanging-sign.webp`,
    alt: "Round illuminated Wrapster sign on a dark wall at night",
    width: 2178,
    height: 2800,
  },
  tacosCampaign: {
    src: `${dir}/wrapster-07-tacos-campaign.webp`,
    alt: "“Best tacos in the town” campaign visual: a taco bursting with fillings beside the Wrapster logo",
    width: 2800,
    height: 1855,
  },
  wrapsBanner: {
    src: `${dir}/wrapster-08-wraps-banner.webp`,
    alt: "Two wraps on dark paper beside the Wrapster logo",
    width: 2800,
    height: 1575,
  },
  colourPalette: {
    src: `${dir}/wrapster-09-colour-palette.webp`,
    alt: "Colour palette: cream, orange-red and dark brown swatches",
    width: 2800,
    height: 1575,
  },
  logoOnOrange: {
    src: `${dir}/wrapster-11-logo-on-orange.webp`,
    alt: "Wrapster logo: chunky lettering with the line “Made for big mouths”, in white and dark brown on orange-red",
    width: 2800,
    height: 1575,
  },
  logoOnDark: {
    src: `${dir}/wrapster-12-logo-on-dark.webp`,
    alt: "Wrapster logo in white and orange-red on dark brown",
    width: 2800,
    height: 1575,
  },
  logoOnCream: {
    src: `${dir}/wrapster-13-logo-on-cream.webp`,
    alt: "Wrapster logo in orange-red and dark brown on cream",
    width: 2800,
    height: 1575,
  },
  brandPattern: {
    src: `${dir}/wrapster-14-brand-pattern.webp`,
    alt: "Brand pattern: repeated Wrapster logos in orange-red on cream",
    width: 2800,
    height: 1855,
  },
  logoAnimation: {
    src: `${dir}/wrapster-logo-animation.gif`,
    alt: "Animated Wrapster logo on cream",
    width: 1200,
    height: 676,
  },
} satisfies Record<string, ImageInput>;

export const wrapster = {
  slug: "wrapster",
  status: "draft",

  title: "Wrapster",
  summary: todo("one-line summary of the Wrapster project"),
  /** PROVISIONAL — inferred from the images; keep false until Maria confirms. */
  categories: ["logo", "brand-identity", "packaging"],
  categoriesConfirmed: false,

  client: {
    name: todo("is Wrapster a client project or self-initiated? client name if applicable"),
    display: "pending",
  },
  workPermission: "pending",

  year: todo("year of the Wrapster project"),
  role: todo("Maria's role on Wrapster"),
  services: [],
  deliverables: [],

  brief: [todo("Wrapster — brief, in Maria's words")],
  approach: [todo("Wrapster — design approach, in Maria's words")],
  outcome: [todo("Wrapster — outcome, in Maria's words")],
  results: [],

  cover: img.tacosCampaign,
  cardImage: img.logoOnOrange,
  showcase: [img.takeawayBag, img.staffTshirts],
  /** Homepage hero wall: stills that survive a tall crop (GIFs are skipped there). */
  heroImages: [
    img.logoOnOrange,
    img.takeawayBag,
    img.staffTshirts,
    img.hangingSign,
    img.wrapsPoster,
    img.posterAndPackaging,
  ],

  gallery: [
    { layout: "full", items: [{ type: "image", ...img.logoOnOrange }] },
    { layout: "full", items: [{ type: "image", ...img.logoAnimation }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.logoOnDark },
        { type: "image", ...img.logoOnCream },
      ],
    },
    {
      layout: "two",
      items: [
        { type: "image", ...img.logoSketch },
        { type: "image", ...img.colourPalette },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.brandPattern }] },
    {
      layout: "three",
      items: [
        { type: "image", ...img.staffTshirts },
        { type: "image", ...img.takeawayBag },
        { type: "image", ...img.posterAndPackaging },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.tacosCampaign }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.wrapsPoster },
        { type: "image", ...img.hangingSign },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.wrapsBanner }] },
  ],
  process: [],

  /** Key colour from the project's palette (DESIGN.md §8.6). */
  brand: { color: "#FF4620", ink: "dark" },
  featured: true,
  order: 3,
} satisfies ProjectInput;
