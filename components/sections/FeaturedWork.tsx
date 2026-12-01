import Link from "next/link";
import { ViewCursor } from "@/components/motion/ViewCursor";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { Section } from "@/components/ui/Section";
import { brandStyle } from "@/components/work/brand";
import { CATEGORY_LABELS, clientLabel, type Image, type Project } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

type FeaturedWorkProps = {
  projects: Project[];
  headline?: string;
  viewAllHref: string;
};

/** Two supporting images for the spread: showcase first, then card image and gallery. */
function detailImages(project: Project): Image[] {
  const pool = [
    ...project.showcase,
    project.cardImage,
    ...project.gallery.flatMap((row) => row.items.filter((m) => m.type === "image")),
  ].filter((img): img is Image => !!img && !isTodo(img.src) && img.src !== project.cover.src);
  return pool.filter((img, i) => pool.findIndex((o) => o.src === img.src) === i).slice(0, 2);
}

/**
 * Homepage "Selected work" (DESIGN.md §8.1 v3): the three standout projects as large
 * alternating spreads — cover on one side, number, name, summary, disciplines and two
 * details on the other. Each spread carries its project's key colour (§8.6).
 */
export function FeaturedWork({ projects, headline, viewAllHref }: FeaturedWorkProps) {
  if (projects.length === 0) return null;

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
        <ol className="flex flex-col gap-(--stack-lg) md:gap-[calc(var(--stack-lg)*2)]">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <WorkSpread project={project} index={i} total={projects.length} />
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

type WorkSpreadProps = { project: Project; index: number; total: number };

function WorkSpread({ project, index, total }: WorkSpreadProps) {
  const details = detailImages(project);
  const client = clientLabel(project);
  const reversed = index % 2 === 1;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <article style={brandStyle(project)} className="group relative reveal">
      <div className="grid items-center gap-(--stack-md) lg:grid-cols-12 lg:gap-(--gutter)">
        {/* Cover: the frame floods with the key colour on hover while the work steps back */}
        <ViewCursor label="View" className={cn("lg:col-span-7", reversed && "lg:order-2")}>
          <div
            className={cn(
              "relative overflow-hidden rounded-lg bg-paper-200 transition-colors duration-500 ease-out-quint",
              "[@media(hover:hover)]:group-hover:bg-(--brand)",
            )}
          >
            <ContentImage
              image={project.cover}
              sizes="(min-width: 1024px) 58vw, 100vw"
              aspectClassName="aspect-[3/2]"
              className={cn(
                "transition-transform duration-700 ease-out-quint",
                "[@media(hover:hover)]:group-hover:scale-[0.92]",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "absolute right-4 bottom-4 flex size-14 translate-y-3 items-center justify-center rounded-pill bg-(--brand) text-h4 text-(--brand-ink) opacity-0 md:right-6 md:bottom-6 md:size-16",
                "transition-[opacity,transform] duration-500 ease-out-quint",
                "[@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100",
              )}
            >
              ↗
            </span>
          </div>
        </ViewCursor>

        <div className={cn("flex flex-col lg:col-span-5", reversed && "lg:order-1")}>
          <p className="flex items-center gap-3 text-label text-fg-muted uppercase">
            <span aria-hidden="true" className="size-2.5 rounded-pill bg-(--brand)" />
            <span className="tabular">
              {pad(index + 1)} / {pad(total)}
            </span>
            {client && <span>· {client}</span>}
          </p>

          <h3 className="mt-(--stack-sm) text-h1">
            {/* One link stretched over the whole spread — no nested interactive elements. */}
            <Link
              href={`/work/${project.slug}`}
              className="rounded-sm link-draw after:absolute after:inset-0 after:content-['']"
            >
              {project.title}
            </Link>
          </h3>

          {!isTodo(project.summary) && (
            <p className="mt-4 max-w-[46ch] text-lead text-fg-muted">{project.summary}</p>
          )}

          {project.categories.length > 0 && (
            <ul className="mt-(--stack-sm) flex flex-wrap gap-2" aria-label="Disciplines">
              {project.categories.map((c) => (
                <li
                  key={c}
                  className="rounded-pill border border-border-strong px-3.5 py-1.5 text-small"
                >
                  {CATEGORY_LABELS[c]}
                </li>
              ))}
            </ul>
          )}

          {details.length > 0 && (
            <div className="mt-(--stack-md) hidden grid-cols-2 gap-3 md:grid">
              {details.map((img) => (
                <ContentImage
                  key={img.src}
                  image={img}
                  sizes="(min-width: 1024px) 20vw, 45vw"
                  aspectClassName="aspect-[4/3]"
                  zoomOnHover
                />
              ))}
            </div>
          )}

          <p
            aria-hidden="true"
            className="mt-(--stack-sm) inline-flex items-center gap-2 text-small font-medium"
          >
            View case study
            <span
              className={cn(
                "transition-transform duration-300",
                "[@media(hover:hover)]:group-hover:translate-x-1",
              )}
            >
              →
            </span>
          </p>
        </div>
      </div>
    </article>
  );
}
