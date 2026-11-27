import { InkInWords, toInkWords } from "@/components/motion/InkInWords";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { splitFirstSentence } from "@/lib/content/format";
import { isTodo } from "@/lib/content/todo";

type ManifestoProps = {
  /** Exact paragraph of her bio with one *accent* phrase. */
  statement: string;
  index?: string;
  /** Night on /about; paper on the homepage, where it follows the night hero. */
  theme?: "night" | "paper";
};

/**
 * "On branding" (DESIGN.md §11.1): a night section that sets her point of view at statement
 * scale — the first sentence at display size, the rest offset beneath. Words ink in as the
 * statement scrolls into view (CSS only). Her words, unchanged.
 */
export function Manifesto({ statement, index, theme = "night" }: ManifestoProps) {
  if (isTodo(statement)) return null;
  const [lead, rest] = splitFirstSentence(statement);
  const leadWords = toInkWords(lead);
  const restWords = toInkWords(rest);
  const total = leadWords.length + restWords.length;

  return (
    <Section theme={theme} aria-labelledby="branding-heading" className="overflow-hidden">
      <Container>
        <Eyebrow
          as="h2"
          id="branding-heading"
          index={index}
          className="border-b border-border pb-(--stack-sm)"
        >
          On branding
        </Eyebrow>

        <div className="mt-(--stack-lg) grid gap-(--stack-lg) ink-in-root lg:grid-cols-12 lg:gap-(--gutter)">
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
