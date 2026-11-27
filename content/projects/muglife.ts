import type { ImageInput, ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * MugLife — added 2026-11-27 from Maria's files (public/work/Muglife → source-material/work/Muglife).
 * Web copies (WebP, long edge ≤ 2800px; GIFs resized) in /public/images/projects/muglife/.
 *
 * VERIFIED from the images: the name, logo, palette, typography and applications shown.
 * Brand statement exactly as written on image 02 of Maria’s presentation (“MugLife – Brewed For Every Mood”).
 *
 * ⛔ Stays a draft until Maria confirms ownership (client vs. self-initiated), her role and
 *    display permission. Categories are inferred from the images — confirm with Maria.
 */
const dir = "/images/projects/muglife";

const img = {
  logo: {
    src: `${dir}/muglife-01-logo.webp`,
    alt: "MugLife logo: bold blue lettering topped by a mug character wearing sunglasses, on cream",
    width: 2800,
    height: 1575,
  },
  brandStatement: {
    src: `${dir}/muglife-02-brand-statement.webp`,
    alt: "Brand statement “MugLife — Brewed For Every Mood”, in white on blue",
    width: 2800,
    height: 860,
  },
  cups: {
    src: `${dir}/muglife-03-cups.webp`,
    alt: "Blue and white MugLife paper cups with mug characters and slogans such as “Wake me brew!!”, seen from above",
    width: 2800,
    height: 1582,
  },
  bagAndCup: {
    src: `${dir}/muglife-04-coffee-bag-and-cup.webp`,
    alt: "MugLife coffee bag and takeaway cup in blue and cream with mug characters",
    width: 2800,
    height: 1575,
  },
  blueMonday: {
    src: `${dir}/muglife-05-blue-monday-post.webp`,
    alt: "“Blue Monday?” social post with a typewriter photo, the line “Turn your blue Mondays into a thrilling brew-day!” and a striped mug character",
    width: 2800,
    height: 1575,
  },
  aFrame: {
    src: `${dir}/muglife-06-a-frame-sign.webp`,
    alt: "Wooden A-frame sign with the MugLife logo and menu lines in blue on cream",
    width: 2800,
    height: 1575,
  },
  characters: {
    src: `${dir}/muglife-07-characters.webp`,
    alt: "Six MugLife mug characters in blue line art on alternating blue and cream squares",
    width: 2800,
    height: 1575,
  },
  storefront: {
    src: `${dir}/muglife-08-storefront.webp`,
    alt: "Café storefront with the MugLife logo above the window and on the door",
    width: 2800,
    height: 1575,
  },
  hangingSign: {
    src: `${dir}/muglife-09-hanging-sign.webp`,
    alt: "Round hanging MugLife sign on a building wall",
    width: 2022,
    height: 2800,
  },
  badgeAnimation: {
    src: `${dir}/muglife-badge-animation.gif`,
    alt: "Animated MugLife badge: a mug character inside the circular line “MugLife brewed for every mood”",
    width: 1000,
    height: 522,
  },
  coffeeAnimation: {
    src: `${dir}/muglife-coffee-animation.gif`,
    alt: "Animated MugLife lettering in white outline over footage of coffee being made",
    width: 640,
    height: 360,
  },
  charactersAnimation: {
    src: `${dir}/muglife-characters-animation.gif`,
    alt: "Animated MugLife mug characters on blue and cream",
    width: 1000,
    height: 562,
  },
  characterAnimation: {
    src: `${dir}/muglife-character-animation.gif`,
    alt: "Animated MugLife mug character in blue line art on cream",
    width: 1000,
    height: 562,
  },
  stickersAnimation: {
    src: `${dir}/muglife-stickers-animation.gif`,
    alt: "Animated MugLife character stickers over roasted coffee beans",
    width: 800,
    height: 450,
  },
} satisfies Record<string, ImageInput>;

export const muglife = {
  slug: "muglife",
  status: "draft",

  title: "MugLife",
  summary: todo("one-line summary of the MugLife project"),
  /** PROVISIONAL — inferred from the images; keep false until Maria confirms. */
  categories: ["logo", "brand-identity", "packaging"],
  categoriesConfirmed: false,

  client: {
    name: todo("is MugLife a client project or self-initiated? client name if applicable"),
    display: "pending",
  },
  workPermission: "pending",

  year: todo("year of the MugLife project"),
  role: todo("Maria's role on MugLife"),
  services: [],
  deliverables: [],

  brief: [
    "Welcome to MugLife, where every mug tells a story and every sip matches a mood. We’re not just serving coffee, we’re serving personalities. From sleepy mornings to sassy afternoons, our expressive mug characters bring humor, comfort, and connection to your daily brew. Whether you’re feeling hyped, moody, or in desperate need of a hug, MugLife has a cup for that.",
    "This is coffee that doesn’t just wake you up, it gets you.",
  ],
  approach: [todo("MugLife — design approach, in Maria's words")],
  outcome: [todo("MugLife — outcome, in Maria's words")],
  results: [],

  cover: img.storefront,
  cardImage: img.bagAndCup,
  showcase: [img.logo, img.cups],
  /** Homepage hero wall: stills that survive a tall crop (GIFs are skipped there). */
  heroImages: [
    img.bagAndCup,
    img.cups,
    img.hangingSign,
    img.logo,
    img.characters,
    img.aFrame,
    img.storefront,
  ],

  gallery: [
    { layout: "full", items: [{ type: "image", ...img.logo }] },
    { layout: "full", items: [{ type: "image", ...img.badgeAnimation }] },
    { layout: "full", items: [{ type: "image", ...img.brandStatement }] },
    { layout: "full", items: [{ type: "image", ...img.characters }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.charactersAnimation },
        { type: "image", ...img.characterAnimation },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.cups }] },
    { layout: "full", items: [{ type: "image", ...img.bagAndCup }] },
    { layout: "full", items: [{ type: "image", ...img.coffeeAnimation }] },
    { layout: "full", items: [{ type: "image", ...img.blueMonday }] },
    {
      layout: "two",
      items: [
        { type: "image", ...img.aFrame },
        { type: "image", ...img.hangingSign },
      ],
    },
    { layout: "full", items: [{ type: "image", ...img.storefront }] },
    { layout: "full", items: [{ type: "image", ...img.stickersAnimation }] },
  ],
  process: [],

  /** Key colour from the project's palette (DESIGN.md §8.6). */
  brand: { color: "#0A5BD3", ink: "light" },
  featured: true,
  order: 2,
} satisfies ProjectInput;
