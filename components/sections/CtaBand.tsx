import Link from "next/link";
import { useId, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ArrowRightIcon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { getServices, getSite, type NavItem } from "@/lib/content";

type CtaBandProps = {
  /** Headline — must be Maria's approved copy. Wrap one word in <em> for the italic accent. */
  heading: ReactNode;
  eyebrow?: string;
  /** Defaults to the site's primary CTA ("Start a project"). */
  action?: NavItem;
  /** Show the enquiry email with copy button beside the action. */
  showEmail?: boolean;
  /** Show the service shortcuts row (each pre-selects the service on /contact). */
  showServices?: boolean;
  theme?: "night" | "paper";
  /** Heading level — h2 inside pages (default). */
  as?: "h2" | "h3";
};

/**
 * Reusable closing call to action (DESIGN.md §12.1). Compact split layout: headline left,
 * actions right, service shortcuts beneath a hairline. On night it sits directly above the
 * night footer, so its bottom padding is reduced and the two read as one closing block.
 */
export function CtaBand({
  heading,
  eyebrow,
  action = getSite().primaryCta,
  showEmail = true,
  showServices = true,
  theme = "night",
  as = "h2",
}: CtaBandProps) {
  const headingId = useId();
  const services = showServices ? getServices() : [];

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

        {services.length > 0 && (
          <div className="mt-(--stack-lg) flex reveal flex-col gap-4 border-t border-border pt-(--stack-md) md:flex-row md:items-center md:justify-between">
            <p className="text-label text-fg-muted uppercase">I can help with</p>
            <ul className="flex flex-wrap gap-2">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`${action.href}?service=${service.id}`}
                    className="group inline-flex h-11 items-center gap-2 rounded-pill border-[1.5px] border-border-strong px-5 text-small font-medium text-fg transition-[background-color,color,border-color] duration-300 ease-out-quint hover:border-fg hover:bg-fg hover:text-canvas"
                  >
                    {service.title}
                    <ArrowRightIcon
                      size={14}
                      className="-rotate-45 transition-transform duration-300 ease-out-quint group-hover:rotate-0"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </Section>
  );
}
