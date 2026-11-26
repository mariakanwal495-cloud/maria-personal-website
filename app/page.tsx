import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getSite } from "@/lib/content";

/**
 * TEMPORARY holding page — the real homepage is built in Phase 3 (DESIGN.md §17).
 * Uses only verified facts (name + positioning).
 */
export default function HomePage() {
  const site = getSite();
  return (
    <Section spacing="large">
      <Container>
        <Eyebrow>{site.roles.join(" · ")}</Eyebrow>
        <Heading as="h1" size="display-xl" className="mt-(--stack-md)">
          {site.name}
        </Heading>
        <Text variant="lead" tone="soft" measure className="mt-(--stack-md)">
          Homepage in progress — Phase 3.
        </Text>
        {process.env.NODE_ENV !== "production" && (
          <div className="mt-(--stack-lg)">
            <ArrowLink href="/styleguide">View the design system</ArrowLink>
          </div>
        )}
      </Container>
    </Section>
  );
}
