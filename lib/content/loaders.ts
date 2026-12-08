/**
 * Content loaders — the ONLY way components get content (CLAUDE.md §6).
 *
 * - All content is validated once, on first use. Invalid content throws a
 *   ContentError, which fails `next build`.
 * - Production returns only publishable entries (see publish.ts).
 * - Temporary draft("…") copy is resolved here: shown in development, hidden in production.
 *   Development also returns drafts so placeholders are visible
 *   (disable with CONTENT_SHOW_DRAFTS=false).
 */
import { clientsContent } from "@/content/clients";
import { experienceContent } from "@/content/experience";
import { projectsContent } from "@/content/projects";
import { servicesContent } from "@/content/services";
import { siteContent } from "@/content/site";
import { testimonialsContent } from "@/content/testimonials";
import {
  clientBlockers,
  educationBlockers,
  experienceBlockers,
  projectBlockers,
  recognitionBlockers,
  serviceBlockers,
  spotlightBlockers,
  testimonialBlockers,
  type Blockers,
} from "./publish";
import {
  clientSchema,
  experienceContentSchema,
  projectSchema,
  servicesContentSchema,
  siteSchema,
  testimonialSchema,
  type Category,
  type Client,
  type ExperienceContent,
  type Image,
  type Project,
  type ServicesContent,
  type Site,
  type Testimonial,
} from "./schema";
import { stripAccent } from "./format";
import { isTodo, resolveDrafts, showDrafts, verifiedList } from "./todo";
import { assertReference, ContentError, parseCollection, parseContent } from "./validate";

/* ------------------------------------------------------------------ */
/* Validation (runs once)                                              */
/* ------------------------------------------------------------------ */

type Store = {
  site: Site;
  projects: Project[];
  testimonials: Testimonial[];
  clients: Client[];
  services: ServicesContent;
  experience: ExperienceContent;
};

let store: Store | undefined;

function load(): Store {
  if (store) return store;

  const site = parseContent("content/site.ts", siteSchema, siteContent);
  const projects = parseCollection(
    "content/projects",
    projectSchema,
    projectsContent,
    (p) => p.slug,
  );
  const testimonials = parseCollection(
    "content/testimonials.ts",
    testimonialSchema,
    testimonialsContent,
    (t) => t.id,
  );
  const clients = parseCollection("content/clients.ts", clientSchema, clientsContent, (c) => c.id);
  const services = parseContent("content/services.ts", servicesContentSchema, servicesContent);
  const experience = parseContent(
    "content/experience.ts",
    experienceContentSchema,
    experienceContent,
  );

  // Service ids must be exactly the three pillars, once each.
  const serviceIds = new Set(services.services.map((s) => s.id));
  if (serviceIds.size !== 3) {
    throw new ContentError(
      "content/services.ts: each pillar (logo, brand-identity, packaging) must appear once",
    );
  }

  // Cross-references.
  const slugs = new Set(projects.map((p) => p.slug));
  const testimonialIds = new Set(testimonials.map((t) => t.id));
  for (const p of projects) {
    if (p.testimonialId) {
      assertReference(
        testimonialIds.has(p.testimonialId),
        `project "${p.slug}"`,
        "testimonialId",
        p.testimonialId,
      );
    }
  }
  for (const t of testimonials) {
    if (t.projectSlug) {
      assertReference(
        slugs.has(t.projectSlug),
        `testimonial "${t.id}"`,
        "projectSlug",
        t.projectSlug,
      );
    }
  }
  // About-page typography must quote her bio exactly (asterisks only mark the accent).
  const bio = site.profile.bio.join(" ");
  const excerpts = {
    "about.headline": site.about.headline,
    "about.statement": site.about.statement,
    "profile.drawnTo": site.profile.drawnTo,
    ...Object.fromEntries(site.about.drawnTo.map((text, i) => [`about.drawnTo[${i}]`, text])),
  };
  for (const [field, value] of Object.entries(excerpts)) {
    if (value && !isTodo(value) && !bio.includes(stripAccent(value))) {
      throw new ContentError(
        `content/site.ts: ${field} must be an exact excerpt of profile.bio (Maria's own words)`,
      );
    }
  }

  const spotlight = site.home.spotlightProject;
  if (!isTodo(spotlight)) {
    assertReference(slugs.has(spotlight), "content/site.ts", "home.spotlightProject", spotlight);
  }

  // Temporary DRAFT copy: plain text in the development preview, TODO (hidden) in production.
  store = resolveDrafts({ site, projects, testimonials, clients, services, experience });
  return store;
}

/* ------------------------------------------------------------------ */
/* Visibility                                                          */
/* ------------------------------------------------------------------ */

function visible<T>(items: T[], blockers: (item: T) => Blockers): T[] {
  return showDrafts ? items : items.filter((item) => blockers(item).length === 0);
}

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

/* ------------------------------------------------------------------ */
/* Site                                                                */
/* ------------------------------------------------------------------ */

