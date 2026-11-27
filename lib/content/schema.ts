/**
 * Content schemas (zod) — the single definition of every content type.
 *
 * Two levels of checking:
 * 1. SHAPE (this file): runs when content loads; malformed content fails the build.
 *    TODO(content) placeholders are valid values for any text-like field.
 * 2. PUBLISHABILITY (publish.ts): decides whether an entry is complete and
 *    permitted enough to appear in production.
 *
 * Content files import the `*Input` types and use `satisfies` for editor feedback.
 */
import { z } from "zod";
import { DRAFT_PREFIX, TODO_PREFIX } from "./todo";

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

const todoPattern = new RegExp(`^${TODO_PREFIX.replace(/[()]/g, "\\$&")}: .+`);

/** A TODO(content) placeholder string. */
export const todoSchema = z
  .string()
  .regex(todoPattern, "Placeholders must look like `TODO(content): …`");

const isTodoString = (value: string) => todoPattern.test(value);

const draftPattern = new RegExp(`^${DRAFT_PREFIX.replace(/[()]/g, "\\$&")}: .+`);
/** Temporary preview copy written with draft("…") — hidden in production (CLAUDE.md §3.6). */
const isDraftString = (value: string) => draftPattern.test(value);

/**
 * Any non-empty text. May be a TODO placeholder.
 * Rejects malformed placeholders ("TODO: …", "todo …", "TBC") so they can never
 * slip into production as if they were real text.
 */
export const textSchema = z
  .string()
  .trim()
  .min(1, 'Text cannot be empty — use todo("…") instead')
  .refine(
    (value) =>
      isTodoString(value) ||
      isDraftString(value) ||
      !/^\s*(?:todo|tbc|tbd|lorem ipsum|draft)\b/i.test(value),
    'Malformed placeholder — write it as todo("…") or draft("…") so it is hidden in production',
  );

/** Lists of text (paragraphs, bullet lists). Items may be TODO placeholders. */
export const textListSchema = z.array(textSchema);

/** kebab-case identifiers used in URLs and cross-references. */
export const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase kebab-case, e.g. `brand-name-packaging`");

/**
 * A string that is either a TODO placeholder or valid per `check` —
 * with ONE clear error message instead of zod's generic "Invalid input" for unions.
 */
function todoOr(check: z.ZodType<string>, message: string) {
  return z
    .string()
    .refine((value) => isTodoString(value) || check.safeParse(value).success, message);
}

export const urlSchema = todoOr(
  z.url({ protocol: /^https?$/ }),
  'Expected a full https:// URL, or todo("…")',
);
export const emailSchema = todoOr(z.email(), 'Expected an email address, or todo("…")');

/** Year, e.g. 2024. */
export const yearSchema = z.union([todoSchema, z.number().int().min(1950).max(2100)]);

/** Partial date for experience: "2021" or "2021-03". */
export const partialDateSchema = todoOr(
  z.string().regex(/^\d{4}(?:-(?:0[1-9]|1[0-2]))?$/),
  'Use "YYYY" or "YYYY-MM", or todo("…")',
);

/**
 * Headline with an optional single italic accent, marked with asterisks:
 * "Packaging that *earns* its place" → "earns" renders as <em> (DESIGN.md §1.4).
 */
export const headlineSchema = textSchema.refine(
  (value) => [0, 2].includes(value.match(/\*/g)?.length ?? 0),
  "Use at most one *accent* phrase per headline (exactly two asterisks, or none)",
);

/** Public asset path, e.g. "/images/projects/<slug>/cover.jpg". */
const imagePathSchema = todoOr(
  z.string().regex(/^\/images\/[\w\-./]+\.(?:avif|webp|jpe?g|png|svg|gif)$/i),
  'Images live in /public/images/… and end in .avif/.webp/.jpg/.png/.svg/.gif — or use todo("…")',
);

