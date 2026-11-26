/**
 * Project registry. Import each project file here.
 * Order in this array doesn't matter — use each project's `order` field.
 */
import type { ProjectInput } from "@/lib/content/schema";
import { drafted } from "./drafted";
import { placeholderProjects } from "./placeholders";

export const projectsContent: ProjectInput[] = [drafted, ...placeholderProjects];
