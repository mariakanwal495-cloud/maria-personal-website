import type { CSSProperties } from "react";
import { RevealWords } from "@/components/motion/RevealWords";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ArrowRightIcon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { Service } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";

const rise = (step: number): CSSProperties => ({ animationDelay: `${step * 80}ms` });

type ServicesHeroProps = {
  /** Approved services headline (one *accent* phrase); TODO → "Services". */
  headline: string;
  /** Optional intro sentence — omitted while it is a TODO. */
  description?: string;
  services: Service[];
};

/**
 * /services header (DESIGN.md §9.3): eyebrow, a page title whose words rise in, then an
 * index of the services — each row jumps to its section, with the row-fill hover.
 */
export function ServicesHero({ headline, description, services }: ServicesHeroProps) {
  const count = String(services.length).padStart(2, "0");
  const title = isTodo(headline) ? "Services" : headline;

  return (
    <header>
      <Eyebrow className="animate-rise-in" style={rise(0)}>
        Services <span className="tabular">({count})</span>
      </Eyebrow>
      <Heading
        id="services-heading"
        as="h1"
        size="display"
        accentEm
        className="mt-(--stack-md) max-w-[16ch]"
      >
        <RevealWords text={title} mode="enter" delay={80} />
      </Heading>
      {description && !isTodo(description) && (
        <Text
          variant="lead"
          tone="soft"
          measure
          className="mt-(--stack-md) animate-rise-in"
          style={rise(3)}
        >
          {description}
        </Text>
      )}

      {services.length > 0 && (
        <nav aria-label="Services on this page" className="mt-(--stack-lg)">
          <ol className="border-t border-border-strong">
            {services.map((service, i) => (
              <li
                key={service.id}
                className="animate-rise-in border-b border-border"
                style={rise(4 + i)}
              >
                <a
                  href={`#${service.id}`}
                  className="group row-fill grid grid-cols-[3rem_1fr_auto] items-center gap-4 px-2 py-5 md:grid-cols-[5rem_1fr_auto] md:px-4 md:py-6"
                >
                  <span className="tabular text-label text-fg-muted transition-colors duration-300 group-hover:text-current group-focus-visible:text-current">
                    {service.number}
                  </span>
                  <span className="text-h3 transition-transform duration-500 ease-out-quint [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-2">
                    {service.title}
                  </span>
                  <ArrowRightIcon
                    size={24}
                    className="rotate-90 transition-transform duration-500 ease-out-quint [@media(hover:hover)_and_(pointer:fine)]:group-hover:rotate-45"
                  />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </header>
  );
}
