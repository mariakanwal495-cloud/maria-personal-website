import type { ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Drafted — brand identity for an email platform.
 *
 * Source: source-material/PNG & GIF.zip (13 presentation images + 1 animated GIF).
 * Web copies (2800px WebP; GIF unchanged) in /public/images/projects/drafted/.
 *
 * VERIFIED from the images: the name "Drafted", the brand statement text (image 02),
 * logo / wordmark / symbol, "Logo Anatomy", typography (Atyp as primary typeface),
 * colour palette (#0CE87E, black, white), brand pattern, app screens in device mockups,
 * animated logo.
 *
 * ⛔ DO NOT set status "published" until Maria confirms ownership (client vs. self-initiated),
 *    year, her role and display permission (project owner's instruction, 2026-11-26).
 *    The publish checks enforce this too (lib/content/publish.ts).
 *
 * NOT in the material (left as TODO; entry stays a draft):
 * client vs. self-initiated, permission to publish, year, Maria's role, summary,
 * approach and outcome. Categories reflect what the images show — confirm with Maria.
 */
const dir = "/images/projects/drafted";

export const drafted = {
  slug: "drafted",
  status: "draft",

  title: "Drafted",
  summary: todo("one-line summary of the Drafted project"),
  /** PROVISIONAL — inferred from the images; keep false until Maria confirms (2026-11-26). */
  categories: ["logo", "brand-identity"],
  categoriesConfirmed: false,

  client: {
    name: todo("is Drafted a client project or self-initiated? client name if applicable"),
    display: "pending",
  },
  workPermission: "pending",

  year: todo("year of the Drafted project"),
  role: todo("Maria's role on Drafted"),
  services: [],
  deliverables: [],

  /** Brand statement exactly as written on image 02 of Maria's presentation. */
  brief: [
    "Drafted is a modern email platform built around the way messages actually begin, as drafts. It's a calm, writing-first space where emails are created with clarity, intention, and focus before they're ever sent. With a distraction-free inbox and thoughtful tools for composing, organizing, and revisiting messages, Drafted helps you communicate better.",
  ],
  approach: [todo("Drafted — design approach, in Maria's words")],
  outcome: [todo("Drafted — outcome, in Maria's words")],
  results: [],

  cover: {
    src: `${dir}/drafted-08-tablet-mockup.webp`,
    alt: "Tablet showing the Drafted email app, resting on a block of glowing green tiles",
    width: 2800,
    height: 1928,
  },
  cardImage: {
    src: `${dir}/drafted-01-logo-on-black.webp`,
    alt: "Drafted logo: a green notepad symbol with a smiling face beside the lowercase wordmark “drafted.” on black",
    width: 2800,
    height: 1750,
  },

  gallery: [
    {
      layout: "full",
      items: [
        {
          type: "image",
          src: `${dir}/drafted-01-logo-on-black.webp`,
          alt: "Drafted logo: a green notepad symbol with a smiling face beside the lowercase wordmark “drafted.” on black",
          width: 2800,
          height: 1750,
        },
      ],
    },
    {
      layout: "full",
      items: [
        {
          type: "image",
          src: `${dir}/drafted-02-brand-statement.webp`,
          alt: "Brand statement describing Drafted as a writing-first email platform, with key phrases highlighted in green",
          width: 2800,
          height: 1751,
        },
      ],
    },
    {
      layout: "two",
      items: [
        {
          type: "image",
          src: `${dir}/drafted-03-logo-on-white.webp`,
          alt: "Drafted logo in green and black on a white background",
          width: 2800,
          height: 1750,
        },
        {
          type: "image",
          src: `${dir}/drafted-04-wordmark-construction.webp`,
          alt: "The “drafted.” wordmark drawn as outlines with green anchor points showing its construction",
          width: 2800,
          height: 1750,
        },
      ],
    },
    {
      layout: "full",
      items: [
        {
          type: "image",
          src: `${dir}/drafted-logo-animation.gif`,
          alt: "Animated Drafted logo: notepad symbols appear in a row and resolve into the full logo",
          width: 1200,
          height: 800,
        },
      ],
    },
    {
      layout: "full",
      items: [
        {
          type: "image",
          src: `${dir}/drafted-05-typography.webp`,
          alt: "Typography page: Atyp as the primary typeface, shown with a large green “drafted.” and the full alphabet and numerals",
          width: 2800,
          height: 1751,
        },
      ],
    },
    {
      layout: "two",
      items: [
        {
          type: "image",
          src: `${dir}/drafted-06-logo-anatomy.webp`,
          alt: "Logo anatomy: the symbol built step by step from a green square into the notepad face, above the logo on a construction grid",
          width: 2800,
          height: 1750,
        },
        {
          type: "image",
          src: `${dir}/drafted-07-colour-palette.webp`,
          alt: "Colour palette: white, Drafted green #0CE87E and black, each shown with the notepad face",
          width: 2800,
          height: 1751,
        },
      ],
    },
    {
      layout: "full",
      items: [
        {
          type: "image",
          src: `${dir}/drafted-08-tablet-mockup.webp`,
          alt: "Tablet showing the Drafted email app, resting on a block of glowing green tiles",
          width: 2800,
          height: 1928,
        },
      ],
    },
    {
      layout: "two",
      items: [
        {
          type: "image",
          src: `${dir}/drafted-09-mobile-login-and-folders.webp`,
          alt: "Two phones showing the Drafted app’s account sign-up screen and mail folders",
          width: 2800,
          height: 2100,
        },
        {
          type: "image",
          src: `${dir}/drafted-11-mobile-chat-screen.webp`,
          alt: "Phone showing a chat conversation in the Drafted app with green message bubbles",
          width: 2800,
          height: 2100,
        },
      ],
    },
    {
      layout: "two",
      items: [
        {
          type: "image",
          src: `${dir}/drafted-10-mobile-inbox-mockup.webp`,
          alt: "Phone showing the Drafted messages list, lying on green tiles",
          width: 2800,
          height: 1879,
        },
        {
          type: "image",
          src: `${dir}/drafted-12-mobile-mockup-dark.webp`,
          alt: "Phone showing the Drafted inbox, standing on a green tiled block against a black background",
          width: 2800,
          height: 1890,
        },
      ],
    },
    {
      layout: "full",
      items: [
        {
          type: "image",
          src: `${dir}/drafted-13-brand-pattern.webp`,
          alt: "Brand pattern: a light grid scattered with small green and black blocks and the notepad symbol",
          width: 2800,
          height: 1833,
        },
      ],
    },
  ],
  process: [],

  featured: true,
  order: 1,
} satisfies ProjectInput;
