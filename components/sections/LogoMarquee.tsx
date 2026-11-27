import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Client } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";

/**
 * Client logos (DESIGN.md §11) — real clients with permission only; hidden when none.
 * Phase 3 renders a static wrapped row (the reduced-motion layout);
 * the looping marquee is added in the Phase 6 motion pass.
 */
export function LogoMarquee({ clients }: { clients: Client[] }) {
  const real = clients.filter((c) => !isTodo(c.logo.src) && c.logo.width && c.logo.height);
  if (real.length === 0) return null;

  return (
    <Section spacing="none" aria-labelledby="clients-heading" className="py-12">
      <Container>
        <h2 id="clients-heading" className="text-label text-fg-muted uppercase">
          Selected clients
        </h2>
        <ul className="mt-6 flex flex-wrap items-center gap-x-16 gap-y-8">
          {real.map((client) => (
            <li key={client.id}>
              <Image
                src={client.logo.src}
                alt={client.name}
                width={client.logo.width}
                height={client.logo.height}
                className="h-7 w-auto opacity-60 grayscale transition-opacity duration-300 hover:opacity-100 md:h-9"
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
