import { splitAccent } from "@/lib/content/format";
import { isTodo } from "@/lib/content/todo";
import { Placeholder } from "./Placeholder";

/**
 * Renders a content headline, turning its single *accent* phrase into <em>
 * (DESIGN.md §1.4). Shows a placeholder in development if the headline is a TODO.
 */
export function AccentText({ text }: { text: string }) {
  if (isTodo(text)) return <Placeholder label={text} />;
  const { before, accent, after } = splitAccent(text);
  return (
    <>
      {before}
      {accent && <em>{accent}</em>}
      {after}
    </>
  );
}
