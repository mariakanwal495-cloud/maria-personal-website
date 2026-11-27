import Link from "next/link";
import { ContentImage } from "@/components/ui/ContentImage";
import { Placeholder } from "@/components/ui/Placeholder";
import { CATEGORY_LABELS, clientLabel, type Project } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  /** Frame ratio class (DESIGN.md §8.1): wide 16:10 or narrow 4:5. */
  aspectClassName: string;
  sizes: string;
  headingLevel?: "h2" | "h3" | "h4";
  /** Above-the-fold cards only (first 1–2). */
  eager?: boolean;
  className?: string;
};

/**
 * Project card (DESIGN.md §8.2): clean image, then title / year / client · categories.
 * The whole card is one link; metadata fields are omitted when not verified.
 */
export function ProjectCard({
  project,
  aspectClassName,
  sizes,
  headingLevel: Title = "h3",
  eager = false,
  className,
}: ProjectCardProps) {
  const client = clientLabel(project);
  const categories = project.categories.map((c) => CATEGORY_LABELS[c]).join(", ");
  const meta = [client, categories].filter(Boolean).join(" · ");
  const image = project.cardImage ?? project.cover;

  return (
    <article className={cn("min-w-0", className)}>
      <Link href={`/work/${project.slug}`} className="group block rounded-md">
        <ContentImage
          image={image}
          sizes={sizes}
          aspectClassName={aspectClassName}
          zoomOnHover
          eager={eager}
        />

        <div className="mt-(--stack-sm) flex items-baseline justify-between gap-4">
          <Title className="text-h4">
            {isTodo(project.title) ? (
              <Placeholder label={project.title} />
            ) : (
              <span className="link-draw">{project.title}</span>
            )}
          </Title>
          {typeof project.year === "number" && (
            <span className="tabular shrink-0 text-small text-fg-muted">{project.year}</span>
          )}
        </div>
        {meta && <p className="mt-1 text-small text-fg-muted">{meta}</p>}
      </Link>
    </article>
  );
}
