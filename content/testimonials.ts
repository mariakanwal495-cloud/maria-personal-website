import type { TestimonialInput } from "@/lib/content/schema";
import { draft, todo } from "@/lib/content/todo";

/**
 * Testimonials — EXACT quotes only, never paraphrased (CLAUDE.md §3).
 * Set `permission: "confirmed"` only once the person has agreed to be quoted.
 * A `rating` must be copied from a real review platform and needs `ratingSource`.
 *
 * The four entries below are DEVELOPMENT PLACEHOLDERS (status "draft"): they let the
 * testimonial slider be reviewed and never appear in production. They are NOT
 * testimonials — their text is labelled draft("…") copy and their rating/source are
 * placeholders. Replace them with Maria's real testimonials, then delete the rest.
 */
function placeholder(n: number, quote: string): TestimonialInput {
  return {
    id: `placeholder-testimonial-${n}`,
    status: "draft",
    permission: "pending",
    quote: draft(quote),
    name: draft(`Client name ${n}`),
    role: draft("Role"),
    company: draft("Company"),
    rating: 5,
    // Placeholder rating: replace with the real platform rating, or remove both fields.
    ratingSource: todo("rating source"),
    order: n,
  };
}

export const testimonialsContent: TestimonialInput[] = [
  placeholder(
    1,
    "Placeholder quote. A client's exact words about working with Maria go here, copied word for word once they agree to be quoted.",
  ),
  placeholder(2, "Placeholder quote. One short, genuine line from a client."),
  placeholder(
    3,
    "Placeholder quote. A longer testimonial sits here to test how two or three lines of real feedback wrap at this size.",
  ),
  placeholder(4, "Placeholder quote. Real client feedback, unedited."),
];
