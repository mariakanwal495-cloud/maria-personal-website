/**
 * DRAFT PLACEHOLDER PROJECTS — development scaffolding only.
 *
 * They give the homepage and /work real slots to design against while Maria's
 * projects are being collected. They are drafts, so they NEVER appear in
 * production. Delete each one as a real project replaces it.
 */
import type { ProjectInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

function placeholderProject(n: number, extras: Partial<ProjectInput> = {}): ProjectInput {
  return {
    slug: `placeholder-project-${n}`,
    status: "draft",
    title: todo(`project ${n} name`),
    summary: todo(`project ${n} one-line summary`),
    categories: [],
    client: { name: todo(`project ${n} client name`) },
    year: todo(`project ${n} year`),
    role: todo(`Maria's role on project ${n}`),
    brief: [todo(`project ${n} brief`)],
    approach: [todo(`project ${n} approach`)],
    outcome: [todo(`project ${n} outcome`)],
    cover: { src: todo(`project ${n} cover image`), alt: todo(`project ${n} cover alt text`) },
    gallery: [
      {
        layout: "full",
        items: [
          {
            type: "image",
            src: todo(`project ${n} gallery image`),
            alt: todo(`project ${n} gallery alt text`),
          },
        ],
      },
    ],
    featured: true,
    order: n,
    ...extras,
  };
}

// placeholder-project-1 replaced by the real "drafted" project (2026-11-26).
export const placeholderProjects: ProjectInput[] = [
  placeholderProject(2),
  placeholderProject(3),
  placeholderProject(4, {
    spotlight: {
      concept: { src: todo("spotlight: concept / sketch image"), alt: todo("concept alt text") },
      design: { src: todo("spotlight: dieline / design image"), alt: todo("design alt text") },
      final: { src: todo("spotlight: final product photo"), alt: todo("final alt text") },
    },
  }),
];
