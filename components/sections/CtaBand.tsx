import { useId, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { getSite, type NavItem } from "@/lib/content";
import { SignoffWordmark } from "./SignoffWordmark";

type CtaBandProps = {
  /** Headline — must be Maria's approved copy. Wrap one word in <em> for the italic accent. */
  heading: ReactNode;
  eyebrow?: string;
  /** Defaults to the site's primary CTA ("Start a project"). */
  action?: NavItem;
  /** Show the enquiry email with copy button beside the action. */
  showEmail?: boolean;
  /** Show Maria's name as the large sign-off wordmark under the headline (§12.1). */
  showSignoff?: boolean;
  theme?: "night" | "paper";
  /** Heading level — h2 inside pages (default). */
  as?: "h2" | "h3";
};

/**
 * Reusable closing call to action (DESIGN.md §12.1). Compact split layout: headline left,
 * actions right (service shortcuts row removed 2026-11-27). On night it sits directly above the
 * night footer, so its bottom padding is reduced and the two read as one closing block.
 */
export function CtaBand({
  heading,
  eyebrow,
  action = getSite().primaryCta,
  showEmail = true,
  showSignoff = true,
  theme = "night",
  as = "h2",
}: CtaBandProps) {
  const headingId = useId();

  return (
    <Section
      theme={theme}
      spacing="none"
      aria-labelledby={headingId}
      className={theme === "night" ? "pt-(--section-y-sm) pb-(--stack-lg)" : "py-(--section-y-sm)"}
    >
      <Container>
        <div className="grid reveal gap-(--stack-lg) lg:grid-cols-12 lg:items-end lg:gap-(--gutter)">
          <div className="lg:col-span-7">
            {eyebrow && <Eyebrow className="mb-(--stack-sm)">{eyebrow}</Eyebrow>}
            <Heading
              id={headingId}
              as={as}
              size="h1"
              accentEm
              className="max-w-[18ch] text-balance"
            >
              {heading}
            </Heading>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <ButtonLink href={action.href} size="lg" variant="accent" icon>
              {action.label}
            </ButtonLink>
            {showEmail && <EmailLink copyable tone="muted" />}
          </div>
        </div>

        {showSignoff && (
          <div className="mt-(--stack-md)">
            <SignoffWordmark name={getSite().name} />
          </div>
        )}
      </Container>
    </Section>
  );
}
