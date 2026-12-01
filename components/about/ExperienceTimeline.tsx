import { RevealWords } from "@/components/motion/RevealWords";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { formatDateRange, type ExperienceEntry } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";

type ExperienceTimelineProps = {
  /** Verified roles, most recent first. */
  roles: ExperienceEntry[];
  tools: string[];
  index?: string;
};

const ARRANGEMENT: Record<NonNullable<ExperienceEntry["arrangement"]>, string> = {
  remote: "Remote",
  onsite: "Onsite",
  hybrid: "Hybrid",
};

/** "2019 – Present": the span of the listed roles (derived from verified dates only). */
function careerSpan(roles: ExperienceEntry[]): string | undefined {
  const starts = roles
    .map((r) => r.start)
    .filter((d) => !isTodo(d))
    .sort();
  const ends = roles.map((r) => r.end).filter((d) => !isTodo(d));
  if (starts.length === 0 || ends.length === 0) return undefined;
  const end = ends.includes("present") ? "present" : ends.sort().at(-1)!;
  return formatDateRange(starts[0], end);
}

/**
 * Experience (DESIGN.md §11.1): night section, sticky title + tools on the left, a vertical
 * timeline of every role on the right. Its line fills with the accent as the list passes
 * the middle of the screen (CSS scroll-driven; a plain hairline otherwise). Verbatim copy.
 */
export function ExperienceTimeline({ roles, tools, index }: ExperienceTimelineProps) {
  if (roles.length === 0) return null;
  const span = careerSpan(roles);

  return (
    <Section theme="night" aria-labelledby="experience-heading">
      <Container className="grid gap-(--stack-lg) lg:grid-cols-12 lg:gap-(--gutter)">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+var(--stack-md))]">
            <Eyebrow index={index}>{span ?? "Career"}</Eyebrow>
            <Heading as="h2" id="experience-heading" size="h1" className="mt-(--stack-md)">
              <RevealWords text="Experience" />
            </Heading>

            {tools.length > 0 && (
              <div className="mt-(--stack-lg)">
                <h3 className="text-label text-fg-muted uppercase">Tools</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {tools.map((tool, i) => (
                    <li
                      key={i}
                      className="rounded-pill border border-border px-3 py-1.5 text-small text-fg-soft"
                    >
                      {isTodo(tool) ? <Placeholder label={tool} /> : tool}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <ol className="relative pl-8 md:pl-12 lg:col-span-8">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-px bg-border" />
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-px progress-fill-y bg-accent-text"
          />
          {roles.map((entry) => (
            <TimelineItem key={entry.id} entry={entry} />
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function TimelineItem({ entry }: { entry: ExperienceEntry }) {
  const dates = formatDateRange(entry.start, entry.end);
  const current = entry.end === "present";
  const meta = [
    entry.location && !isTodo(entry.location) ? entry.location : undefined,
    entry.arrangement ? ARRANGEMENT[entry.arrangement] : undefined,
  ].filter(Boolean);

  return (
    <li className="relative reveal pb-(--stack-lg) last:pb-0">
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1 -left-8 size-2.5 -translate-x-1/2 rounded-pill border md:-left-12",
          current ? "border-accent-text bg-accent-text" : "border-fg-muted bg-canvas",
        )}
      />
      <p className="flex flex-wrap items-center gap-3 text-label text-fg-muted uppercase">
        {dates && <span className="tabular">{dates}</span>}
        {current && <span className="rounded-pill bg-accent px-2 py-0.5 text-paper">Now</span>}
      </p>
      <h3 className="mt-3 text-h3">{entry.company}</h3>
      <p className="mt-2 text-body text-fg-soft">
        {entry.role}
        {meta.length > 0 && <span className="text-fg-muted"> · {meta.join(" · ")}</span>}
      </p>
      {entry.description && !isTodo(entry.description) && (
        <p className="mt-4 max-w-[58ch] text-body text-fg-muted">{entry.description}</p>
      )}
    </li>
  );
}
