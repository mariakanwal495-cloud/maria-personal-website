"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm, type ServiceOption } from "./ContactForm";

/**
 * Reads `?service=<id>` (links from the services cards and CTA pills) and pre-ticks it.
 * Kept as a small leaf so the page itself stays static; render inside <Suspense>.
 */
export function ContactFormFromQuery(props: { email: string; services: ServiceOption[] }) {
  const service = useSearchParams().get("service") ?? undefined;
  return <ContactForm {...props} initialService={service} />;
}
