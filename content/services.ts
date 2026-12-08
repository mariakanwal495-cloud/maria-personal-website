import type { ServicesContentInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Services — VERBATIM from Maria's website copy
 * (source-material/copy of website/website_content_maria.pdf, "Services").
 * Do not edit the wording without Maria's approval.
 */
export const servicesContent = {
  intro: {
    /** Developer-written, approved by the project owner for the live site (2026-11-28). */
    headline: "Everything a brand needs to *look like itself*",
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
      /** Card image chosen by the owner (2026-12-08): Wrapster logo. */
      thumbnail: {
        src: "/images/projects/wrapster/wrapster-11-logo-on-orange.webp",
        alt: "Wrapster logo: chunky lettering with the line “Made for big mouths”, in white and dark brown on orange-red",
        width: 2800,
        height: 1575,
      },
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
      /** Card image chosen by the owner (2026-12-08): Moraé monogram. */
      thumbnail: {
        src: "/images/projects/brickory/brickory-06-business-cards.webp",
        alt: "Yellow, navy and white Brickory business cards laid out in a diagonal grid",
        width: 2800,
        height: 1867,
      },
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
      /** Card image chosen by the owner (2026-12-08): MugLife packaging. */
      thumbnail: {
        src: "/images/projects/muglife/muglife-04-coffee-bag-and-cup.webp",
        alt: "MugLife coffee bag and takeaway cup in blue and cream with mug characters",
        width: 2800,
        height: 1575,
      },
    },
  ],

  /** Maria's real working process. Not in the supplied material → section omitted. */
  process: [],

  /** Not covered in the supplied material. "unconfirmed" → nothing about pricing is shown. */
  pricing: { stance: "unconfirmed" },
} satisfies ServicesContentInput;