const videoPathSchema = todoOr(
  z.string().regex(/^\/videos\/[\w\-./]+\.(?:mp4|webm)$/i),
  'Videos live in /public/videos/… and end in .mp4/.webm — or use todo("…")',
);

const dimension = z.number().int().positive();

/** An image of Maria's work. Real (non-TODO) images must declare their pixel size for next/image. */
export const imageSchema = z
  .object({
    src: imagePathSchema,
    /** Describes the work itself. Never invent facts about the project. */
    alt: textSchema,
    width: dimension.optional(),
    height: dimension.optional(),
    caption: textSchema.optional(),
  })
  .superRefine((image, ctx) => {
    if (!image.src.startsWith(TODO_PREFIX) && (!image.width || !image.height)) {
      ctx.addIssue({
        code: "custom",
        message: "Real images need `width` and `height` (pixels of the source file)",
        path: ["width"],
      });
    }
  });

export const videoSchema = z.object({
  src: videoPathSchema,
  poster: imageSchema,
  /** Short description for assistive technology. */
  label: textSchema,
});

/** Gallery items can be images or (muted, looping) videos — DESIGN.md §7. */
export const mediaSchema = z.discriminatedUnion("type", [
  imageSchema.safeExtend({ type: z.literal("image") }),
  videoSchema.extend({ type: z.literal("video") }),
]);

/** Publication workflow shared by every collection. */
export const statusSchema = z.enum(["draft", "published"]).default("draft");

/** Permission from Maria / the client to show something publicly. */
export const permissionSchema = z.enum(["pending", "confirmed"]).default("pending");

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/** The three service pillars from Maria's own website copy (verified, 2026-11-26). */
export const categorySchema = z.enum(["logo", "brand-identity", "packaging"]);

export const galleryRowSchema = z.object({
  /** full = one wide item · two / three = items side by side (DESIGN.md §8.5). */
  layout: z.enum(["full", "two", "three"]),
  items: z.array(mediaSchema).min(1),
});

/** A result or metric — ONLY verified figures, with where they came from. */
export const resultSchema = z.object({
  value: textSchema, // e.g. "+38%"
  label: textSchema, // e.g. "retail sell-through in the first quarter"
  /** Who reported it (client, Maria's records…). Required so results stay traceable. */
  source: textSchema,
});

/** Three-stage story for the packaging spotlight section (DESIGN.md §9.1). */
export const spotlightSchema = z.object({
  concept: imageSchema,
  design: imageSchema,
  final: imageSchema,
});

