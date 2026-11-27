/**
 * Publishability rules — whether an entry is complete AND permitted enough to
 * appear in production. Each check returns the list of blockers (empty = ready).
 *
 * Fields not listed here may still contain TODOs; components simply omit them.
 */
import type {
  Client,
  EducationEntry,
  ExperienceEntry,
  Image,
  Project,
  RecognitionEntry,
  Service,
  Testimonial,
} from "./schema";
import { isTodo } from "./todo";

export type Blockers = string[];

function needText(blockers: Blockers, value: unknown, label: string) {
  if (isTodo(value)) blockers.push(`${label} is missing`);
}

function needImage(blockers: Blockers, image: Image | undefined, label: string) {
  if (!image || isTodo(image.src)) blockers.push(`${label} image is missing`);
  else if (isTodo(image.alt)) blockers.push(`${label} alt text is missing`);
}

function needPublished(blockers: Blockers, status: "draft" | "published") {
  if (status !== "published") blockers.push('status is "draft"');
}

export function projectBlockers(project: Project): Blockers {
  const b: Blockers = [];
  needPublished(b, project.status);
  if (project.workPermission !== "confirmed")
    b.push("permission to show this work is not confirmed");
  needText(b, project.title, "title");
  needText(b, project.summary, "summary");
  // Year and role are optional for publishing (owner decision, 2026-11-28): when missing
  // they are simply not shown. They still appear as TODOs on /styleguide/content.
  if (project.categories.length === 0) b.push("no category (logo / brand-identity / packaging)");
  else if (!project.categoriesConfirmed)
    b.push("categories are provisional — not yet confirmed by Maria");
  needImage(b, project.cover, "cover");

  const { client } = project;
  if (client.display === "pending")
    b.push("client name display is not confirmed (name / anonymise)");
  if (client.display === "name") needText(b, client.name, "client name");
  if (client.display === "anonymise") needText(b, client.alias, "anonymised client label");
  return b;
}

/** The spotlight needs all three real stages (DESIGN.md §9.1). */
export function spotlightBlockers(project: Project): Blockers {
  const b = projectBlockers(project);
  const s = project.spotlight;
  if (!s) return [...b, "no spotlight images (concept / design / final)"];
  needImage(b, s.concept, "spotlight concept");
  needImage(b, s.design, "spotlight design");
  needImage(b, s.final, "spotlight final");
  return b;
}

export function testimonialBlockers(t: Testimonial): Blockers {
  const b: Blockers = [];
  needPublished(b, t.status);
  if (t.permission !== "confirmed") b.push("publishing permission is not confirmed");
  needText(b, t.quote, "quote");
  needText(b, t.name, "name");
  if (t.rating !== undefined && isTodo(t.ratingSource)) {
    b.push("star rating has no source (e.g. the review platform it comes from)");
  }
  return b;
}

export function clientBlockers(c: Client): Blockers {
  const b: Blockers = [];
  needPublished(b, c.status);
  if (c.permission !== "confirmed") b.push("permission to show this logo is not confirmed");
  needText(b, c.name, "name");
  needImage(b, c.logo, "logo");
  return b;
}

export function serviceBlockers(s: Service): Blockers {
  const b: Blockers = [];
  needPublished(b, s.status);
  needText(b, s.title, "title");
  needText(b, s.description[0], "description");
  return b;
}

export function experienceBlockers(e: ExperienceEntry): Blockers {
  const b: Blockers = [];
  needPublished(b, e.status);
  needText(b, e.role, "role");
  needText(b, e.company, "company");
  needText(b, e.start, "start date");
  needText(b, e.end, "end date");
  return b;
}

export function educationBlockers(e: EducationEntry): Blockers {
  const b: Blockers = [];
  needPublished(b, e.status);
  needText(b, e.qualification, "qualification");
  needText(b, e.institution, "institution");
  return b;
}

export function recognitionBlockers(r: RecognitionEntry): Blockers {
  const b: Blockers = [];
  needPublished(b, r.status);
  needText(b, r.title, "title");
  needText(b, r.issuer, "issuer");
  return b;
}
