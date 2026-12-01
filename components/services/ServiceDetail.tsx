import Link from "next/link";
import { RevealWords } from "@/components/motion/RevealWords";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { Image, NavItem, Project, Service } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";

type ServiceDetailProps = {
  service: Service;
  /** "01 / 03" */
  position: string;
  /** Real work from this category (decorative here — the projects are linked below). */
  image?: Image;
  /** Visible projects in this category (up to three are shown). */
  projects: Project[];
  cta: NavItem;
  theme: "paper" | "night";
};

/**
 * One service on /services (DESIGN.md §9.3): a sticky title column (number, title whose
 * words rise in, "Start a project") beside Maria's full copy, verbatim, the "what's
 * included" list and related work. The image settles from 1.1 → 1 as it scrolls in.
 */
export function ServiceDetail({
  service,
  position,
  image,
  projects,
  cta,
  theme,
}: ServiceDetailProps) {
  const headingId = `${service.id}-heading`;
  const [lead, ...rest] = service.description;
  const related = projects.slice(0, 3);

  return (
    <Section
      id={service.id}
      theme={theme}
      aria-labelledby={headingId}
      className="scroll-mt-(--header-h)"
    >
      <Container className="grid gap-(--stack-lg) lg:grid-cols-12 lg:gap-(--gutter)">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+var(--stack-md))]">
            <Eyebrow className="reveal">
              <span className="tabular">{position}</span>
            </Eyebrow>
            <Heading id={headingId} as="h2" size="h1" className="mt-(--stack-md) max-w-[12ch]">
              <RevealWords text={service.title} />
            </Heading>
            <div className="mt-(--stack-md) flex reveal flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href={`${cta.href}?service=${service.id}`} icon>
                {cta.label}
              </ButtonLink>
              {related.length > 0 && (
                <ArrowLink href={`/work?category=${service.id}`}>Related work</ArrowLink>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-(--stack-lg) lg:col-span-7">
          {image && (
            <div className="overflow-hidden rounded-lg">
              <div className="scroll-settle">
                <ContentImage
                  image={{ ...image, alt: "" }}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  aspectClassName="aspect-[16/10]"
                  className="rounded-none"
                />
              </div>
            </div>
          )}

          <div className="flex reveal flex-col gap-(--stack-sm)">
            {lead && !isTodo(lead) ? (
              <Text variant="lead" measure>
                {lead}
              </Text>
            ) : (
              <Placeholder label={lead ?? "TODO(content): service description"} />
            )}
            {rest
              .filter((p) => !isTodo(p))
              .map((paragraph, i) => (
                <Text key={i} tone="soft" measure>
                  {paragraph}
                </Text>
              ))}
          </div>

          {service.subServices.length > 0 && <Included service={service} />}
          {related.length > 0 && <RelatedWork service={service} projects={related} />}
        </div>
      </Container>
    </Section>
  );
}

/** "What's included" — her items, listed. Hover: the item nudges 8px and a hairline draws under it. */
function Included({ service }: { service: Service }) {
  return (
    <div>
      <h3 className="reveal border-b border-border-strong pb-(--stack-sm) text-label text-fg-muted uppercase">
        What’s included
      </h3>
      <ul>
        {service.subServices.map((item, i) => (
          <li
            key={i}
            className="group relative flex reveal items-baseline gap-4 border-b border-border py-4"
          >
            <span className="tabular text-label text-fg-muted transition-colors duration-300 ease-out-quint [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-accent-text">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-h4 transition-transform duration-500 ease-out-quint [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-2">
              {isTodo(item) ? <Placeholder label={item} /> : item}
            </span>
            {/* Hairline that draws across the row on hover (transform only). */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-fg transition-transform duration-500 ease-out-quint [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-x-100"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Up to three projects in this category — image zooms on hover, title underline draws. */
function RelatedWork({ service, projects }: { service: Service; projects: Project[] }) {
  return (
    <div>
      <h3 className="reveal border-b border-border-strong pb-(--stack-sm) text-label text-fg-muted uppercase">
        Related work
      </h3>
      <ul className="mt-(--stack-md) grid grid-cols-3 gap-3 md:gap-(--gutter)">
        {projects.map((project) => {
          const image = project.cardImage ?? project.cover;
          return (
            <li key={project.slug} className="reveal">
              <Link href={`/work/${project.slug}`} className="group block rounded-md">
                <div className="overflow-hidden rounded-md">
                  <ContentImage
                    image={image}
                    sizes="(min-width: 1024px) 18vw, 30vw"
                    aspectClassName="aspect-[4/5]"
                    zoomOnHover
                    className="rounded-none"
                  />
                </div>
                <p className="mt-3 text-small font-medium">
                  <span className="link-draw">{project.title}</span>
                  <span className="sr-only"> — {service.title} case study</span>
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
