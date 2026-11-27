import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { CtaBand } from "@/components/sections/CtaBand";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { Services } from "@/components/sections/Services";
import { AccentText } from "@/components/ui/AccentText";
import {
  CATEGORY_LABELS,
  getActiveCategories,
  getClients,
  getExperience,
  getFeaturedProjects,
  getProjects,
  getServicesContent,
  getSite,
  getWorkImages,
  isTodo,
  sealText,
  verified,
  type Category,
  type Image,
  type Project,
} from "@/lib/content";

const isUsable = (image: Image | undefined): image is Image =>
  !!image && !isTodo(image.src) && !image.src.endsWith(".gif");

/** One hover thumbnail per service, each a different image from visible work in that category. */
function serviceThumbnails(projects: Project[], categories: Category[]) {
  const used = new Set<string>();
  const thumbnails: Partial<Record<Category, Image>> = {};
  for (const category of categories) {
    const candidates = projects
      .filter((p) => p.categories.includes(category))
      .flatMap((p) => [p.cardImage, ...p.showcase, p.cover])
      .filter(isUsable);
    const pick = candidates.find((img) => !used.has(img.src));
    if (pick) {
      used.add(pick.src);
      thumbnails[category] = pick;
    }
  }
  return thumbnails;
}

/**
 * Homepage — DESIGN.md §17 (six sections, changelog 2026-11-26). Every section renders
 * only visible content and hides itself when that content is missing. Temporary DRAFT
 * copy appears in the development preview only (CLAUDE.md §3.6).
 */
export default function HomePage() {
  const site = getSite();
  const projects = getProjects();
  const { intro, services } = getServicesContent();
  const clients = getClients();
  // Lead showcase + six cards (an even 2-column grid).
  const featured = getFeaturedProjects(7);
  const ctaHeadline = site.cta.headline;

  return (
    <>
      {/* 01 Hero (+ client logos directly beneath, once real logos exist) */}
      <Hero
        name={site.name}
        roles={site.roles}
        headline={site.hero.headline}
        subline={site.hero.subline}
        primaryCta={site.primaryCta}
        secondaryCta={projects.length > 0 ? site.secondaryCta : undefined}
        images={getWorkImages()}
      />
      {clients.length > 0 && <LogoMarquee clients={clients} />}

      {/* 02 Selected work */}
      <FeaturedWork
        projects={featured}
        headline={site.home.workHeadline}
        viewAllHref={site.secondaryCta.href}
      />

      {/* 03 Services */}
      {/* Night normally; paper when Selected work is hidden, so two dark blocks never touch. */}
      <Services
        theme={featured.length > 0 ? "night" : "paper"}
        headline={intro.headline}
        services={services}
        cta={site.primaryCta}
        activeCategories={getActiveCategories()}
        thumbnails={serviceThumbnails(
          projects,
          services.map((s) => s.id),
        )}
      />

      {/* 04 About + experience */}
      <AboutTeaser
        name={site.name}
        roles={site.roles}
        services={services.map((s) => s.title)}
        sealText={sealText(
          site.roles,
          services.map((s) => CATEGORY_LABELS[s.id]),
        )}
        drawnTo={site.profile.drawnTo}
        shortBio={site.profile.shortBio}
        portrait={site.profile.portrait}
        experience={getExperience().roles}
      />

      {/* Testimonials removed for now (owner, 2026-11-27) — re-add once real quotes exist. */}

      {/* 06 Closing CTA (continues into the night footer) — only with an approved headline */}
      {!isTodo(ctaHeadline) && (
        <CtaBand eyebrow={verified(site.cta.eyebrow)} heading={<AccentText text={ctaHeadline} />} />
      )}
    </>
  );
}
