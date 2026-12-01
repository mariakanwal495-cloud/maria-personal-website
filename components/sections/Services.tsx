import Link from "next/link";
import { RevealWords } from "@/components/motion/RevealWords";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ArrowRightIcon } from "@/components/ui/Icon";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import {
  splitFirstSentence,
  type Category,
  type Image,
  type NavItem,
  type Service,
} from "@/lib/content";
import { isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";
import { ServiceGlyph } from "./ServiceGlyph";

type ServicesProps = {
  /** Optional headline from content (TODO → "Services" is the heading). */
  headline?: string;
  services: Service[];
  /** Categories that have visible work → the card links to its filtered work list. */
  activeCategories: Category[];
  /** Real work per category (visible projects only) — replaces the illustration. */
  thumbnails: Partial<Record<Category, Image>>;
  /** Primary CTA ("Start a project") — each card pre-selects its service. */
  cta: NavItem;
  /** Night by default; paper when it would otherwise sit directly under the night hero. */
  theme?: "night" | "paper";
};

/** Hover dimming of the sibling cards — pointer devices only (DESIGN.md §9, §14.2). */
const focusRow =
  "[@media(hover:hover)_and_(pointer:fine)]:lg:[&:has(>li:hover)>li:not(:hover)]:opacity-55";

/**
 * Services (DESIGN.md §9, v4): a compact header and three service cards in one row —
 * illustration (or real work), the opening line of Maria's copy, and a tossed pile of
 * "what's included" pills that straighten on hover. Below lg: a swipeable snap row.
 */
export function Services({
  headline,
  services,
  activeCategories,
  thumbnails,
  cta,
  theme = "night",
}: ServicesProps) {
  if (services.length === 0) return null;
  const hasHeadline = headline !== undefined && !isTodo(headline);
  const count = String(services.length).padStart(2, "0");

  return (
    <Section theme={theme} id="services" aria-labelledby="services-heading">
      <Container>
        <header className="mb-(--stack-lg) flex reveal flex-col gap-(--stack-sm)">
          {hasHeadline && (
            <Eyebrow>
              Services <span className="tabular">({count})</span>
            </Eyebrow>
          )}
          <Heading id="services-heading" as="h2" size="h2" accentEm className="max-w-[22ch]">
            {hasHeadline ? (
              <RevealWords text={headline} />
            ) : (
              <>
                Services{" "}
                <sup className="tabular align-super text-label text-fg-muted">({count})</sup>
              </>
            )}
          </Heading>
        </header>

        <ul
          aria-label="Services"
          className={cn(
            "-mx-(--page-margin) flex reveal snap-x snap-mandatory scroll-px-(--page-margin) [scrollbar-width:none] gap-4 overflow-x-auto px-(--page-margin) pb-2 [&::-webkit-scrollbar]:hidden",
            "lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-(--gutter) lg:overflow-visible lg:px-0 lg:pb-0",
            focusRow,
          )}
        >
          {services.map((service, i) => (
            <li
              key={service.id}
              className="w-[85%] shrink-0 snap-start transition-opacity duration-300 ease-out-quint sm:w-[60%] lg:w-auto"
            >
              <ServiceCard
                service={service}
                position={`${String(i + 1).padStart(2, "0")} / ${count}`}
                hasWork={activeCategories.includes(service.id)}
                thumbnail={thumbnails[service.id]}
                cta={cta}
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/** Small alternating tilts for the pill pile — deterministic, so SSR and hydration match. */
const TILTS = [
  "-rotate-3",
  "rotate-2",
  "-rotate-1",
  "rotate-3",
  "-rotate-2",
  "rotate-1",
  "-rotate-3",
];

function ServiceCard({
  service,
  position,
  hasWork,
  thumbnail,
  cta,
}: {
  service: Service;
  position: string;
  hasWork: boolean;
  thumbnail?: Image;
  cta: NavItem;
}) {
  const [first] = service.description;
  const lead = first && !isTodo(first) ? splitFirstSentence(first)[0] : undefined;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-[border-color] duration-300 ease-out-quint hover:border-border-strong">
      <div className="relative aspect-[2/1] overflow-hidden border-b border-border bg-canvas">
        <div className="size-full transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]">
          {thumbnail ? (
            <ContentImage
              image={{ ...thumbnail, alt: "" }}
              sizes="(min-width: 1024px) 33vw, 85vw"
              aspectClassName="aspect-[2/1]"
              className="rounded-none"
            />
          ) : (
            <ServiceGlyph id={service.id} />
          )}
        </div>
        <span className="tabular absolute top-3 left-3 rounded-pill border border-border bg-surface px-3 py-1 text-label text-fg-muted">
          {position}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
        <Heading as="h3" size="h4">
          {service.title}
        </Heading>
        {lead ? (
          <Text variant="small" tone="soft" className="max-w-[42ch]">
            {lead}
          </Text>
        ) : (
          <Placeholder label={first ?? "TODO(content): service description"} />
        )}

        {service.subServices.length > 0 && (
          <ul aria-label={`Included in ${service.title}`} className="flex flex-wrap gap-1.5 pt-1">
            {service.subServices.map((item, i) => (
              <li
                key={i}
                style={{ transitionDelay: `${i * 40}ms` }}
                className={cn(
                  "rounded-pill bg-fg px-3 py-1.5 text-[0.8125rem] leading-tight font-medium text-canvas",
                  "transition-transform duration-300 ease-out-quint motion-safe:group-hover:rotate-0",
                  TILTS[i % TILTS.length],
                )}
              >
                {isTodo(item) ? <Placeholder label={item} /> : item}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-4">
          {/* Stretched link: the whole card starts an enquiry for this service. */}
          <Link
            href={`${cta.href}?service=${service.id}`}
            className="text-small font-semibold text-fg after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-focus"
          >
            {cta.label}
            <span className="sr-only">: {service.title}</span>
          </Link>
          <div className="flex items-center gap-4">
            {hasWork && (
              <Link
                href={`/work?category=${service.id}`}
                className="relative z-10 inline-flex min-h-11 items-center link-draw text-small text-fg-muted hover:text-fg"
              >
                Related work<span className="sr-only">: {service.title}</span>
              </Link>
            )}
            <span
              aria-hidden="true"
              className="inline-flex size-10 items-center justify-center rounded-pill border border-border-strong text-fg transition-[background-color,color,border-color] duration-300 ease-out-quint group-hover:border-fg group-hover:bg-fg group-hover:text-canvas"
            >
              <ArrowRightIcon
                size={16}
                className="-rotate-45 transition-transform duration-300 ease-out-quint group-hover:rotate-0"
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
