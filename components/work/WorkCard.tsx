import Link from "next/link";
import { ContentImage } from "@/components/ui/ContentImage";
import { CATEGORY_LABELS, clientLabel, type Project } from "@/lib/content";
import { brandStyle } from "./brand";

type WorkCardProps = {
  project: Project;
  /** Position in the full list, shown as "01". */
  index: number;
  eager?: boolean;
  /** h2 on the work index; h3 where the cards sit under a section heading. */
  titleAs?: "h2" | "h3";
};

/**
 * Work-index card (DESIGN.md §8.4 v2): a large 4:5 image in a frame that floods with the
 * project's key colour on hover while the image steps back (scale 0.92) — then number,
 * title and disciplines. One link; the colour shift is decoration, never the only cue.
 */
export function WorkCard({ project, index, eager = false, titleAs: Title = "h2" }: WorkCardProps) {
  const image = project.cardImage ?? project.cover;
  const meta = [clientLabel(project), ...project.categories.map((c) => CATEGORY_LABELS[c])]
    .filter(Boolean)
    .join(" · ");

  return (
    <article style={brandStyle(project)}>
      <Link href={`/work/${project.slug}`} className="group block rounded-lg">
        <div className="relative overflow-hidden rounded-lg bg-paper-200 transition-colors duration-500 ease-out-quint [@media(hover:hover)]:group-hover:bg-(--brand)">
          <ContentImage
            image={image}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            aspectClassName="aspect-[4/5]"
            eager={eager}
            className="transition-transform duration-700 ease-out-quint [@media(hover:hover)]:group-hover:scale-[0.92]"
          />
          {/* Arrow disc: rises in on hover (decorative) */}
          <span
            aria-hidden="true"
            className="absolute right-4 bottom-4 flex size-14 translate-y-3 items-center justify-center rounded-pill bg-(--brand) text-h4 text-(--brand-ink) opacity-0 transition-[opacity,transform] duration-500 ease-out-quint [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
          >
            ↗
          </span>
        </div>

        <div className="mt-(--stack-sm) flex items-baseline gap-4">
          <span className="tabular text-label text-fg-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          <Title className="text-h4 font-normal">
            <span className="link-draw">{project.title}</span>
          </Title>
          {typeof project.year === "number" && (
            <span className="tabular ml-auto text-small text-fg-muted">{project.year}</span>
          )}
        </div>
        {meta && <p className="mt-1 pl-10 text-small text-fg-muted">{meta}</p>}
      </Link>
    </article>
  );
}
