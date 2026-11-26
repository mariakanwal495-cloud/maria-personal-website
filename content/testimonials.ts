import type { TestimonialInput } from "@/lib/content/schema";
import { todo } from "@/lib/content/todo";

/**
 * Testimonials — EXACT quotes only, never paraphrased (CLAUDE.md §3).
 * Set `permission: "confirmed"` only once the person has agreed to be quoted.
 * The placeholder below is a draft and never appears in production.
 */
export const testimonialsContent: TestimonialInput[] = [
  {
    id: "placeholder-testimonial-1",
    status: "draft",
    permission: "pending",
    quote: todo("exact testimonial quote"),
    name: todo("person's name"),
    role: todo("person's role"),
    company: todo("company"),
    order: 1,
  },
];
