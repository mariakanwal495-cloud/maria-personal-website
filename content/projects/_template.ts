/**
 * PROJECT TEMPLATE — copy this file to `content/projects/<slug>.ts`, fill it in
 * with Maria's verified information, then register it in `content/projects/index.ts`.
 * This file itself is NOT loaded.
 *
 * Rules (CLAUDE.md §3):
 * - Only verified facts. Anything unknown stays todo("…").
 * - `results` only with a real source. Never estimate or round up.
 * - Set `workPermission: "confirmed"` only when Maria confirms the work may be shown.
 * - `client.display`: "name" (permission to name the client) or "anonymise" (+ alias).
 * - Images go in /public/images/projects/<slug>/ and need width + height in pixels.
 * - Set `status: "published"` when complete. Drafts never appear in production.
 */
import type { ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

export const projectTemplate = {
  slug: "client-project-name",
  status: "draft",

  title: todo("project name"),
  summary: todo("one-line summary"),
  categories: [], // "logo" | "brand-identity" | "packaging"
  categoriesConfirmed: false, // true once Maria confirms the categories

  client: {
    name: todo("client name"),
    display: "pending", // "name" | "anonymise"
    // alias: "A UK skincare brand",   ← only with display: "anonymise"
  },
  workPermission: "pending",

  year: todo("year"),
  role: todo("Maria's role on the project"),
  services: [todo("services provided")],
  deliverables: [todo("deliverables")],

  brief: [todo("brief / challenge — paragraph")],
  approach: [todo("approach — paragraph")],
  outcome: [todo("outcome — paragraph")],
  results: [
    // { value: "…", label: "…", source: "client report, 2025" }  ← verified only
  ],

  cover: {
    src: todo("cover image, at least 2400px wide"),
    alt: todo("describe the work shown"),
    // width: 2400, height: 1500,   ← required once src is a real path
  },
  gallery: [
    {
      layout: "full",
      items: [{ type: "image", src: todo("gallery image"), alt: todo("alt text") }],
    },
  ],
  process: [],
  // spotlight: { concept: {...}, design: {...}, final: {...} },   ← packaging spotlight only

  featured: false,
  order: 100,
  // testimonialId: "testimonial-id",
} satisfies ProjectInput;
