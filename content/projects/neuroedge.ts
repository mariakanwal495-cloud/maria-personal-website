import type { ImageInput, ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * NeuroEdge — added 2026-11-27 from Maria's files (public/work/Neuroedge → source-material/work/Neuroedge).
 * Web copies (WebP, long edge ≤ 2800px; GIFs resized) in /public/images/projects/neuroedge/.
 *
 * VERIFIED from the images: the name, logo, palette, typography and applications shown.
 * Brief and approach exactly as written on image 02 of Maria’s presentation (“Introduction”).
 * “Year 2025” and “Project Direction: Logo, Brand Identity” are printed on image 02. (Its “Industry: Plant & decor” line looks like a template leftover — not used.)
 *
 * ⛔ Stays a draft until Maria confirms ownership (client vs. self-initiated), her role and
 *    display permission. Categories are inferred from the images — confirm with Maria.
 */
const dir = "/images/projects/neuroedge";

const img = {
  logoOnBlack: {
    src: `${dir}/neuroedge-01-logo-on-black.webp`,
    alt: "NeuroEdge logo: a red geometric “N” symbol beside the white wordmark, on black",
    width: 2800,
    height: 1575,
  },
  introduction: {
    src: `${dir}/neuroedge-02-introduction.webp`,
    alt: "Introduction page describing NeuroEdge as a SaaS company for AI-powered analytics, with the year and the project direction: logo, brand identity",
    width: 2800,
    height: 1575,
  },
  values: {
    src: `${dir}/neuroedge-03-brand-values.webp`,
    alt: "Five brand values — futuristic, intelligent, precise, analytical, adaptive — in faint diamond shapes on black",
    width: 2800,
    height: 1575,
  },
  logoConstruction: {
    src: `${dir}/neuroedge-04-logo-construction.webp`,
    alt: "Logo construction page explaining the symbol’s base structure, diagonal cut and top-right square node",
    width: 2800,
    height: 1575,
  },
  logoOnGrey: {
    src: `${dir}/neuroedge-05-logo-on-grey.webp`,
    alt: "NeuroEdge logo in red and black on light grey",
    width: 2800,
    height: 1575,
  },
  symbolGrid: {
    src: `${dir}/neuroedge-06-symbol-grid.webp`,
    alt: "The NeuroEdge symbol on a construction grid beside the outlined letters “NEU”",
    width: 2800,
    height: 1575,
  },
  clearSpace: {
    src: `${dir}/neuroedge-07-clear-space.webp`,
    alt: "NeuroEdge logo with clear-space markers in red",
    width: 2800,
    height: 1575,
  },
  colourPalette: {
    src: `${dir}/neuroedge-08-colour-palette.webp`,
    alt: "Colour palette: red, black, dark grey and light grey squares, beside a dark pattern built from the symbol",
    width: 2800,
    height: 1575,
  },
  typography: {
    src: `${dir}/neuroedge-09-typography.webp`,
    alt: "Typography page: Righteous as the primary font, with a large “AaBb” in white and grey on black",
    width: 2800,
    height: 1575,
  },
  businessCards: {
    src: `${dir}/neuroedge-10-business-cards.webp`,
    alt: "Black and red NeuroEdge business cards stacked on a grey surface",
    width: 2800,
    height: 1575,
  },
  tablet: {
    src: `${dir}/neuroedge-11-tablet.webp`,
    alt: "Tablet showing the NeuroEdge logo, resting on a stone plinth",
    width: 2800,
    height: 1575,
  },
  phone: {
    src: `${dir}/neuroedge-12-phone.webp`,
    alt: "Phone with the red NeuroEdge symbol on a black screen, lying on concrete",
    width: 2800,
    height: 1575,
  },
  signCube: {
    src: `${dir}/neuroedge-13-sign-cube.webp`,
    alt: "Illuminated white NeuroEdge sign cube on a grey wall",
    width: 2800,
    height: 1575,
  },
  billboard: {
    src: `${dir}/neuroedge-14-billboard.webp`,
    alt: "Large NeuroEdge screen reading “Smarter decisions, sharper edges” above a crowd in a dark hall",
    width: 2800,
    height: 1575,
  },
  lanyardAnimation: {
    src: `${dir}/neuroedge-lanyard-animation.gif`,
    alt: "Animated NeuroEdge badge: the red “N” symbol on a round clip with a red lanyard",
    width: 1000,
    height: 1000,
  },
} satisfies Record<string, ImageInput>;

export const neuroedge = {
  slug: "neuroedge",
  status: "draft",

  title: "NeuroEdge",
  summary: todo("one-line summary of the NeuroEdge project"),
  /** PROVISIONAL — inferred from the images; keep false until Maria confirms. */
  categories: ["logo", "brand-identity"],
  categoriesConfirmed: false,

  client: {
    name: todo("is NeuroEdge a client project or self-initiated? client name if applicable"),
    display: "pending",
  },
  workPermission: "pending",

  year: 2025,
  role: todo("Maria's role on NeuroEdge"),
  services: [],
  deliverables: [],

  brief: [
    "NeuroEdge is a modern SaaS tech company specializing in AI-powered analytics for smarter, faster business decisions. Designed for forward-thinking enterprises, NeuroEdge transforms complex data into clear, actionable insights through the power of artificial intelligence.",
  ],
  approach: [
    "This visual identity reflects the brand’s essence: intelligent, precise, and future-ready. The goal was to create a design system that feels innovative yet trustworthy, balancing cutting-edge technology with clean, minimal aesthetics.",
  ],
  outcome: [todo("NeuroEdge — outcome, in Maria's words")],
  results: [],

  cover: img.billboard,
  cardImage: img.logoOnBlack,
  showcase: [img.businessCards, img.signCube],
  /** Homepage hero wall: stills that survive a tall crop (GIFs are skipped there). */
  heroImages: [img.businessCards, img.signCube, img.phone, img.tablet, img.lanyardAnimation],

  gallery: [
    {
      layout: "two",
      items: [
        { type: "image", ...img.logoOnBlack },
        { type: "image", ...img.logoOnGrey },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.introduction }] },
    { layout: "full", items: [{ type: "image", ...img.values }] },
    { layout: "full", items: [{ type: "image", ...img.logoConstruction }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.symbolGrid },
        { type: "image", ...img.clearSpace },
      ],
    },
    {
      layout: "two",
      items: [
        { type: "image", ...img.colourPalette },
        { type: "image", ...img.typography },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.businessCards }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.tablet },
        { type: "image", ...img.phone },
      ],
    },
    {
      layout: "two",
      items: [
        { type: "image", ...img.signCube },
        { type: "image", ...img.lanyardAnimation },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.billboard }] },
  ],
  process: [],

  /** Key colour from the project's palette (DESIGN.md §8.6). */
  brand: { color: "#E8322D", ink: "dark" },
  featured: true,
  order: 6,
} satisfies ProjectInput;
