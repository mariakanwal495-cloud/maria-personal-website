import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { isTodo, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Brief / Approach / Outcome (DESIGN.md §8.5 v2): label left with a dot in the project's
 * colour, text right. The brief is set at statement size (h4 → h3) so the project's own
 * words carry the page; the other blocks read at `lead`. Only verified paragraphs show.
 */
export function CaseStudyStory({ project }: { project: Project }) {
  const blocks = [
    { label: "The brief", paragraphs: project.brief, statement: true },
    { label: "Approach", paragraphs: project.approach, statement: false },
    { label: "Outcome", paragraphs: project.outcome, statement: false },
  ]
    .map((block) => ({ ...block, paragraphs: block.paragraphs.filter((p) => !isTodo(p)) }))
    .filter((block) => block.paragraphs.length > 0);

  if (blocks.length === 0) return null;

  return (
    <Section aria-label="About the project" spacing="compact">
      <Container className="flex flex-col gap-(--section-y-sm)">
        {blocks.map((block) => (
          <div
            key={block.label}
            className="grid reveal gap-(--stack-md) lg:grid-cols-12 lg:gap-(--gutter)"
          >
            <h2 className="flex items-center gap-3 self-start text-label text-fg-muted uppercase lg:col-span-3">
              <span aria-hidden="true" className="size-2.5 rounded-pill bg-(--brand)" />
              {block.label}
            </h2>
            <div
              className={cn(
                "flex flex-col gap-(--stack-sm) lg:col-span-9",
                block.statement
                  ? "max-w-[40ch] text-h4 font-normal text-fg md:text-h3 md:font-normal"
                  : "max-w-[62ch] text-lead text-fg-soft",
              )}
            >
              {block.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </Container>
    </Section>
  );
}
