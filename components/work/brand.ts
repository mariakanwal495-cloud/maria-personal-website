import type { CSSProperties } from "react";
import type { Project } from "@/lib/content";

/**
 * CSS variables for a project's key colour (DESIGN.md §8.6): `--brand` (background) and
 * `--brand-ink` (text that passes on it). Projects without one fall back to night/paper.
 */
export function brandStyle(project: Project): CSSProperties {
  const color = project.brand?.color ?? "var(--color-night)";
  const ink = project.brand?.ink === "dark" ? "var(--color-ink)" : "var(--color-paper)";
  return { "--brand": color, "--brand-ink": ink } as CSSProperties;
}
