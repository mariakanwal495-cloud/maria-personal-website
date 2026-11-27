import type { SiteInput } from "@/lib/content/schema";
import { draft, todo } from "@/lib/content/todo";

/**
 * Site-wide information about Maria.
 * VERIFIED INFORMATION ONLY (CLAUDE.md §3). Unknown values stay as todo("…").
 *
 * Sources:
 * - Project brief: first name "Maria"; goal = attract clients and generate enquiries.
 * - Maria's website copy (source-material/copy of website/website_content_maria.pdf):
 *   positioning "Brand Identity Designer" and the About text (verbatim below).
 *   Positioning confirmed by the project owner on 2026-11-26 (replaces the brief's
 *   "Creative · Graphic · Packaging Designer").
 *
 * Headlines may contain one *accent* phrase in asterisks → rendered in italic.
 *
 * ⚠ draft("…") = TEMPORARY copy for the development preview, written by the developer
 *   (2026-11-26, at the project owner's request). NOT approved by Maria, contains no
 *   factual claims, and is hidden in production. Replace each one with Maria's wording.
 */
export const siteContent = {
  name: "Maria",
  fullName: todo("Maria's full name as it should appear on the site"),
  legalName: todo("legal or trading name for the copyright line and privacy policy"),
  roles: ["Brand Identity Designer"],
  /** Meta description — her About opening sentence, in the third person. */
  description:
    "Maria is a Brand Identity Designer with a love for building brands from the ground up.",
  url: todo("production domain, e.g. https://…"),
  locale: "en",

  contact: {
    /** Supplied by the project owner, 2026-11-27. */
    email: "mariakanwal495@gmail.com",
    phone: "+92 321 8099591",
    location: todo("location (city / country)"),
    availability: todo(
      "availability status for the footer, e.g. “Taking new projects from March” — optional",
    ),
    timezone: todo("Maria's time zone for the footer clock, e.g. Asia/Karachi — optional"),
    bookingUrl: todo("Calendly or Cal.com booking link — optional"),
    budgetRanges: [],
  },
  /**
   * Add only profiles Maria confirms, e.g. { label: "Behance", href: "https://…" }.
   * Usual for a brand designer: Behance, Instagram, LinkedIn, Dribbble, Pinterest.
   */
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/maria-kanwal-6000a914a/" },
  ],

  hero: {
    headline: draft("Brand identities built *from the ground up*"),
    subline: draft(
      "Logo, brand identity and packaging design for brands that want to be recognised and remembered.",
    ),
  },
  footerLine: draft("Logo, brand identity and packaging design."),
  cta: {
    eyebrow: draft("Have a project in mind?"),
    headline: draft("Let's build a brand people *remember*"),
  },

  profile: {
    /** "About Me" — verbatim from Maria's website copy. */
    bio: [
      "I'm Maria, a Brand Identity Designer with a love for building brands from the ground up. I enjoy exploring ideas, experimenting with visuals and bringing different elements together to create an identity that feels right for the brand.",
      "For me, branding goes beyond designing a logo. It's about understanding the brand, finding its visual direction and creating an identity that feels consistent across everything it touches.",
      "I'm particularly drawn to thoughtful typography, interesting colour combinations and the small details that give a brand its own character. I enjoy working on projects where there's room to explore, think creatively and turn an idea into something people can recognise and remember.",
    ],
    /** Homepage teaser — the first About paragraph, verbatim. */
    shortBio:
      "I'm Maria, a Brand Identity Designer with a love for building brands from the ground up. I enjoy exploring ideas, experimenting with visuals and bringing different elements together to create an identity that feels right for the brand.",
    /** Exact excerpt of About paragraph 3 (unchanged words), for the About spec sheet. */
    drawnTo:
      "thoughtful typography, interesting colour combinations and the small details that give a brand its own character",
    portrait: {
      src: "/images/persnol/maria-portrait.jpg",
      alt: "Black-and-white portrait of Maria smiling, wearing glasses and a patterned scarf, leaning against a wooden door",
      width: 2295,
      height: 4080,
    },
    /** About page photo stack (with the portrait = up to 3 photos). Real photos of Maria only. */
    photos: [
      {
        src: todo(
          "second photo of Maria — e.g. at work, sketching or at her desk (4:5, ≥1600px tall)",
        ),
        alt: todo("description of the second photo"),
        caption: todo("short caption for the second photo, e.g. “At the desk” — optional"),
      },
      {
        src: todo(
          "third photo of Maria — e.g. a personal or behind-the-scenes shot (4:5, ≥1600px tall)",
        ),
        alt: todo("description of the third photo"),
        caption: todo("short caption for the third photo — optional"),
      },
    ],
    cv: todo("CV as PDF in /public/files — optional"),
  },

  /**
   * About page — EXACT excerpts of profile.bio (validated by the loaders). The words are
   * Maria's, unchanged; asterisks only choose which phrase is set in the italic accent.
   */
  about: {
    headline:
      "I'm Maria, a Brand Identity Designer with a love for building brands *from the ground up*.",
    statement:
      "For me, branding goes beyond *designing a logo*. It's about understanding the brand, finding its visual direction and creating an identity that feels consistent across everything it touches.",
    drawnTo: [
      "thoughtful typography",
      "interesting colour combinations",
      "the small details that give a brand its own character",
    ],
  },

  home: {
    workHeadline: draft("Identity work, from *first mark* to finished system"),
    spotlightProject: todo("slug of the packaging project for the spotlight section"),
  },

  primaryCta: { label: "Start a project", href: "/contact" },
  secondaryCta: { label: "View work", href: "/work" },
  navigation: {
    main: [
      { label: "Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
    ],
    footer: [
      { label: "Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [{ label: "Privacy", href: "/privacy" }],
  },
} satisfies SiteInput;
