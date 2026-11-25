import type { Todo } from "@/lib/content";

/**
 * Site-wide facts about Maria. VERIFIED INFORMATION ONLY — see CLAUDE.md §3.
 * Anything not yet supplied stays as a `TODO(content)` placeholder.
 */

export type SocialLink = {
  label: string; // e.g. "LinkedIn" — shown as text, not icon-only
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export const site = {
  /** Verified: first name. */
  name: "Maria",
  /** Full name as it should appear on the site (title tags, footer). */
  fullName: "TODO(content): Maria's full name as it should appear" as string | Todo,
  /** Legal/trading name for the footer copyright and privacy policy. */
  legalName: "TODO(content): legal or trading name for copyright line" as string | Todo,

  /** Verified positioning (from brief). */
  roles: ["Creative Designer", "Graphic Designer", "Packaging Designer"] as const,

  email: "TODO(content): enquiry email address" as string | Todo,
  location: "TODO(content): location / remote availability" as string | Todo,
  /** Short line in Maria's own words, shown in the footer. */
  footerLine: "TODO(content): short footer line in Maria's words" as string | Todo,

  /** Add only real profiles Maria confirms. Empty → not rendered. */
  socials: [] as SocialLink[],

  /** Primary call to action (CLAUDE.md §1). */
  primaryCta: { label: "Start a project", href: "/contact" } satisfies NavItem,
  secondaryCta: { label: "View work", href: "/work" } satisfies NavItem,
} as const;

/** Header navigation (DESIGN.md §4). */
export const mainNav: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

/** Footer navigation (DESIGN.md §13). */
export const footerNav: NavItem[] = [...mainNav, { label: "Contact", href: "/contact" }];

export const legalNav: NavItem[] = [{ label: "Privacy", href: "/privacy" }];
