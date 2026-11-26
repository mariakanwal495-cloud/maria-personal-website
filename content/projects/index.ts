/**
 * Project registry. Import each project file here.
 * Order in this array doesn't matter — use each project's `order` field.
 */
import type { ProjectInput } from "@/lib/content/schema";
import { placeholderProjects } from "./placeholders";

export const projectsContent: ProjectInput[] = [
  // Real projects, e.g.:
  // brandNamePackaging,
  ...placeholderProjects,
];
