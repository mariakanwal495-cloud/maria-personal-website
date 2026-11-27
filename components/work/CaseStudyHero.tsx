import Link from "next/link";
import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { Heading } from "@/components/ui/Heading";
import { CATEGORY_LABELS, clientLabel, isTodo, type Project } from "@/lib/content";

const rise = (step: number): CSSProperties => ({ animationDelay: `${step * 80}ms` });

/**
 * Case-study opening (DESIGN.md §8.5 v2): an inset panel flooded with the project's key
 * colour — back link, disciplines, the name at display-xl, summary and verified facts —
 * with the cover image rising out of its lower edge. Expects `--brand` / `--brand-ink`
 * from a parent (see `brandStyle`).
 */
export function CaseStudyHero({ project }: { project: Project }) {
  const categories = project.categories.map((c) => CATEGORY_LABELS[c]).join(" · ");
  const facts = [
    { label: "Client", value: clientLabel(project) },
    { label: "Year", value: typeof project.year === "number" ? String(project.year) : undefined },
    { label: "Role", value: project.role && !isTodo(project.role) ? project.role : undefined },
    { label: "Discipline", value: categories || undefined },
    { label: "Services", value: project.services.join(", ") || undefined },
    { label: "Deliverables", value: project.deliverables.join(", ") || undefined },
  ].filter((fact): fact is { label: string; value: string } => !!fact.value);

  return (
    <section aria-labelledby="case-study-heading" className="px-(--hero-inset) pt-1 md:pt-2">
      <div className="rounded-lg bg-(--brand) pb-[clamp(6rem,18vw,16rem)] text-(--brand-ink) [--theme-focus:var(--brand-ink)]">
        <Container className="pt-(--stack-md) md:pt-(--stack-lg)">
          <div
            className="flex animate-rise-in items-center justify-between gap-4 text-label uppercase"
            style={rise(0)}
          >
            <Link href="/work" className="group inline-flex min-h-11 items-center gap-2 rounded-sm">
              <span
                aria-hidden="true"
                className="transition-transform duration-300 ease-out-quint group-hover:-translate-x-1"
              >
                ←
              </span>
              All work
            </Link>
            <span className="opacity-75">Case study</span>
          </div>

          <Heading
            id="case-study-heading"
            as="h1"
            size="display-xl"
            className="mt-(--stack-lg) animate-rise-in break-words"
            style={rise(1)}
          >
            {project.title}
          </Heading>

          {!isTodo(project.summary) && (
            <p className="mt-(--stack-md) max-w-[46ch] animate-rise-in text-lead" style={rise(2)}>
              {project.summary}
            </p>
          )}

          {facts.length > 0 && (
            <dl
              className="mt-(--stack-lg) grid animate-rise-in gap-x-(--gutter) gap-y-(--stack-sm) border-t border-current/25 pt-(--stack-sm) sm:grid-cols-2 lg:grid-cols-4"
              style={rise(3)}
            >
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-label uppercase opacity-75">{fact.label}</dt>
                  <dd className="mt-1 text-body">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Container>
      </div>

      <Container className="relative -mt-[clamp(4.5rem,15vw,13rem)]">
        <ContentImage
          image={project.cover}
          sizes="(min-width: 1280px) 1216px, 100vw"
          eager
          className="animate-rise-in shadow-hover"
          style={rise(4)}
        />
      </Container>
    </section>
  );
}