export const projectSchema = z.object({
  slug: slugSchema,
  status: statusSchema,

  title: textSchema,
  /** One-line summary shown under the case-study title and on cards. */
  summary: textSchema,
  categories: z.array(categorySchema),
  /** False = categories are provisional (inferred from the material) until Maria confirms them. */
  categoriesConfirmed: z.boolean().default(false),

  client: z.object({
    name: textSchema,
    /** `anonymise` → show `alias` instead of the client's name (e.g. under NDA). */
    display: z.enum(["pending", "name", "anonymise"]).default("pending"),
    alias: textSchema.optional(),
  }),
  /** Permission to publish this work at all. */
  workPermission: permissionSchema,

  year: yearSchema,
  role: textSchema.optional(),
  services: textListSchema.default([]),
  deliverables: textListSchema.default([]),

  /** Case-study narrative — paragraphs (DESIGN.md §8.5). */
  brief: textListSchema.default([]),
  approach: textListSchema.default([]),
  outcome: textListSchema.default([]),
  results: z.array(resultSchema).default([]),

  cover: imageSchema,
  /** Optional card image when the cover crops badly at 4:5. */
  cardImage: imageSchema.optional(),
  /**
   * Two supporting images beside the cover in the homepage showcase (lead project),
   * chosen for how they read at small sizes — e.g. logo and palette.
   * Falls back to the card image and the first gallery images.
   */
  showcase: z.array(imageSchema).max(2).default([]),
  /**
   * Images for the homepage hero wall — ones that still read when cropped tall
   * (avoid text-heavy slides). Falls back to the cover, card and showcase images.
   */
  heroImages: z.array(imageSchema).default([]),
  gallery: z.array(galleryRowSchema).default([]),
  process: z.array(imageSchema).default([]),
  spotlight: spotlightSchema.optional(),

  /**
   * The project's own key colour, taken from its palette in Maria's material (DESIGN.md §8.6).
   * `ink` = text colour that passes ≥ 4.5:1 on it. Used for case-study panels and card hovers.
   */
  brand: z
    .object({
      color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Use a 6-digit hex colour, e.g. #FF4620"),
      ink: z.enum(["light", "dark"]),
    })
    .optional(),

  /** Homepage "Selected work": featured projects, ordered ascending. */
  featured: z.boolean().default(false),
  order: z.number().int().default(100),

  /** Optional link to a testimonial about this project. */
  testimonialId: slugSchema.optional(),

  seo: z
    .object({
      title: textSchema.optional(),
      description: textSchema.optional(),
    })
    .optional(),
});

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export const testimonialSchema = z.object({
  id: slugSchema,
  status: statusSchema,
  /** Publishing permission from the person quoted. */
  permission: permissionSchema,
  /** EXACT words — never paraphrased or edited (CLAUDE.md §3). */
  quote: textSchema,
  name: textSchema,
  role: textSchema.optional(),
  company: textSchema.optional(),
  /** Only with the person's permission. */
  avatar: imageSchema.optional(),
  /**
   * Star rating exactly as given on a review platform (never estimated).
   * Shown only together with `ratingSource` (DESIGN.md §10, §11).
   */
  rating: z.number().int().min(1).max(5).optional(),
  /** Where the rating comes from, e.g. "Upwork" or "Fiverr". */
  ratingSource: textSchema.optional(),
  projectSlug: slugSchema.optional(),
  order: z.number().int().default(100),
});

/* ------------------------------------------------------------------ */
/* Clients (logo marquee)                                              */
/* ------------------------------------------------------------------ */

export const clientSchema = z.object({
  id: slugSchema,
  status: statusSchema,
  permission: permissionSchema,
  name: textSchema,
  /** SVG preferred; rendered monochrome (DESIGN.md §11). */
  logo: imageSchema,
  url: urlSchema.optional(),
  order: z.number().int().default(100),
});

/* ------------------------------------------------------------------ */
/* Services, process & pricing                                         */
/* ------------------------------------------------------------------ */

export const serviceSchema = z.object({
  id: categorySchema,
  status: statusSchema,
  /** Display number, e.g. "01". */
  number: z.string().regex(/^\d{2}$/),
  title: textSchema,
  /** Paragraphs, in Maria's own words. */
  description: textListSchema.min(1),
  /** Bullet list of what the service covers (only when Maria provides one). */
  subServices: textListSchema.default([]),
  deliverables: textListSchema.default([]),
  /** Optional hover thumbnail — must be Maria's real work. */
  thumbnail: imageSchema.optional(),
});

export const processStepSchema = z.object({
  title: textSchema,
  description: textSchema,
});

export const pricingSchema = z.discriminatedUnion("stance", [
  /** Not decided yet — nothing about pricing is shown. */
  z.object({ stance: z.literal("unconfirmed") }),
  /** Decided: never mention pricing. */
  z.object({ stance: z.literal("hidden") }),
  /** "Pricing on request". */
  z.object({ stance: z.literal("on-request"), note: textSchema.optional() }),
  /** "From £X" per service. */
  z.object({
    stance: z.literal("from"),
    currency: z.string().regex(/^[A-Z]{3}$/, "ISO currency code, e.g. GBP"),
    fromPrices: z.partialRecord(categorySchema, z.number().positive()),
    note: textSchema.optional(),
  }),
]);

