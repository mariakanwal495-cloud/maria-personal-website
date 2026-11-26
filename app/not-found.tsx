import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  const site = getSite();
  return (
    <Section spacing="large">
      <Container>
        <Eyebrow>Error 404</Eyebrow>
        <Heading as="h1" size="display" className="mt-(--stack-md) max-w-[16ch]">
          This page <em>doesn&apos;t</em> exist
        </Heading>
        <Text variant="lead" tone="soft" measure className="mt-(--stack-md)">
          The link may be broken, or the page may have moved.
        </Text>
        <div className="mt-(--stack-lg) flex flex-wrap gap-4">
          <ButtonLink href="/" icon>
            Back to home
          </ButtonLink>
          <ButtonLink href={site.secondaryCta.href} variant="secondary">
            {site.secondaryCta.label}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
