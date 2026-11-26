import type { ExperienceContentInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Work experience — VERBATIM from Maria's website copy
 * (source-material/copy of website/website_content_maria.pdf, "Work Experience").
 * Job titles had the working arrangement in brackets, e.g. "Brand Designer (Remote)";
 * it is stored in `arrangement`.
 *
 * ⚠ To confirm with Maria:
 * - SOCH start date is written as "October 2026" (kept exactly as supplied).
 * - Generationz (Jun 2024 – Feb 2025) and Authornate (Nov 2024 – May 2025) overlap —
 *   kept as supplied.
 */
export const experienceContent = {
  roles: [
    {
      id: "soch",
      status: "published",
      role: "Visual Communication Designer",
      company: "SOCH",
      start: "2026-10",
      end: "present",
      description:
        "Worked on visual communication and creative projects, including digital designs, brand-related content and motion-based creatives. Also explored AI-assisted design tools and workflows, sharing knowledge with colleagues and helping them understand and apply these tools in their creative work.",
      highlights: [],
    },
    {
      id: "generationz",
      status: "published",
      role: "Brand Designer",
      company: "Generationz",
      arrangement: "remote",
      start: "2024-06",
      end: "2025-02",
      description:
        "Worked on brand identities across digital platforms, including logo design, visual systems, marketing creatives and social media assets. Focused on maintaining visual consistency and creating designs that reflected each brand's direction.",
      highlights: [],
    },
    {
      id: "authornate",
      status: "published",
      role: "Graphics Designer",
      company: "Authornate",
      location: "Islamabad",
      arrangement: "onsite",
      start: "2024-11",
      end: "2025-05",
      description:
        "Worked on logo design, brand identity systems, social media content and packaging for different clients. Developed visual concepts and design materials based on each project's requirements.",
      highlights: [],
    },
    {
      id: "coderoids",
      status: "published",
      role: "UI Designer",
      company: "Coderoids",
      location: "Rawalpindi",
      arrangement: "hybrid",
      start: "2021",
      end: "2022",
      description:
        "Designed interfaces for web and mobile applications, focusing on usability and visual presentation. Collaborated with developers and clients to create designs that met project requirements.",
      highlights: [],
    },
    {
      id: "freelancer",
      status: "published",
      role: "Freelance Graphics Designer",
      company: "Freelancer.com",
      start: "2019",
      end: "2021",
      description:
        "Worked with different clients on branding, marketing materials and digital content. Managed multiple projects and developed designs according to individual client requirements.",
      highlights: [],
    },
  ],
  /** Not in the supplied material. */
  education: [],
  /** Awards, press, features, certifications — not in the supplied material. */
  recognition: [],
  tools: [todo("software & tools Maria uses")],
} satisfies ExperienceContentInput;
