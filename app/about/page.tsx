import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { DrawnTo } from "@/components/about/DrawnTo";
import { ExperienceTimeline } from "@/components/about/ExperienceTimeline";
import { Manifesto } from "@/components/about/Manifesto";
import { ServiceIndex } from "@/components/about/ServiceIndex";
import { WorkStrip } from "@/components/about/WorkStrip";
import { CtaBand } from "@/components/sections/CtaBand";
import { RevealWords } from "@/components/motion/RevealWords";
import {
  CATEGORY_LABELS,
  getExperience,
  getProjects,
  getServicesContent,
  getSite,
  getWorkImages,
  isDev,
  isTodo,
  sealText,
  stripAccent,
  verified,
  type Image,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: getSite().description,
};

/** Her portrait shows in production only as a real file with real alt text. */
const isShowable = (photo: Image) => isDev || (!isTodo(photo.src) && !isTodo(photo.alt));

/** Her first paragraph minus the sentence used as the h1 (verbatim, never rewritten). */
function introAfterHeadline(paragraph: string, headline: string): string {
  const sentence = stripAccent(headline);
  return !isTodo(headline) && paragraph.startsWith(sentence)
    ? paragraph.slice(sentence.length).trim()
    : paragraph;
}

/**
 * About page (DESIGN.md §11.1) — Maria's own words, set like a brand-guidelines document:
 * statement hero + photo stack → "On branding" (night) → "Drawn to" specimens → her work
 * drifting → experience timeline (night) → what I do → kind words → closing CTA.
 * Every section hides itself when its verified content is missing.
 */
export default function AboutPage() {
  const site = getSite();
  const { profile, about } = site;
  const [first = "", , third = ""] = profile.bio;
  const { services } = getServicesContent();
  const experience = getExperience();
  const hasWork = getProjects().length > 0;
  const ctaHeadline = site.cta.headline;

  return (
    <>
      <AboutHero
        name={site.name}
        headline={about.headline}
        intro={introAfterHeadline(first, about.headline)}
        portrait={isShowable(profile.portrait) ? profile.portrait : undefined}
        sealText={sealText(
          site.roles,
          services.map((s) => CATEGORY_LABELS[s.id]),
        )}
        primaryCta={site.primaryCta}
        secondaryCta={hasWork ? site.secondaryCta : undefined}
        cv={verified(profile.cv)}
      />

      <Manifesto statement={about.statement} />

      <DrawnTo paragraph={third} items={about.drawnTo} index="01" />

      <WorkStrip images={getWorkImages(10)} href={site.secondaryCta.href} />

      <ExperienceTimeline roles={experience.roles} tools={experience.tools} index="02" />

      <ServiceIndex services={services} href="/services" index="03" />

      {!isTodo(ctaHeadline) && (
        <CtaBand
          eyebrow={verified(site.cta.eyebrow)}
          heading={<RevealWords text={ctaHeadline} />}
        />
      )}
    </>
  );
}
