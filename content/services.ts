import type { ServicesContentInput } from "@/lib/content/schema";
import { draft, todo } from "@/lib/content/todo";

/**
 * Services — VERBATIM from Maria's website copy
 * (source-material/copy of website/website_content_maria.pdf, "Services").
 * Do not edit the wording without Maria's approval.
 */
export const servicesContent = {
  intro: {
    /** TEMPORARY draft (2026-11-26) — not Maria's wording; hidden in production. */
    headline: draft("Everything a brand needs to *look like itself*"),
    description: todo("services intro sentence — optional"),
  },

  services: [
    {
      id: "logo",
      status: "published",
      number: "01",
      title: "Logo Design",
      description: [
        "I design logos that give a brand a distinct visual mark. From exploring initial concepts to refining the final design, I focus on creating something memorable, considered and suited to the brand.",
        "This can include logo concepts, primary and secondary logos, logo variations and supporting symbols.",
      ],
      subServices: [
        // Items split out of Maria's sentence above ("This can include …") — her words, listed.
        "Logo concepts",
        "Primary and secondary logos",
        "Logo variations",
        "Supporting symbols",
      ],
      deliverables: [],
    },
    {
      id: "brand-identity",
      status: "published",
      number: "02",
      title: "Brand Identity Design",
      description: [
        "A brand identity is everything that makes a brand visually recognisable, not just its logo. I bring together the different elements to create a consistent look and feel.",
      ],
      subServices: [
        "Visual direction and creative exploration",
        "Logo systems and variations",
        "Typography and font selection",
        "Colour palettes",
        "Graphic elements and brand patterns",
        "Brand guidelines",
        "Stationery and digital applications",
      ],
      deliverables: [],
    },
    {
      id: "packaging",
      status: "published",
      number: "03",
      title: "Packaging Design",
      description: [
        "I enjoy the challenge of taking a brand's visual identity beyond the screen and bringing it into the physical world. Packaging should look good, feel connected to the brand and make sense for the product.",
        "This includes packaging concepts, layout design, typography, colour application and packaging variations.",
      ],
      subServices: [
        // Items split out of Maria's sentence above ("This includes …") — her words, listed.
        "Packaging concepts",
        "Layout design",
        "Typography",
        "Colour application",
        "Packaging variations",
      ],
      deliverables: [],
    },
  ],

  /** Maria's real working process. Not in the supplied material → section omitted. */
  process: [],

  /** Not covered in the supplied material. "unconfirmed" → nothing about pricing is shown. */
  pricing: { stance: "unconfirmed" },
} satisfies ServicesContentInput;