export const servicesContentSchema = z.object({
  intro: z.object({ headline: headlineSchema, description: textSchema.optional() }),
  services: z.array(serviceSchema).length(3, "There are exactly three service pillars"),
  /** Empty until Maria confirms her process → section omitted (DESIGN.md §17). */
  process: z.array(processStepSchema).default([]),
  pricing: pricingSchema,
});

/* ------------------------------------------------------------------ */
/* Experience (About page)                                             */
/* ------------------------------------------------------------------ */

export const experienceEntrySchema = z.object({
  id: slugSchema,
  status: statusSchema,
  role: textSchema,
  company: textSchema,
  location: textSchema.optional(),
  /** Working arrangement, when stated. */
  arrangement: z.enum(["remote", "onsite", "hybrid"]).optional(),
  start: partialDateSchema,
  /** "present" for a current role. */
  end: z.union([partialDateSchema, z.literal("present")]),
  description: textSchema.optional(),
  highlights: textListSchema.default([]),
});

export const educationEntrySchema = z.object({
  id: slugSchema,
  status: statusSchema,
  qualification: textSchema,
  institution: textSchema,
  year: yearSchema.optional(),
});

export const recognitionEntrySchema = z.object({
  id: slugSchema,
  status: statusSchema,
  kind: z.enum(["award", "press", "feature", "certification"]),
  title: textSchema,
  issuer: textSchema,
  year: yearSchema.optional(),
  url: urlSchema.optional(),
});

export const experienceContentSchema = z.object({
  roles: z.array(experienceEntrySchema).default([]),
  education: z.array(educationEntrySchema).default([]),
  recognition: z.array(recognitionEntrySchema).default([]),
  /** Software & tools Maria uses. */
  tools: textListSchema.default([]),
});

/* ------------------------------------------------------------------ */
/* Site information                                                    */
/* ------------------------------------------------------------------ */

export const navItemSchema = z.object({
  label: textSchema,
  href: z.string().regex(/^\/[\w\-/]*$/, "Internal paths only, e.g. /work"),
});

export const socialLinkSchema = z.object({
  /** Shown as text, e.g. "LinkedIn" (DESIGN.md §13). */
  label: textSchema,
  href: z.url({ protocol: /^https?$/ }),
});

