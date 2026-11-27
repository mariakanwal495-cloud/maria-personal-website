import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { Project } from "@/lib/content";
import { WorkCard } from "./WorkCard";

type NextProjectsProps = {
  /** The projects after this one, with their position in the full list. */
  items: { project: Project; index: number }[];
};

/**
 * Next work (DESIGN.md §8.5 v3): the following three projects as work-index cards
 * (3 cols on md+, stacked on mobile) with the same colour-flood hover as `/work`.
 */
export function NextProjects({ items }: NextProjectsProps) {
  if (items.length === 0) return null;

  return (
    <Section aria-labelledby="next-work-heading" spacing="compact">
      <Container>
        <div className="mb-(--stack-lg) flex flex-wrap items-end justify-between gap-4 border-b border-border pb-(--stack-md)">
          <Heading id="next-work-heading" as="h2" size="h2">
            Next work
          </Heading>
          <ArrowLink href="/work">View all work</ArrowLink>
        </div>

        <ul className="grid gap-x-(--gutter) gap-y-(--stack-lg) md:grid-cols-3">
          {items.map(({ project, index }) => (
            <li key={project.slug} className="reveal">
              <WorkCard project={project} index={index} titleAs="h3" />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
