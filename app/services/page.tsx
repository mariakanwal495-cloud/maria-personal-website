import type { Metadata } from "next";
import { RevealWords } from "@/components/motion/RevealWords";
import { CtaBand } from "@/components/sections/CtaBand";
import { PackagingSpotlight } from "@/components/sections/PackagingSpotlight";
import { Process } from "@/components/sections/Process";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { ServicesHero } from "@/components/services/ServicesHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  getProjects,
  getServiceImages,
  getServicesContent,
  getSite,
  getSpotlightProject,
  isTodo,
  verified,
} from "@/lib/content";

const { services } = getServicesContent();

export const metadata: Metadata = {
  title: "Services",
  description: `${services.map((s) => s.title).join(", ")} by ${getSite().name}.`,
};

/**
 * Services (DESIGN.md §9.3): title + service index → one section per service (Maria's
 * copy verbatim, what's included, related work), alternating paper / night → process and
 * packaging spotlight (each hidden until real content exists) → closing CTA.
 */
export default function ServicesPage() {
  const site = getSite();
  const { intro, process } = getServicesContent();
  const images = getServiceImages(services.map((s) => s.id));
  const count = String(services.length).padStart(2, "0");
  const ctaHeadline = site.cta.headline;

  return (
    <>
      <Section
        spacing="none"
        aria-labelledby="services-heading"
        className="pt-(--stack-lg) pb-(--section-y-sm) md:pt-(--section-y-sm)"
      >
        <Container>
          <ServicesHero
            headline={intro.headline}
            description={intro.description}
            services={services}
          />
        </Container>
      </Section>

      {services.map((service, i) => (
        <ServiceDetail
          key={service.id}
          service={service}
          position={`${String(i + 1).padStart(2, "0")} / ${count}`}
          image={images[service.id]}
          projects={getProjects({ category: service.id })}
          cta={site.primaryCta}
          theme={i % 2 === 1 ? "night" : "paper"}
        />
      ))}

      <PackagingSpotlight project={getSpotlightProject()} />
      <Process steps={process} />

      {!isTodo(ctaHeadline) && (
        <CtaBand
          eyebrow={verified(site.cta.eyebrow)}
          heading={<RevealWords text={ctaHeadline} />}
        />
      )}
    </>
  );
}
