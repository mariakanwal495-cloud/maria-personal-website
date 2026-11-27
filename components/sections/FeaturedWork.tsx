import Link from "next/link";
import { ViewCursor } from "@/components/motion/ViewCursor";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/work/ProjectCard";
import { CATEGORY_LABELS, clientLabel, type Image, type Project } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";
import { SectionHeader } from "./SectionHeader";

type FeaturedWorkProps = {
  projects: Project[];
  headline?: string;
  viewAllHref: string;
};

/** The cover plus two supporting images; falls back to the card image and gallery. */
function showcaseImages(project: Project): [Image, Image | undefined, Image | undefined] {
  const pool = [
    ...project.showcase,
    project.cardImage,
    ...project.gallery.flatMap((row) => row.items.filter((m) => m.type === "image")),
  ].filter((img): img is Image => !!img && !isTodo(img.src) && img.src !== project.cover.src);
  const unique = pool.filter((img, i) => pool.findIndex((o) => o.src === img.src) === i);
  return [project.cover, unique[0], unique[1]];
}

/**
 * Homepage "Selected work" (DESIGN.md §8.1, changelog 2026-11-26): the lead project as a
 * large showcase (cover + two details), further featured projects as cards below.
 * Works from one project upwards, so the homepage never waits for a full portfolio.
 */
export function FeaturedWork({ projects, headline, viewAllHref }: FeaturedWorkProps) {
  const [lead, ...rest] = projects;
  if (!lead) return null;

  return (
    <Section id="work" aria-labelledby="work-heading">
      <Container>
        <SectionHeader
          id="work-heading"
          label="Selected work"
          headline={headline}
          action={
            <ButtonLink href={viewAllHref} variant="secondary">
              View all work
            </ButtonLink>
          }
        />
        <LeadShowcase project={lead} />

        {rest.length > 0 && (
          <div className="mt-(--stack-lg) grid gap-x-(--gutter) gap-y-(--stack-lg) md:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                aspectClassName="aspect-[4/3]"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="reveal"
              />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}

function LeadShowcase({ project }: { project: Project }) {
  const [cover, first, second] = showcaseImages(project);
  const href = `/work/${project.slug}`;
  const client = clientLabel(project);
  const meta = [client, ...project.categories.map((c) => CATEGORY_LABELS[c])].filter(Boolean);
  const detail = "aspect-[4/3] lg:aspect-auto lg:h-full";

  return (
    <ViewCursor label="View">
      {/* One link (the title) stretched over the whole showcase — no nested interactive elements. */}
      <article className="group relative">
        <div className="grid reveal gap-3 md:gap-4 lg:grid-cols-12">
          <ContentImage
            image={cover}
            sizes="(min-width: 1024px) 66vw, 100vw"
            aspectClassName="aspect-[16/10]"
            zoomOnHover
            className="lg:col-span-8"
          />
          {first && (
            <div className="grid grid-cols-2 gap-3 md:gap-4 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-2">
              <ContentImage
                image={first}
                sizes="(min-width: 1024px) 33vw, 50vw"
                aspectClassName={detail}
                zoomOnHover
              />
              {second && (
                <ContentImage
                  image={second}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  aspectClassName={detail}
                  zoomOnHover
                />
              )}
            </div>
          )}
        </div>

        <div className="mt-(--stack-md) flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="text-h2">
              <Link
                href={href}
                className="rounded-sm link-draw after:absolute after:inset-0 after:content-['']"
              >
                {project.title}
              </Link>
            </h3>
            {meta.length > 0 && <p className="mt-2 text-small text-fg-muted">{meta.join(" · ")}</p>}
          </div>
          <p aria-hidden="true" className="text-small font-medium text-fg">
            View case study →
          </p>
        </div>
      </article>
    </ViewCursor>
  );
}
