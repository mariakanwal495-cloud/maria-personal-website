import type { SiteInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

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
    email: todo("enquiry email address"),
    location: todo("location (city / country)"),
    availability: todo("availability, e.g. remote / worldwide — optional"),
    bookingUrl: todo("Calendly or Cal.com booking link — optional"),
    budgetRanges: [],
  },
  /** Add only profiles Maria confirms, e.g. { label: "Behance", href: "https://…" }. */
  socials: [],

  hero: {
    headline: todo("hero positioning headline (one *accent* word allowed)"),
    subline: todo("one-sentence value statement"),
  },
  footerLine: todo("short footer line in Maria's words"),
  cta: {
    eyebrow: todo("CTA eyebrow, e.g. a short question — optional"),
    headline: todo("closing CTA headline (one *accent* word allowed)"),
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
    portrait: {
      src: todo("professional portrait, 4:5, at least 1600px tall"),
      alt: todo("portrait description"),
    },
    cv: todo("CV as PDF in /public/files — optional"),
  },

  home: {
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
