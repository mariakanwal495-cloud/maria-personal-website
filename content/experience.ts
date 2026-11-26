import type { ExperienceContentInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Professional experience for the About page — verified details only.
 * Dates: "YYYY" or "YYYY-MM"; use end: "present" for a current role.
 * Drafts never appear in production.
 */
export const experienceContent = {
  roles: [
    {
      id: "placeholder-role-1",
      status: "draft",
      role: todo("job title"),
      company: todo("company"),
      location: todo("location — optional"),
      start: todo("start date (YYYY or YYYY-MM)"),
      end: todo("end date (YYYY, YYYY-MM or present)"),
      description: todo("one-line description — optional"),
      highlights: [],
    },
  ],
  education: [],
  /** Awards, press, features, certifications — only real ones. */
  recognition: [],
  tools: [todo("software & tools Maria uses")],
} satisfies ExperienceContentInput;
