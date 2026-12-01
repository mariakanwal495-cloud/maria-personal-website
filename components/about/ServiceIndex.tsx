import Link from "next/link";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowUpRightIcon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import type { Service } from "@/lib/content";
import { splitFirstSentence } from "@/lib/content/format";
import { isTodo } from "@/lib/content/todo";

type ServiceIndexProps = {
  services: Service[];
  /** The services page; each row links to its section there. */
  href: string;
  index?: string;
};

/**
 * "What I do" (DESIGN.md §11.1): a compact index of the three services — number, title,
 * the first sentence of her description (verbatim) — each row linking to /services.
 * Hover: title nudges 8px, arrow turns (fine pointers, transform only).
 */
export function ServiceIndex({ services, href, index }: ServiceIndexProps) {
  if (services.length === 0) return null;

  return (
    <Section aria-labelledby="about-services-heading">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-border-strong pb-(--stack-sm)">
          <Eyebrow as="h2" id="about-services-heading" index={index}>
            What I do
          </Eyebrow>
          <ArrowLink href={href}>Explore services</ArrowLink>
        </div>

        <ul>
          {services.map((service) => {
            const [first] = isTodo(service.description[0])
              ? [undefined]
              : splitFirstSentence(service.description[0]);
            return (
              <li key={service.id} className="reveal border-b border-border">
                <Link
                  href={`${href}#${service.id}`}
                  className="group grid gap-2 py-(--stack-md) md:grid-cols-12 md:items-baseline md:gap-(--gutter)"
                >
                  <span className="tabular text-label text-fg-muted md:col-span-1">
                    {service.number}
                  </span>
                  <h3 className="text-h3 transition-transform duration-500 ease-out-quint md:col-span-5 [@media(hover:hover)]:group-hover:translate-x-2">
                    {service.title}
                  </h3>
                  {first && <p className="text-body text-fg-soft md:col-span-5">{first}</p>}
                  <ArrowUpRightIcon
                    size={28}
                    className="hidden justify-self-end text-fg transition-transform duration-500 ease-out-quint md:col-span-1 md:block [@media(hover:hover)]:group-hover:rotate-45"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
