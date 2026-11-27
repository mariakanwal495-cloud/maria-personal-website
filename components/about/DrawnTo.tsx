import type { CSSProperties, ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { isTodo } from "@/lib/content/todo";
import { SPECIMENS } from "./Specimens";

type DrawnToProps = {
  /** Her paragraph about what she's drawn to, verbatim. */
  paragraph: string;
  /** Exact phrases from that paragraph — underlined in it and given a specimen card each. */
  items: string[];
  index?: string;
};

/** Wraps each phrase where it appears in the paragraph, staggering when its underline draws. */
export function underlinePhrases(paragraph: string, phrases: string[]): ReactNode[] {
  const nodes: ReactNode[] = [];
  let rest = paragraph;
  phrases.forEach((phrase, i) => {
    const at = rest.indexOf(phrase);
    if (at === -1) return;
    nodes.push(rest.slice(0, at));
    const style = {
      "--underline-from": `${18 + i * 8}%`,
      "--underline-to": `${30 + i * 8}%`,
    } as CSSProperties;
    nodes.push(
      <span key={i} className="underline-scroll text-fg" style={style}>
        {phrase}
      </span>,
    );
    rest = rest.slice(at + phrase.length);
  });
  nodes.push(rest);
  return nodes;
}

/**
 * "Drawn to" (DESIGN.md §11.1): her paragraph at reading-statement size with the three
 * things she names underlined as it scrolls in, then one specimen card for each —
 * typography, colour, detail — drawn in the site's own type and palette.
 */
export function DrawnTo({ paragraph, items, index }: DrawnToProps) {
  if (isTodo(paragraph)) return null;
  const phrases = items.filter((item) => !isTodo(item));

  return (
    <Section aria-labelledby="drawn-to-heading">
      <Container>
        <Eyebrow
          as="h2"
          id="drawn-to-heading"
          index={index}
          className="reveal border-b border-border-strong pb-(--stack-sm)"
        >
          Drawn to
        </Eyebrow>

        <p className="mt-(--stack-lg) max-w-[48ch] text-h4 font-normal text-fg-soft underline-scroll-root lg:text-h3 lg:font-normal">
          {underlinePhrases(paragraph, phrases)}
        </p>

        {phrases.length > 0 && (
          <ul className="mt-(--stack-lg) grid gap-4 md:grid-cols-3 md:gap-(--gutter)">
            {phrases.map((phrase, i) => {
              const Specimen = SPECIMENS[i];
              return (
                <li
                  key={phrase}
                  className="group flex reveal flex-col rounded-lg border border-border bg-surface p-2"
                >
                  <div
                    aria-hidden="true"
                    className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-canvas"
                  >
                    {Specimen && <Specimen />}
                  </div>
                  <div className="flex items-baseline gap-3 px-2 pt-4 pb-3">
                    <span className="tabular text-label text-fg-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-h4 first-letter:uppercase">{phrase}</h3>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Container>
    </Section>
  );
}
