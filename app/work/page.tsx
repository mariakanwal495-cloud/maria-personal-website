import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { RevealWords } from "@/components/motion/RevealWords";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { WorkCard } from "@/components/work/WorkCard";
import { WorkFilters } from "@/components/work/WorkFilters";
import { WorkIndexHero } from "@/components/work/WorkIndexHero";
import {
  CATEGORY_LABELS,
  getActiveCategories,
  getProjects,
  getSite,
  isTodo,
  sealText,
  verified,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: `Selected logo, brand identity and packaging work by ${getSite().name}.`,
};

/**
 * Work index (DESIGN.md §8.4 v4): title + fanned project stack, filter chips, then a 3 / 2 / 1-column
 * grid of cards that flood with each project's colour on hover.
 */
export default function WorkPage() {
  const site = getSite();
  const projects = getProjects();
  const activeCategories = getActiveCategories();
  const ctaHeadline = site.cta.headline;

  return (
    <>
      <Section
        spacing="none"
        aria-labelledby="work-heading"
        className="pt-(--stack-lg) pb-(--section-y) md:pt-(--section-y-sm)"
      >
        <Container>
          <WorkIndexHero
            count={projects.length}
            intro={site.footerLine}
            disciplines={activeCategories.map((id) => CATEGORY_LABELS[id])}
            stack={projects.slice(0, 3)}
            sealText={sealText(
              site.roles,
              activeCategories.map((id) => CATEGORY_LABELS[id]),
            )}
          />
          {projects.length > 0 ? (
            <WorkFilters
              filters={activeCategories.map((id) => ({ id, label: CATEGORY_LABELS[id] }))}
              items={projects.map((project, i) => ({
                key: project.slug,
                categories: project.categories,
                card: <WorkCard project={project} index={i} eager={i < 2} />,
              }))}
            />
          ) : (
            <Text variant="lead" tone="soft">
              New work is being prepared — check back soon.
            </Text>
          )}
        </Container>
      </Section>

      {!isTodo(ctaHeadline) && (
        <CtaBand
          eyebrow={verified(site.cta.eyebrow)}
          heading={<RevealWords text={ctaHeadline} />}
        />
      )}
    </>
  );
}
