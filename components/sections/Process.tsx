import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { ProcessStep } from "@/lib/content";
import { isTodo } from "@/lib/content/todo";
import { SectionHeader } from "./SectionHeader";

/** Process (DESIGN.md §9.2): Maria's real steps only. Hidden when none are supplied. */
export function Process({ steps }: { steps: ProcessStep[] }) {
  if (steps.length === 0) return null;

  return (
    <Section aria-labelledby="process-heading">
      <Container>
        <SectionHeader id="process-heading" label="Process" />
        <ol className="grid gap-(--gutter) md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={i} className="border-t border-border pt-6">
              <p className="tabular text-label text-fg-muted">{String(i + 1).padStart(2, "0")}</p>
              <Heading as="h3" size="h4" className="mt-(--stack-sm)">
                {isTodo(step.title) ? <Placeholder label={step.title} /> : step.title}
              </Heading>
              {isTodo(step.description) ? (
                <Placeholder label={step.description} className="mt-2" />
              ) : (
                <Text tone="soft" className="mt-2">
                  {step.description}
                </Text>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
