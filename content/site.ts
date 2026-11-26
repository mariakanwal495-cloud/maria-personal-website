import type { SiteInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Site-wide information about Maria.
 * VERIFIED INFORMATION ONLY (CLAUDE.md §3). Unknown values stay as todo("…").
 *
 * Verified so far (from the project brief):
 * - first name "Maria"
 * - positioning: Creative Designer · Graphic Designer · Packaging Designer
 * - goal: attract clients and generate enquiries
 *
 * Headlines may contain one *accent* phrase in asterisks → rendered in italic.
 */
export const siteContent = {
  name: "Maria",
  fullName: todo("Maria's full name as it should appear on the site"),
  legalName: todo("legal or trading name for the copyright line and privacy policy"),
  roles: ["Creative Designer", "Graphic Designer", "Packaging Designer"],
  description: "Maria is a Creative Designer, Graphic Designer and Packaging Designer.",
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
    bio: [todo("About page story — paragraph 1")],
    shortBio: todo("2–3 sentence intro for the homepage About teaser"),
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
