import type { ServicesContentInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Services — the three pillars come from Maria's verified positioning.
 * Descriptions and sub-services must come from Maria (CLAUDE.md §3).
 */
export const servicesContent = {
  intro: {
    headline: todo("services section headline (one *accent* word allowed)"),
    description: todo("services intro sentence — optional"),
  },

  services: [
    {
      id: "creative",
      status: "draft",
      number: "01",
      title: "Creative Design",
      description: todo("Creative Design description"),
      subServices: [todo("Creative Design sub-services")],
      deliverables: [],
    },
    {
      id: "graphic",
      status: "draft",
      number: "02",
      title: "Graphic Design",
      description: todo("Graphic Design description"),
      subServices: [todo("Graphic Design sub-services")],
      deliverables: [],
    },
    {
      id: "packaging",
      status: "draft",
      number: "03",
      title: "Packaging Design",
      description: todo("Packaging Design description"),
      subServices: [todo("Packaging Design sub-services")],
      deliverables: [],
    },
  ],

  /** Maria's real working process. Leave empty until confirmed → section omitted. */
  process: [],

  /** "unconfirmed" until Maria decides: hidden | on-request | from. */
  pricing: { stance: "unconfirmed" },
} satisfies ServicesContentInput;
