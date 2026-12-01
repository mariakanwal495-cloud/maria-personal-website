import { InkInWords, toInkWords } from "@/components/motion/InkInWords";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { splitFirstSentence } from "@/lib/content/format";
import { isTodo } from "@/lib/content/todo";

type ManifestoProps = {
  /** Exact paragraph of her bio with one *accent* phrase. */
  statement: string;
  /** Night on /about; paper on the homepage, where it follows the night hero. */
  theme?: "night" | "paper";
};

/**
 * "On branding" (DESIGN.md §11.1): a night section that sets her point of view at statement
 * scale — the first sentence at display size, the rest offset beneath. Words ink in as the
 * statement scrolls into view (CSS only). Her words, unchanged.
 */
export function Manifesto({ statement, theme = "night" }: ManifestoProps) {
  if (isTodo(statement)) return null;
  const [lead, rest] = splitFirstSentence(statement);
  const leadWords = toInkWords(lead);
  const restWords = toInkWords(rest);
  const total = leadWords.length + restWords.length;

  return (
    <Section
      theme={theme}
      spacing="none"
      aria-labelledby="branding-heading"
      className="overflow-hidden pt-(--section-y-sm) pb-(--section-y)"
    >
      <Container>
        {/* No visible label — the statement speaks for itself; the heading stays for screen readers. */}
        <h2 id="branding-heading" className="sr-only">
          On branding
        </h2>

        <div className="grid gap-(--stack-lg) ink-in-root lg:grid-cols-12 lg:gap-(--gutter)">
          <p className="max-w-[18ch] text-display text-fg lg:col-span-11 [&_em]:text-accent-text">
            <InkInWords words={leadWords} total={total} />
          </p>
          {restWords.length > 0 && (
            <p className="max-w-[34ch] text-h3 font-normal text-fg-soft lg:col-span-7 lg:col-start-6">
              <InkInWords words={restWords} start={leadWords.length} total={total} />
            </p>
          )}
        </div>
      </Container>
    </Section>
  );
}
