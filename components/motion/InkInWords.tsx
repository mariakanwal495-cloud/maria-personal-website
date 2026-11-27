import { Fragment, type CSSProperties } from "react";

type Segment = { text: string; accent: boolean };
/** One word, possibly part-accented (e.g. `logo*.` → "logo" accent + "." roman). */
export type InkWord = Segment[];

/** Splits text with one optional *accent* phrase into words, keeping the accent per segment. */
export function toInkWords(text: string): InkWord[] {
  let accent = false;
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => {
      const segments: Segment[] = [];
      for (const part of token.split(/(\*)/)) {
        if (part === "*") accent = !accent;
        else if (part) segments.push({ text: part, accent });
      }
      return segments;
    });
}

type InkInWordsProps = {
  words: InkWord[];
  /** Index of the first word within the whole timeline (when one statement spans several blocks). */
  start?: number;
  /** Total words sharing the timeline. */
  total?: number;
  /** Where in the `ink-in-root` cover range the first word starts / the spread of all words (%). */
  from?: number;
  spread?: number;
};

/** Defaults: where in the `ink-in-root` view timeline the words ink in (DESIGN.md §14.2). */
const FROM = 12;
const SPREAD = 38;
const WINDOW = 8;

/**
 * Words that go from faint to full as the statement scrolls into view (DESIGN.md §11.1).
 * Pure CSS (`ink-in` utility, opacity only) — must sit inside an `ink-in-root` element.
 * Text is complete and readable without support, without JS and with reduced motion.
 */
export function InkInWords({
  words,
  start = 0,
  total = words.length,
  from: rangeFrom = FROM,
  spread = SPREAD,
}: InkInWordsProps) {
  return words.map((segments, i) => {
    const from = rangeFrom + (spread * (start + i)) / Math.max(total, 1);
    const style = {
      "--ink-from": `${from.toFixed(2)}%`,
      "--ink-to": `${(from + WINDOW).toFixed(2)}%`,
    } as CSSProperties;
    return (
      <Fragment key={i}>
        <span className="ink-in" style={style}>
          {segments.map((s, j) => (s.accent ? <em key={j}>{s.text}</em> : s.text))}
        </span>
        {i < words.length - 1 && " "}
      </Fragment>
    );
  });
}
