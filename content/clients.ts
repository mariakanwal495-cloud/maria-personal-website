import type { ClientInput } from "@/lib/content/schema";

/**
 * Client logos for the marquee (DESIGN.md §11).
 * Real clients only, with permission to show their logo. SVG files go in
 * /public/images/clients/. While this list has no published entries, the
 * logo section is omitted.
 *
 * Example:
 * { id: "client-name", status: "published", permission: "confirmed",
 *   name: "Client Name", logo: { src: "/images/clients/client-name.svg",
 *   alt: "Client Name", width: 160, height: 40 } }
 */
export const clientsContent: ClientInput[] = [];
