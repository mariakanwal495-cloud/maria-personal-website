import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import type { Project } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";

const STAGES = [
  { key: "concept", label: "Concept" },
  { key: "design", label: "Design" },
  { key: "final", label: "Final" },
] as const;

/**
 * Packaging spotlight (DESIGN.md §9.1) — one real packaging project told in three frames.
 * Phase 3 renders the stacked layout (the mobile / reduced-motion version);
 * the desktop scroll-pinned sequence is added in the Phase 6 motion pass.
 */
export function PackagingSpotlight({ project }: { project?: Project }) {
  if (!project?.spotlight) return null;
  const { spotlight } = project;

  return (
    <Section theme="night" spacing="large" aria-labelledby="spotlight-heading">
      <Container>
        <Eyebrow>Packaging spotlight</Eyebrow>
        <Heading id="spotlight-heading" as="h2" size="h2" className="mt-(--stack-sm) max-w-[20ch]">
          {isTodo(project.title) ? <Placeholder label={project.title} /> : project.title}
        </Heading>

        <ol className="mt-(--stack-lg) grid gap-(--gutter) md:grid-cols-3">
          {STAGES.map(({ key, label }, i) => {
            const image = spotlight[key];
            return (
              <li key={key}>
                <ContentImage
                  image={image}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  aspectClassName="aspect-[4/5]"
                />
                <p className="mt-(--stack-sm) flex items-center gap-3 text-label text-fg-muted uppercase">
                  <span className="tabular text-fg">{`0${i + 1} / 03`}</span>
                  {label}
                </p>
                {image.caption && !isTodo(image.caption) && (
                  <p className="mt-2 text-small text-fg-soft">{image.caption}</p>
                )}
              </li>
            );
          })}
        </ol>

        <div className="mt-(--stack-lg)">
          <ArrowLink href={`/work/${project.slug}`}>Read the case study</ArrowLink>
        </div>
      </Container>
    </Section>
  );
}
