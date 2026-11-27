import type { ImageInput, ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Xevon — added 2026-11-27 from Maria's files (public/work/Xevon → source-material/work/Xevon).
 * Web copies (WebP, long edge ≤ 2800px; GIFs resized) in /public/images/projects/xevon/.
 *
 * VERIFIED from the images: the name, logo, palette, typography and applications shown.
 *
 * ⛔ Stays a draft until Maria confirms ownership (client vs. self-initiated), her role and
 *    display permission. Categories are inferred from the images — confirm with Maria.
 */
const dir = "/images/projects/xevon";

const img = {
  logoOnGradient: {
    src: `${dir}/xevon-01-logo.webp`,
    alt: "Xevon logo: a white symbol and wordmark on a black-to-blue gradient",
    width: 2800,
    height: 1575,
  },
  phone: {
    src: `${dir}/xevon-02-phone.webp`,
    alt: "Phone with the Xevon symbol on a blue screen, among glass rings",
    width: 2800,
    height: 2100,
  },
  box: {
    src: `${dir}/xevon-03-pillow-box.webp`,
    alt: "Blue Xevon pillow box against a black grid",
    width: 2800,
    height: 1867,
  },
  tablet: {
    src: `${dir}/xevon-04-control-hub-tablet.webp`,
    alt: "Tablet showing a “Xevon Control Hub” screen in black and blue",
    width: 2800,
    height: 1867,
  },
  coreChip: {
    src: `${dir}/xevon-05-core-chip.webp`,
    alt: "“Xevon Core — The brain behind the future”: a computer chip on a circuit board",
    width: 2800,
    height: 1575,
  },
  powerModule: {
    src: `${dir}/xevon-06-power-module.webp`,
    alt: "“Xevon Core” computing power module, a grey rugged device, in front of large blue lettering",
    width: 2800,
    height: 1867,
  },
  colourPalette: {
    src: `${dir}/xevon-07-colour-palette.webp`,
    alt: "Colour palette: Electric Axis blue, Pulse Violet, Pure White and Core Black, beside the symbol’s construction circles",
    width: 2800,
    height: 1733,
  },
  subwayPoster: {
    src: `${dir}/xevon-08-subway-poster.webp`,
    alt: "Xevon poster in a lit display case in a subway station",
    width: 2800,
    height: 2100,
  },
  typography: {
    src: `${dir}/xevon-09-typography.webp`,
    alt: "Typography page: Atyp Display as the primary font, with an outlined Xevon wordmark in blue",
    width: 2800,
    height: 1733,
  },
  logoAnimation: {
    src: `${dir}/xevon-logo-animation.gif`,
    alt: "Xevon logo animation on black",
    width: 1000,
    height: 562,
  },
} satisfies Record<string, ImageInput>;

export const xevon = {
  slug: "xevon",
  status: "draft",

  title: "Xevon",
  summary: todo("one-line summary of the Xevon project"),
  /** PROVISIONAL — inferred from the images; keep false until Maria confirms. */
  categories: ["logo", "brand-identity"],
  categoriesConfirmed: false,

  client: {
    name: todo("is Xevon a client project or self-initiated? client name if applicable"),
    display: "pending",
  },
  workPermission: "pending",

  year: todo("year of the Xevon project"),
  role: todo("Maria's role on Xevon"),
  services: [],
  deliverables: [],

  brief: [todo("Xevon — brief, in Maria's words")],
  approach: [todo("Xevon — design approach, in Maria's words")],
  outcome: [todo("Xevon — outcome, in Maria's words")],
  results: [],

  cover: img.powerModule,
  cardImage: img.logoOnGradient,
  showcase: [img.phone, img.box],
  /** Homepage hero wall: stills that survive a tall crop (GIFs are skipped there). */
  heroImages: [img.phone, img.box, img.subwayPoster, img.coreChip],

  gallery: [
    { layout: "full", items: [{ type: "image", ...img.logoOnGradient }] },
    { layout: "full", items: [{ type: "image", ...img.logoAnimation }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.colourPalette },
        { type: "image", ...img.typography },
      ],
    },
    {
      layout: "two",
      items: [
        { type: "image", ...img.phone },
        { type: "image", ...img.box },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.tablet }] },
    { layout: "full", items: [{ type: "image", ...img.coreChip }] },
    { layout: "full", items: [{ type: "image", ...img.powerModule }] },
    { layout: "full", items: [{ type: "image", ...img.subwayPoster }] },
  ],
  process: [],

  /** Key colour from the project's palette (DESIGN.md §8.6). */
  brand: { color: "#2A10E5", ink: "light" },
  featured: false,
  order: 9,
} satisfies ProjectInput;
