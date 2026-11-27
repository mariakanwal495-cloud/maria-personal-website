/**
 * Content status report — what is still missing before each entry can go live.
 * Used by the dev-only /styleguide/content page. Reads ALL entries, including drafts.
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
  testimonialBlockers,
  type Blockers,
} from "./publish";
import {
  clientSchema,
  experienceContentSchema,
  projectSchema,
  servicesContentSchema,
  testimonialSchema,
} from "./schema";
import { findDrafts, findTodos } from "./todo";

export type ReportEntry = {
  id: string;
  /** Empty = publishable. */
  blockers: Blockers;
  /** Every TODO placeholder still inside the entry. */
  todos: { path: string; label: string }[];
  /** Temporary draft("…") copy that must be replaced with Maria's approved wording. */
  drafts: { path: string; text: string }[];
};

export type ReportGroup = { title: string; source: string; entries: ReportEntry[] };

function entries<T>(
  items: readonly T[],
  id: (item: T) => string,
  blockers: (item: T) => Blockers,
): ReportEntry[] {
  return items.map((item) => ({
    id: id(item),
    blockers: blockers(item),
    todos: findTodos(item),
    drafts: findDrafts(item),
  }));
}

export function getContentReport(): ReportGroup[] {
  // Content has already been validated by the loaders; parse() here only applies defaults.
  const projects = projectsContent.map((p) => projectSchema.parse(p));
  const testimonials = testimonialsContent.map((t) => testimonialSchema.parse(t));
  const clients = clientsContent.map((c) => clientSchema.parse(c));
  const services = servicesContentSchema.parse(servicesContent);
  const experience = experienceContentSchema.parse(experienceContent);

  return [
    {
      title: "Site information",
      source: "content/site.ts",
      entries: [
        {
          id: "site",
          blockers: [],
          todos: findTodos(siteContent),
          drafts: findDrafts(siteContent),
        },
      ],
    },
    {
      title: "Projects",
      source: "content/projects/",
      entries: entries(projects, (p) => p.slug, projectBlockers),
    },
    {
      title: "Testimonials",
      source: "content/testimonials.ts",
      entries: entries(testimonials, (t) => t.id, testimonialBlockers),
    },
    {
      title: "Clients",
      source: "content/clients.ts",
      entries: entries(clients, (c) => c.id, clientBlockers),
    },
    {
      title: "Services",
      source: "content/services.ts",
      entries: [
        {
          id: "intro, process & pricing",
          blockers: services.pricing.stance === "unconfirmed" ? ["pricing stance not decided"] : [],
          todos: findTodos({ intro: services.intro, process: services.process }),
          drafts: findDrafts({ intro: services.intro, process: services.process }),
        },
        ...entries(services.services, (s) => s.id, serviceBlockers),
      ],
    },
    {
      title: "Experience",
      source: "content/experience.ts",
      entries: [
        ...entries(experience.roles, (e) => e.id, experienceBlockers),
        ...entries(experience.education, (e) => e.id, educationBlockers),
        ...entries(experience.recognition, (e) => e.id, recognitionBlockers),
        {
          id: "tools",
          blockers: [],
          todos: findTodos(experience.tools),
          drafts: findDrafts(experience.tools),
        },
      ],
    },
  ];
}

/** Number of temporary draft("…") strings across all content (dev preview badge). */
export function getDraftCount(): number {
  return getContentReport()
    .flatMap((group) => group.entries)
    .reduce((sum, entry) => sum + entry.drafts.length, 0);
}
