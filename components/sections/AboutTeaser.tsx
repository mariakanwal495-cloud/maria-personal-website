import { ProfileSpecs } from "@/components/about/ProfileSpecs";
import { Container } from "@/components/ui/Container";
import { ContentImage } from "@/components/ui/ContentImage";
import { SealBadge } from "@/components/ui/SealBadge";
import { Section } from "@/components/ui/Section";
import { TempVisual } from "@/components/ui/TempVisual";
import { formatDateRange, splitFirstSentence, type ExperienceEntry } from "@/lib/content";
import type { Image as ImageContent } from "@/lib/content/schema";
import { isDev, isTodo } from "@/lib/content/todo";
import { cn } from "@/lib/utils";

type AboutTeaserProps = {
  name: string;
  roles: string[];
  /** Service titles, verbatim. */
  services: string[];
  /** Short verified words for the seal ring, e.g. "Brand Identity Designer ✦ Logo ✦ Packaging ✦". */
  sealText: string;
  /** Maria's own words (verbatim). */
  shortBio: string;
  /** Exact excerpt of her bio for the "Drawn to" cell (optional). */
  drawnTo?: string;
  portrait: ImageContent;
  /** Verified roles, most recent first. */
  experience: ExperienceEntry[];
};

/**
 * About (DESIGN.md §11): presented like a page from a brand-guidelines document —
 * portrait with a rotating seal, Maria's intro at statement scale, a bento profile card
 * (discipline · services · drawn to) and an index-style experience list.
 */
export function AboutTeaser({
  name,
  roles,
  services,
  sealText,
  shortBio,
  drawnTo,
  portrait,
  experience,
}: AboutTeaserProps) {
  if (isTodo(shortBio)) return null;
  const hasPortrait = !isTodo(portrait.src);
  const showPortraitColumn = hasPortrait || isDev;
  const [lead, rest] = splitFirstSentence(shortBio);

  return (
    <Section aria-labelledby="about-heading" spacing="compact">
      <Container>
        {/* No visible label: the section is named for assistive tech only. */}
        <h2 id="about-heading" className="sr-only">
          About me
        </h2>

        <div className="grid gap-(--stack-lg) md:grid-cols-12 md:gap-(--gutter)">
          {showPortraitColumn && (
            <div className="relative mb-6 reveal self-start md:col-span-5 md:mb-0">
              {hasPortrait ? (
                <ContentImage
                  image={portrait}
                  sizes="(min-width: 768px) 40vw, 100vw"
                  aspectClassName="aspect-[4/5]"
                  objectPosition="50% 15%"
                />
              ) : (
                <TempVisual
                  label="Maria's portrait (4:5) goes here"
                  glyph={name.charAt(0)}
                  className="aspect-[4/5]"
                />
              )}
              <SealBadge
                text={sealText}
                glyph="✦"
                className="absolute right-3 -bottom-8 md:-right-8"
              />
            </div>
          )}

          <div
            className={cn(
              "flex flex-col",
              showPortraitColumn ? "md:col-span-7 lg:col-span-6 lg:col-start-7" : "md:col-span-10",
            )}
          >
            <p className="reveal text-h2 text-fg">{lead}</p>
            {rest && (
              <p className="mt-(--stack-md) max-w-[46ch] reveal text-lead text-fg-soft">{rest}</p>
            )}

            <ProfileSpecs
              roles={roles}
              services={services}
              extra={
                drawnTo && !isTodo(drawnTo) ? { label: "Drawn to", value: drawnTo } : undefined
              }
              className="mt-(--stack-lg) reveal"
            />
          </div>
        </div>

        {experience.length > 0 && (
          <div className="mt-(--section-y-sm) reveal">
            <h3 className="flex items-baseline justify-between text-label text-fg-muted uppercase">
              <span>Experience</span>
              <span className="tabular">{String(experience.length).padStart(2, "0")}</span>
            </h3>
            <ExperienceTimeline entries={experience} />
          </div>
        )}
      </Container>
    </Section>
  );
}

/**
 * Compact horizontal timeline (DESIGN.md §11), oldest → newest, evenly spaced (not to
 * scale). A hairline with a dot per role; the current role's dot is accent.
 * Desktop: one row of five; below lg: a swipeable row with snap.
 */
function ExperienceTimeline({ entries }: { entries: ExperienceEntry[] }) {
  const chronological = [...entries].reverse();
  return (
    <ol className="-mx-(--page-margin) mt-6 flex snap-x snap-mandatory scroll-px-(--page-margin) [scrollbar-width:none] gap-6 overflow-x-auto px-(--page-margin) pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-(--gutter) lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
      {chronological.map((entry) => {
        const dates = formatDateRange(entry.start, entry.end);
        const current = entry.end === "present";
        return (
          <li key={entry.id} className="w-56 shrink-0 snap-start lg:w-auto">
            <div className="relative h-4" aria-hidden="true">
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border-strong" />
              <span
                className={cn(
                  "absolute top-1/2 left-0 size-3 -translate-y-1/2 rounded-pill",
                  current ? "bg-accent ring-4 ring-accent/20" : "bg-fg",
                )}
              />
            </div>
            <p className="tabular mt-4 flex items-center gap-2 text-small text-fg-muted">
              {dates}
              {current && (
                <span className="rounded-pill bg-accent px-2 py-0.5 text-label text-paper uppercase">
                  Now
                </span>
              )}
            </p>
            <p className="mt-2 text-body font-medium text-fg">{entry.company}</p>
            <p className="mt-0.5 text-small text-fg-muted">{entry.role}</p>
          </li>
        );
      })}
    </ol>
  );
}
