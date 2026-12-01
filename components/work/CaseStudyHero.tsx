import Link from "next/link";
import type { CSSProperties } from "react";
import { RevealWords } from "@/components/motion/RevealWords";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { Heading } from "@/components/ui/Heading";
import { CATEGORY_LABELS, clientLabel, isTodo, type Project } from "@/lib/content";

type CaseStudyHeroProps = {
  project: Project;
  /** 1-based position in the work list, and the list length — for "No. 03 / 09". */
  number: number;
  total: number;
};

const rise = (step: number): CSSProperties => ({ animationDelay: `${step * 80}ms` });
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Case-study opening (DESIGN.md §8.5 v4): an inset panel in the project's key colour laid
 * out like a brand-book title page — name and summary with discipline tags on the left,
 * the project number and a hairline spec sheet (verified facts only) on the right — with
 * the cover rising out of its lower edge. Expects `--brand` / `--brand-ink` from a parent.
 */
export function CaseStudyHero({ project, number, total }: CaseStudyHeroProps) {
  const disciplines = project.categories.map((c) => CATEGORY_LABELS[c]);
  const facts = [
    { label: "Client", value: clientLabel(project) },
    { label: "Year", value: typeof project.year === "number" ? String(project.year) : undefined },
    { label: "Role", value: project.role && !isTodo(project.role) ? project.role : undefined },
    { label: "Services", value: project.services.join(", ") || undefined },
    { label: "Deliverables", value: project.deliverables.join(", ") || undefined },
  ].filter((fact): fact is { label: string; value: string } => !!fact.value);
  const summary = isTodo(project.summary) ? undefined : project.summary;

  return (
    <section aria-labelledby="case-study-heading" className="px-(--hero-inset) pt-1 md:pt-2">
      <div className="rounded-lg bg-(--brand) pb-[clamp(6rem,18vw,16rem)] text-(--brand-ink) [--theme-focus:var(--brand-ink)]">
        <Container className="pt-(--stack-md) md:pt-(--stack-lg)">
          <div
            className="flex animate-rise-in items-center justify-between gap-4 border-b border-current/25 pb-(--stack-sm) text-label uppercase"
            style={rise(0)}
          >
            <Link
              href="/work"
              className="group inline-flex min-h-11 items-center gap-2 rounded-sm whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-300 ease-out-quint group-hover:-translate-x-1"
              >
                ←
              </span>
              All work
            </Link>
            <span className="tabular whitespace-nowrap opacity-75">
              <span className="max-sm:sr-only">Case study</span>
              {number > 0 && (
                <>
                  <span className="max-sm:hidden"> · </span>No. {pad(number)} / {pad(total)}
                </>
              )}
            </span>
          </div>

          <div className="mt-(--stack-lg) grid gap-(--stack-lg) lg:grid-cols-12 lg:gap-(--gutter)">
            <div className="lg:col-span-8">
              <Heading id="case-study-heading" as="h1" size="display-xl" className="break-words">
                <RevealWords text={project.title} mode="enter" delay={80} />
              </Heading>

              {summary && (
                <p
                  className="mt-(--stack-md) max-w-[40ch] animate-rise-in text-h4 font-normal"
                  style={rise(3)}
                >
                  {summary}
                </p>
              )}

              {disciplines.length > 0 && (
                <ul
                  aria-label="Disciplines"
                  className="mt-(--stack-md) flex animate-rise-in flex-wrap gap-2"
                  style={rise(4)}
                >
                  {disciplines.map((d) => (
                    <li
                      key={d}
                      className="inline-flex h-9 items-center rounded-pill border border-current/40 px-4 text-small font-medium"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div
              className="flex animate-rise-in flex-col justify-end gap-(--stack-md) lg:col-span-4"
              style={rise(5)}
            >
              {number > 0 && (
                <p
                  aria-hidden="true"
                  className="tabular mb-auto hidden text-right text-display-xl opacity-25 lg:block"
                >
                  {pad(number)}
                </p>
              )}

              {facts.length > 0 && (
                <dl className="border-t border-current/25">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-[7rem_1fr] gap-4 border-b border-current/25 py-3"
                    >
                      <dt className="pt-0.5 text-label uppercase opacity-75">{fact.label}</dt>
                      <dd className="text-body">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </Container>
      </div>

      <Container className="relative -mt-[clamp(4.5rem,15vw,13rem)]">
        <ContentImage
          image={project.cover}
          sizes="(min-width: 1280px) 1216px, 100vw"
          eager
          className="animate-rise-in shadow-hover"
          style={rise(6)}
        />
      </Container>
    </section>
  );
}
