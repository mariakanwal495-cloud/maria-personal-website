import { RevealWords } from "@/components/motion/RevealWords";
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
 * (3 cols on md+, a swipe row on mobile) with the same colour-flood hover as `/work`.
 */
export function NextProjects({ items }: NextProjectsProps) {
  if (items.length === 0) return null;

  return (
    <Section aria-labelledby="next-work-heading" spacing="compact">
      <Container>
        <div className="mb-(--stack-lg) flex flex-wrap items-end justify-between gap-4 border-b border-border pb-(--stack-md)">
          <Heading id="next-work-heading" as="h2" size="h2">
            <RevealWords text="Next work" />
          </Heading>
          <ArrowLink href="/work">View all work</ArrowLink>
        </div>

        {/* Mobile: a swipe row with the next card peeking, instead of three full-height cards. */}
        <ul className="-mx-(--page-margin) flex snap-x snap-mandatory scroll-px-(--page-margin) [scrollbar-width:none] gap-4 overflow-x-auto px-(--page-margin) pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-x-(--gutter) md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
          {items.map(({ project, index }) => (
            <li key={project.slug} className="w-[78%] shrink-0 reveal snap-start md:w-auto">
              <WorkCard project={project} index={index} titleAs="h3" />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