export function getSite(): Site {
  return load().site;
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const CATEGORY_LABELS: Record<Category, string> = {
  logo: "Logo",
  "brand-identity": "Brand Identity",
  packaging: "Packaging",
};

/** All visible projects, ordered. Optionally filtered by category (for /work filters). */
export function getProjects(options: { category?: Category } = {}): Project[] {
  const all = visible(load().projects, projectBlockers).sort(byOrder);
  return options.category ? all.filter((p) => p.categories.includes(options.category!)) : all;
}

/** Homepage "Selected work" (DESIGN.md §8.1): the featured projects, at most three. */
export function getFeaturedProjects(limit = 3): Project[] {
  return getProjects()
    .filter((p) => p.featured)
    .slice(0, limit);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

/** For generateStaticParams on /work/[slug]. */
export function getProjectSlugs(): string[] {
  return getProjects().map((p) => p.slug);
}

/** "Next work" at the end of a case study: the following projects (wraps around), with their list position. */
export function getNextProjects(slug: string, count = 3): { project: Project; index: number }[] {
  const projects = getProjects();
  const current = projects.findIndex((p) => p.slug === slug);
  if (current === -1) return [];
  const take = Math.min(count, projects.length - 1);
  return Array.from({ length: take }, (_, i) => {
    const index = (current + 1 + i) % projects.length;
    return { project: projects[index], index };
  });
}

/**
 * Images for drifting work strips (hero wall, About strip): each visible project's chosen
 * `heroImages` (else cover, card, showcase) — crops that survive tall frames. No GIFs.
 */
export function getWorkImages(max = 12): Image[] {
  const perProject = getProjects().map((p) =>
    (p.heroImages.length > 0 ? p.heroImages : [p.cover, p.cardImage, ...p.showcase]).filter(
      (img): img is Image => !!img && !isTodo(img.src) && !img.src.endsWith(".gif"),
    ),
  );
  // Round-robin across projects so the wall mixes work instead of showing one project first.
  const longest = Math.max(0, ...perProject.map((list) => list.length));
  const usable = Array.from({ length: longest }, (_, i) =>
    perProject.map((list) => list[i]).filter((img): img is Image => !!img),
  ).flat();
  return usable.filter((img, i) => usable.findIndex((o) => o.src === img.src) === i).slice(0, max);
}

/**
 * One image per service, each a different picture from visible work in that category
 * (homepage service cards, /services). A service's own `thumbnail` wins; otherwise the
 * first unused still from its work. No GIFs; categories without work are left out.
 */
export function getServiceImages(categories: Category[]): Partial<Record<Category, Image>> {
  const projects = getProjects();
  const chosen = getServicesContent()
    .services.map((s) => [s.id, s.thumbnail] as const)
    .filter((entry): entry is readonly [Category, Image] => !!entry[1] && !isTodo(entry[1].src));
  const used = new Set<string>(chosen.map(([, img]) => img.src));
  const images: Partial<Record<Category, Image>> = Object.fromEntries(chosen);
  for (const category of categories) {
    if (images[category]) continue;
    const pick = projects
      .filter((p) => p.categories.includes(category))
      .flatMap((p) => [p.cardImage, ...p.showcase, p.cover])
      .find(
        (img): img is Image =>
          !!img && !isTodo(img.src) && !img.src.endsWith(".gif") && !used.has(img.src),
      );
    if (pick) {
      used.add(pick.src);
      images[category] = pick;
    }
  }
  return images;
}

/** Categories that have at least one visible project (filter chips only show these). */
export function getActiveCategories(): Category[] {
  const used = new Set(getProjects().flatMap((p) => p.categories));
  return (Object.keys(CATEGORY_LABELS) as Category[]).filter((c) => used.has(c));
}

/**
 * Project for the packaging spotlight (DESIGN.md §9.1).
 * Production: only when the chosen project has all three real stages.
 * Development: falls back to any project with spotlight data so the slot is visible.
 */
export function getSpotlightProject(): Project | undefined {
  const { site, projects } = load();
  const chosen = isTodo(site.home.spotlightProject)
    ? undefined
    : projects.find((p) => p.slug === site.home.spotlightProject);

  if (chosen && spotlightBlockers(chosen).length === 0) return chosen;
  if (!showDrafts) return undefined;
  return chosen ?? projects.find((p) => p.spotlight);
}

/* ------------------------------------------------------------------ */
/* Testimonials & clients                                              */
/* ------------------------------------------------------------------ */

export function getTestimonials(): Testimonial[] {
  return visible(load().testimonials, testimonialBlockers).sort(byOrder);
}

export function getTestimonialForProject(project: Project): Testimonial | undefined {
  const testimonials = getTestimonials();
  return (
    (project.testimonialId && testimonials.find((t) => t.id === project.testimonialId)) ||
    testimonials.find((t) => t.projectSlug === project.slug)
  );
}

export function getClients(): Client[] {
  return visible(load().clients, clientBlockers).sort(byOrder);
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

/** Services section content; pillars filtered by publishability, process steps verified. */
export function getServicesContent(): ServicesContent {
  const { services } = load();
  return {
    ...services,
    services: visible(services.services, serviceBlockers),
    process: showDrafts
      ? services.process
      : services.process.filter((step) => !isTodo(step.title) && !isTodo(step.description)),
  };
}

export function getServices() {
  return getServicesContent().services;
}

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

/** Sort key: "present" first, then most recent. */
function dateKey(value: string): string {
  if (value === "present") return "9999-99";
  return isTodo(value) ? "0000-00" : value.padEnd(7, "-00").slice(0, 7);
}

export function getExperience(): ExperienceContent {
  const { experience } = load();
  return {
    roles: visible(experience.roles, experienceBlockers).sort(
      (a, b) =>
        dateKey(b.end).localeCompare(dateKey(a.end)) ||
        dateKey(b.start).localeCompare(dateKey(a.start)),
    ),
    education: visible(experience.education, educationBlockers),
    recognition: visible(experience.recognition, recognitionBlockers),
    tools: showDrafts ? experience.tools : verifiedList(experience.tools),
  };
}
