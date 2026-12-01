import { Fragment, type CSSProperties } from "react";
import { Placeholder } from "@/components/ui/Placeholder";
import { isTodo } from "@/lib/content/todo";
import { toInkWords } from "./InkInWords";

type RevealWordsProps = {
  /** Heading text with an optional single *accent* phrase (rendered as <em>). */
  text: string;
  /**
   * scroll — words rise as the heading scrolls into view (section headings).
   * enter — words rise once on load, staggered (page titles above the fold).
   */
  mode?: "scroll" | "enter";
  /** enter mode: delay before the first word (ms), to sit inside a staggered entrance. */
  delay?: number;
};

/** Scroll mode: where in the heading's cover range the words rise (DESIGN.md §14.2 #11). */
const FROM = 4;
const STEP = 3;
const WINDOW = 18;
/** Enter mode: per-word stagger (DESIGN.md §14.1 `stagger`). */
const STAGGER = 50;

/**
 * Heading text whose words rise out of their own masks (DESIGN.md §14.2 #11). Pure CSS:
 * the words are complete, readable text without support, without JS and with reduced motion.
 * Place it inside a Heading; the root span carries the scroll timeline.
 */
export function RevealWords({ text, mode = "scroll", delay = 0 }: RevealWordsProps) {
  if (isTodo(text)) return <Placeholder label={text} />;
  const words = toInkWords(text);

  return (
    <span className={mode === "scroll" ? "block words-root" : "block"}>
      {words.map((segments, i) => {
        const style = (mode === "scroll"
          ? { "--w-from": `${FROM + i * STEP}%`, "--w-to": `${FROM + i * STEP + WINDOW}%` }
          : { "--w-delay": `${delay + i * STAGGER}ms` }) as unknown as CSSProperties;
        return (
          <Fragment key={i}>
            <span className="word-mask">
              <span className={mode === "scroll" ? "word-rise" : "word-enter"} style={style}>
                {segments.map((s, j) => (s.accent ? <em key={j}>{s.text}</em> : s.text))}
              </span>
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        );
      })}
    </span>
  );
}
