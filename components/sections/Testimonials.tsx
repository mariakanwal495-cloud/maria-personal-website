import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import type { Testimonial } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";
import { Avatar, TestimonialQuote, testimonialByline } from "./TestimonialQuote";
import { TestimonialSlider } from "./TestimonialSlider";

/**
 * Testimonials (DESIGN.md §10, v3): heading + a list of the people quoted (desktop tabs)
 * beside a black quote card — oversized quote mark, progress segments, the exact quote,
 * the person and (only when sourced) their rating. Exact quotes with permission only;
 * hidden when none.
 */
export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;
  const count = String(testimonials.length).padStart(2, "0");

  return (
    <Section aria-labelledby="testimonials-heading" spacing="compact">
      <Container className="reveal">
        <TestimonialSlider
          heading={
            <div className="border-t border-border-strong pt-(--stack-sm)">
              <Eyebrow as="h2" id="testimonials-heading">
                In clients’ words <span className="tabular">({count})</span>
              </Eyebrow>
            </div>
          }
          people={testimonials.map((t) => ({
            id: t.id,
            name: isTodo(t.name) ? "Client" : t.name,
            label: <PersonLabel testimonial={t} />,
          }))}
          slides={testimonials.map((t) => (
            <TestimonialQuote key={t.id} testimonial={t} />
          ))}
        />
      </Container>
    </Section>
  );
}

function PersonLabel({ testimonial: t }: { testimonial: Testimonial }) {
  const byline = testimonialByline(t);
  return (
    <span className="flex min-w-0 items-center gap-3">
      <Avatar testimonial={t} size="sm" />
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-semibold">
          {isTodo(t.name) ? <Placeholder label={t.name} /> : t.name}
        </span>
        {byline && (
          <span className="truncate text-small text-fg-muted group-aria-selected:text-canvas group-aria-selected:opacity-70">
            {byline}
          </span>
        )}
      </span>
    </span>
  );
}
