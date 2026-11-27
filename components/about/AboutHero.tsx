import type { CSSProperties } from "react";
import { AccentText } from "@/components/ui/AccentText";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { Image as ImageContent, NavItem } from "@/lib/content/schema";
import { isTodo } from "@/lib/content/todo";
import { PhotoStack } from "./PhotoStack";

type AboutHeroProps = {
  name: string;
  /** Exact sentence of her bio with one *accent* phrase (TODO → her name is the h1). */
  headline: string;
  /** The rest of her first paragraph, verbatim. */
  intro?: string;
  /** Photos to show (already filtered for production). */
  photos: ImageContent[];
  sealText: string;
  primaryCta: NavItem;
  /** Only when there is visible work. */
  secondaryCta?: NavItem;
  cv?: string;
};

/** Entrance stagger (DESIGN.md §14.2 #1): 80ms between blocks. */
const rise = (step: number): CSSProperties => ({ animationDelay: `${step * 80}ms` });

/**
 * About page hero (DESIGN.md §11.1): her own first sentence as a statement h1, the rest
 * of her intro and the primary action — beside a fanned stack of
 * her photos with the seal. Text-only (wider) when no photos exist.
 */
export function AboutHero({
  name,
  headline,
  intro,
  photos,
  sealText,
  primaryCta,
  secondaryCta,
  cv,
}: AboutHeroProps) {
  const hasPhotos = photos.length > 0;

  return (
    <Section
      spacing="none"
      aria-labelledby="about-heading"
      className="overflow-x-clip pt-(--stack-lg) pb-(--section-y) md:pt-(--section-y)"
    >
      <Container className="grid items-start gap-(--section-y) lg:grid-cols-12 lg:gap-(--gutter)">
        <div className={hasPhotos ? "lg:col-span-7" : "lg:col-span-10"}>
          <Eyebrow className="animate-rise-in" style={rise(0)}>
            About
          </Eyebrow>
          <Heading
            id="about-heading"
            as="h1"
            size="h1"
            accentEm
            className="mt-(--stack-md) max-w-[20ch] animate-rise-in"
            style={rise(1)}
          >
            {isTodo(headline) ? name : <AccentText text={headline} />}
          </Heading>

          {intro && !isTodo(intro) && (
            <Text
              variant="lead"
              tone="soft"
              className="mt-(--stack-md) max-w-[46ch] animate-rise-in"
              style={rise(2)}
            >
              {intro}
            </Text>
          )}

          <div
            className="mt-(--stack-lg) flex animate-rise-in flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            style={rise(3)}
          >
            <ButtonLink href={primaryCta.href} size="lg" icon>
              {primaryCta.label}
            </ButtonLink>
            {secondaryCta && (
              <ButtonLink href={secondaryCta.href} size="lg" variant="secondary">
                {secondaryCta.label}
              </ButtonLink>
            )}
            {cv && !isTodo(cv) && (
              <ArrowLink href={cv} newTab className="sm:ml-2">
                Download CV
              </ArrowLink>
            )}
          </div>
        </div>

        {hasPhotos && (
          <div className="pr-4 pb-8 sm:px-6 lg:col-span-5 lg:pt-(--stack-md) lg:pr-0 lg:pl-4">
            {/* Top-aligned with the headline: centring on the whole column (which
                includes the spec sheet) pushed the photos low. */}
            <PhotoStack photos={photos} sealText={sealText} initial={name.charAt(0)} />
          </div>
        )}
      </Container>
    </Section>
  );
}
