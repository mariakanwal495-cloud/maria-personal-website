import type { ImageInput, ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Moraé — added 2026-11-27 from Maria's files (public/work/Moare → source-material/work/Moare).
 * Web copies (WebP, long edge ≤ 2800px; GIFs resized) in /public/images/projects/morae/.
 *
 * VERIFIED from the images: the name, logo, palette, typography and applications shown.
 * ⚠ Spelled “moraé” on every image (the source folder is named “Moare”) — confirm the spelling with Maria.
 *
 * ⛔ Stays a draft until Maria confirms ownership (client vs. self-initiated), her role and
 *    display permission. Categories are inferred from the images — confirm with Maria.
 */
const dir = "/images/projects/morae";

const img = {
  logoNightSky: {
    src: `${dir}/morae-01-logo-night-sky.webp`,
    alt: "Moraé wordmark with the line “Beauty in stillness” above three dark arches on a purple night sky",
    width: 2800,
    height: 1575,
  },
  monogram: {
    src: `${dir}/morae-02-monogram.webp`,
    alt: "The Moraé “m” monogram with a crescent moon and stars inside a glowing arch, on a starry navy background",
    width: 2800,
    height: 1575,
  },
  serumVisual: {
    src: `${dir}/morae-03-overnight-glow-serum-visual.webp`,
    alt: "Overnight Glow Serum key visual: an illustrated woman with closed eyes above an arch-shaped bottle and a large Moraé wordmark, on a teal-to-pink gradient",
    width: 2800,
    height: 1575,
  },
  serumTube: {
    src: `${dir}/morae-04-serum-tube.webp`,
    alt: "Purple Moraé tube standing on lilac blocks",
    width: 2800,
    height: 1867,
  },
  sleepMaskVisual: {
    src: `${dir}/morae-05-hydra-sleep-mask-visual.webp`,
    alt: "Hydra Sleep Mask key visual: the illustrated woman, the product name and short product copy on purple",
    width: 2800,
    height: 1575,
  },
  sleepMaskTube: {
    src: `${dir}/morae-06-sleep-mask-tube.webp`,
    alt: "Lilac Moraé tube on purple and white blocks",
    width: 2800,
    height: 1867,
  },
  cleanserTube: {
    src: `${dir}/morae-07-cleanser-tube.webp`,
    alt: "Pale lilac Moraé tube on pink and lilac blocks",
    width: 2800,
    height: 1867,
  },
  cleanserVisual: {
    src: `${dir}/morae-08-dream-cleanse-visual.webp`,
    alt: "Dream Cleanse key visual: the illustrated woman, the product name and short product copy on a pink-to-lilac gradient",
    width: 2800,
    height: 1575,
  },
  tubeRange: {
    src: `${dir}/morae-09-tube-range.webp`,
    alt: "Three Moraé tubes side by side on purple, pink and lilac blocks",
    width: 2800,
    height: 1867,
  },
  jars: {
    src: `${dir}/morae-10-jars.webp`,
    alt: "Two Moraé jars, one upright and one tilted, on a lilac background",
    width: 2800,
    height: 2100,
  },
  jarFloating: {
    src: `${dir}/morae-11-jar.webp`,
    alt: "A Moraé jar floating at an angle on a purple gradient",
    width: 2800,
    height: 1575,
  },
  mascot: {
    src: `${dir}/morae-12-lumi-mascot.webp`,
    alt: "“Meet Lumi, your nighttime glow companion”: a smiling ghost-like mascot beside a Moraé tube on a starry background",
    width: 2800,
    height: 1575,
  },
  capPins: {
    src: `${dir}/morae-13-cap-and-pins.webp`,
    alt: "Purple cap covered in Moraé enamel pins: the wordmark, a moon, the monogram, the illustrated woman and slogans",
    width: 2800,
    height: 1867,
  },
} satisfies Record<string, ImageInput>;

export const morae = {
  slug: "morae",
  status: "draft",

  title: "Moraé",
  summary: todo("one-line summary of the Moraé project"),
  /** PROVISIONAL — inferred from the images; keep false until Maria confirms. */
  categories: ["logo", "brand-identity", "packaging"],
  categoriesConfirmed: false,

  client: {
    name: todo("is Moraé a client project or self-initiated? client name if applicable"),
    display: "pending",
  },
  workPermission: "pending",

  year: todo("year of the Moraé project"),
  role: todo("Maria's role on Moraé"),
  services: [],
  deliverables: [],

  brief: [todo("Moraé — brief, in Maria's words")],
  approach: [todo("Moraé — design approach, in Maria's words")],
  outcome: [todo("Moraé — outcome, in Maria's words")],
  results: [],

  cover: img.tubeRange,
  cardImage: img.serumTube,
  showcase: [img.monogram, img.jars],
  /** Homepage hero wall: stills that survive a tall crop (GIFs are skipped there). */
  heroImages: [
    img.serumTube,
    img.monogram,
    img.jars,
    img.sleepMaskTube,
    img.capPins,
    img.jarFloating,
  ],

  gallery: [
    { layout: "full", items: [{ type: "image", ...img.logoNightSky }] },
    { layout: "full", items: [{ type: "image", ...img.monogram }] },
    { layout: "full", items: [{ type: "image", ...img.serumVisual }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.serumTube },
        { type: "image", ...img.sleepMaskTube },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.sleepMaskVisual }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.cleanserTube },
        { type: "image", ...img.cleanserVisual },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.tubeRange }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.jars },
        { type: "image", ...img.jarFloating },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.mascot }] },
    { layout: "full", items: [{ type: "image", ...img.capPins }] },
  ],
  process: [],

  /** Key colour from the project's palette (DESIGN.md §8.6). */
  brand: { color: "#4B3BC7", ink: "light" },
  featured: true,
  order: 1,
} satisfies ProjectInput;
