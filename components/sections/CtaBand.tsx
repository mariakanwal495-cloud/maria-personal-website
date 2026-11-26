import { useId, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { getSite, type NavItem } from "@/lib/content";

type CtaBandProps = {
  /** Headline — must be Maria's approved copy. Wrap one word in <em> for the italic accent. */
  heading: ReactNode;
  eyebrow?: string;
  /** Defaults to the site's primary CTA ("Start a project"). */
  action?: NavItem;
  /** Show the enquiry email with copy button beside the action. */
  showEmail?: boolean;
  theme?: "night" | "paper";
  /** Heading level — h2 inside pages (default). */
  as?: "h2" | "h3";
};

/** Reusable closing call to action (DESIGN.md §12.1). Left-aligned, night theme by default. */
export function CtaBand({
  heading,
  eyebrow,
  action = getSite().primaryCta,
  showEmail = true,
  theme = "night",
  as = "h2",
}: CtaBandProps) {
  const headingId = useId();
  return (
    <Section theme={theme} spacing="large" aria-labelledby={headingId}>
      <Container>
        {eyebrow && <Eyebrow className="mb-(--stack-md)">{eyebrow}</Eyebrow>}
        <Heading id={headingId} as={as} size="display-xl" accentEm className="max-w-[14ch]">
          {heading}
        </Heading>
        <div className="mt-(--stack-lg) flex flex-col items-start gap-6 md:flex-row md:flex-wrap md:items-center md:gap-8">
          <ButtonLink href={action.href} size="lg" icon>
            {action.label}
          </ButtonLink>
          {showEmail && <EmailLink copyable size="lead" />}
        </div>
      </Container>
    </Section>
  );
}