export const siteSchema = z.object({
  name: textSchema,
  fullName: textSchema,
  legalName: textSchema,
  roles: z.array(textSchema).min(1),
  description: textSchema,
  /** Production URL, e.g. https://example.com — needed for canonical URLs, sitemap, OG. */
  url: urlSchema,
  locale: z
    .string()
    .regex(/^[a-z]{2}(?:-[A-Z]{2})?$/)
    .default("en"),

  contact: z.object({
    email: emailSchema,
    /** International format as Maria gave it, e.g. "+92 321 8099591" (shown + tel: link). */
    phone: todoOr(
      z.string().regex(/^\+[\d ]{7,20}$/),
      'Expected an international number such as "+92 321 8099591", or todo("…")',
    ).optional(),
    location: textSchema,
    availability: textSchema.optional(),
    /** IANA time zone for the footer's local clock, e.g. "Asia/Karachi". */
    timezone: todoOr(
      z.string().refine((tz) => {
        try {
          new Intl.DateTimeFormat("en", { timeZone: tz });
          return true;
        } catch {
          return false;
        }
      }),
      'Expected an IANA time zone such as "Europe/London", or todo("…")',
    ).optional(),
    bookingUrl: urlSchema.optional(),
    /** Optional budget brackets for the contact form; empty → field hidden. */
    budgetRanges: textListSchema.default([]),
  }),
  socials: z.array(socialLinkSchema).default([]),

  hero: z.object({
    headline: headlineSchema,
    subline: textSchema,
  }),
  /** Short line in Maria's own words for the footer. */
  footerLine: textSchema,
  /** Final CTA band copy. */
  cta: z.object({
    eyebrow: textSchema.optional(),
    headline: headlineSchema,
  }),

  profile: z.object({
    /** About-page story, as paragraphs. */
    bio: textListSchema.default([]),
    /** Short version for the homepage About teaser. */
    shortBio: textSchema,
    /** "Drawn to" line in the About spec sheet — an exact excerpt of her bio. Optional. */
    drawnTo: textSchema.optional(),
    portrait: imageSchema,
    /**
     * Up to two more photos of Maria for the About page (beside the portrait), e.g. at
     * work or behind the scenes. Real photos supplied and approved by Maria only.
     */
    photos: z.array(imageSchema).max(2).default([]),
    /** Downloadable CV, e.g. "/files/maria-cv.pdf". Optional. */
    cv: todoOr(
      z.string().regex(/^\/files\/[\w\-.]+\.pdf$/),
      'CV must be a PDF in /public/files/, or todo("…")',
    ).optional(),
  }),

  /**
   * About page typography. Every value must be an EXACT excerpt of `profile.bio` —
   * asterisks only mark the italic accent. The loaders reject anything else, so these
   * can never drift from Maria's own words.
   */
  about: z.object({
    /** Page h1 — a sentence of her bio with one *accent* phrase. */
    headline: headlineSchema,
    /** Night "On branding" statement — a paragraph of her bio with one *accent* phrase. */
    statement: headlineSchema,
    /** "Drawn to" specimen cards — short phrases from her bio. */
    drawnTo: textListSchema.max(3).default([]),
  }),

  home: z.object({
    /** Headline of the homepage "Selected work" section (one *accent* phrase allowed). */
    workHeadline: headlineSchema,
    /** Project used in the packaging spotlight (case study / services page, Phase 4–5). */
    spotlightProject: todoOr(slugSchema, 'Expected a project slug, or todo("…")'),
  }),

  primaryCta: navItemSchema,
  secondaryCta: navItemSchema,
  navigation: z.object({
    main: z.array(navItemSchema).min(1),
    footer: z.array(navItemSchema).min(1),
    legal: z.array(navItemSchema).default([]),
  }),
});

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/** What content files author (defaults optional). */
export type ProjectInput = z.input<typeof projectSchema>;
export type ImageInput = z.input<typeof imageSchema>;
export type TestimonialInput = z.input<typeof testimonialSchema>;
export type ClientInput = z.input<typeof clientSchema>;
export type ServicesContentInput = z.input<typeof servicesContentSchema>;
export type ExperienceContentInput = z.input<typeof experienceContentSchema>;
export type SiteInput = z.input<typeof siteSchema>;

/** What components receive (validated, defaults applied). */
export type Project = z.output<typeof projectSchema>;
export type Category = z.output<typeof categorySchema>;
export type Image = z.output<typeof imageSchema>;
export type Media = z.output<typeof mediaSchema>;
export type GalleryRow = z.output<typeof galleryRowSchema>;
export type ProjectResult = z.output<typeof resultSchema>;
export type Spotlight = z.output<typeof spotlightSchema>;
export type Testimonial = z.output<typeof testimonialSchema>;
export type Client = z.output<typeof clientSchema>;
export type Service = z.output<typeof serviceSchema>;
export type ProcessStep = z.output<typeof processStepSchema>;
export type Pricing = z.output<typeof pricingSchema>;
export type ServicesContent = z.output<typeof servicesContentSchema>;
export type ExperienceEntry = z.output<typeof experienceEntrySchema>;
export type EducationEntry = z.output<typeof educationEntrySchema>;
export type RecognitionEntry = z.output<typeof recognitionEntrySchema>;
export type ExperienceContent = z.output<typeof experienceContentSchema>;
export type Site = z.output<typeof siteSchema>;
export type NavItem = z.output<typeof navItemSchema>;
export type SocialLink = z.output<typeof socialLinkSchema>;
