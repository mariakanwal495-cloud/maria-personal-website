/**
 * Content loaders — the ONLY way components get content (CLAUDE.md §6).
 *
 * - All content is validated once, on first use. Invalid content throws a
 *   ContentError, which fails `next build`.
 * - Production returns only publishable entries (see publish.ts).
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
  type Project,
  type ServicesContent,
  type Site,
  type Testimonial,
} from "./schema";
import { isTodo, showDrafts, verifiedList } from "./todo";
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
  const spotlight = site.home.spotlightProject;
  if (!isTodo(spotlight)) {
    assertReference(slugs.has(spotlight), "content/site.ts", "home.spotlightProject", spotlight);
  }

  store = { site, projects, testimonials, clients, services, experience };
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

/** Homepage "Selected work" (DESIGN.md §8.1): featured projects, 4–6. */
export function getFeaturedProjects(limit = 6): Project[] {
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

/** "Next project" at the end of a case study (wraps around). */
export function getNextProject(slug: string): Project | undefined {
  const projects = getProjects();
  if (projects.length < 2) return undefined;
  const index = projects.findIndex((p) => p.slug === slug);
  return index === -1 ? undefined : projects[(index + 1) % projects.length];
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
