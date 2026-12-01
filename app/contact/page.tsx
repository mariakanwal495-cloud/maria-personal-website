import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactPanel } from "@/components/contact/ContactPanel";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactFormFromQuery } from "@/components/forms/ContactFormFromQuery";
import { Container } from "@/components/ui/Container";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { getServicesContent, getSite, verified } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with ${getSite().name} — logo, brand identity and packaging design.`,
};

/**
 * Contact (DESIGN.md §12.3 v2): a night panel with the title and Maria's direct details on
 * the left, the enquiry form in a numbered card on the right (stacked on mobile). Every
 * detail shows only once verified.
 */
export default function ContactPage() {
  const site = getSite();
  const email = verified(site.contact.email);
  const phone = verified(site.contact.phone);
  const services = getServicesContent().services.map((s) => ({ id: s.id, title: s.title }));

  return (
    <Section
      spacing="none"
      aria-labelledby="contact-heading"
      className="pt-(--stack-md) pb-(--section-y-sm) md:pt-(--stack-lg)"
    >
      <Container className="grid gap-(--gutter) lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ContactPanel
            intro="Tell me a little about your brand and what you need — logo, identity or packaging."
            email={email}
            phone={phone}
            socials={site.socials}
          />
        </div>

        <div className="rounded-lg border border-border bg-surface p-6 md:p-10 lg:col-span-7">
          {email ? (
            <Suspense fallback={<ContactForm email={email} services={services} />}>
              <ContactFormFromQuery email={email} services={services} />
            </Suspense>
          ) : (
            <Placeholder label={site.contact.email} variant="block" className="min-h-96" />
          )}
        </div>
      </Container>
    </Section>
  );
}
