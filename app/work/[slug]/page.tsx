import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CtaBand } from "@/components/sections/CtaBand";
import { RevealWords } from "@/components/motion/RevealWords";
import { brandStyle } from "@/components/work/brand";
import { CaseStudyHero } from "@/components/work/CaseStudyHero";
import { CaseStudyHighlights } from "@/components/work/CaseStudyHighlights";
import { CaseStudyStory } from "@/components/work/CaseStudyStory";
import { Gallery } from "@/components/work/Gallery";
import { NextProjects } from "@/components/work/NextProjects";
import {
  getNextProjects,
  getProject,
  getProjects,
  getProjectSlugs,
  getSite,
  isTodo,
  verified,
} from "@/lib/content";

/**
 * Prerender every visible project. With Cache Components the list may not be empty, so while
 * no project is published yet (production) one placeholder slug is listed — it renders the 404.
 */
export function generateStaticParams() {
  const slugs = getProjectSlugs();
  return (slugs.length > 0 ? slugs : ["no-published-work"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: isTodo(project.summary) ? undefined : project.summary,
  };
}

/**
 * Case study (DESIGN.md §8.5): hero + facts → story → gallery → next project → CTA.
 * Params are awaited inside <Suspense> (Partial Prefetching); listed slugs are fully
 * prerendered, so the empty fallback only ever shows for unlisted paths.
 */
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={null}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

async function CaseStudy({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const site = getSite();
  const next = getNextProjects(slug);
  const projects = getProjects();
  const number = projects.findIndex((p) => p.slug === slug) + 1;
  const ctaHeadline = site.cta.headline;

  return (
    <>
      {/* The project's key colour (--brand / --brand-ink) for everything above the next project */}
      <div style={brandStyle(project)}>
        <CaseStudyHero project={project} number={number} total={projects.length} />
        <CaseStudyHighlights images={project.heroImages} title={project.title} />
        <CaseStudyStory project={project} />
        <Gallery rows={project.gallery} title={project.title} />
      </div>
      <NextProjects items={next} />
      {!isTodo(ctaHeadline) && (
        <CtaBand
          eyebrow={verified(site.cta.eyebrow)}
          heading={<RevealWords text={ctaHeadline} />}
        />
      )}
    </>
  );
}
