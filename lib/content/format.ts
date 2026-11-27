/**
 * Pure helpers that turn validated content into display values.
 * They never fill gaps with made-up text — missing values come back as undefined.
 */
import type { Project } from "./schema";
import { isTodo } from "./todo";

/**
 * Splits a headline with one *accent* phrase into parts (DESIGN.md §1.4).
 * "Packaging that *earns* its place" → { before: "Packaging that ", accent: "earns", after: " its place" }
 */
export function splitAccent(headline: string): { before: string; accent?: string; after: string } {
  const match = /^([\s\S]*?)\*([\s\S]+?)\*([\s\S]*)$/.exec(headline);
  if (!match) return { before: headline, after: "" };
  return { before: match[1], accent: match[2], after: match[3] };
}

/** Plain-text version of a headline (for <title>, alt text, aria-labels). */
export function stripAccent(headline: string): string {
  return headline.replace(/\*/g, "");
}

/**
 * "First sentence." + "the rest" — the words unchanged, only split for typographic scale.
 * Asterisk accents are kept on whichever side they fall.
 */
export function splitFirstSentence(text: string): [string, string] {
  const match = /^(.+?[.!?])\s+([\s\S]+)$/.exec(text);
  return match ? [match[1], match[2]] : [text, ""];
}

/**
 * Seal ring text (DESIGN.md §11): Maria's role(s) + the service labels not already
 * contained in them — verified words only, e.g. "Brand Identity Designer ✦ Logo ✦ …".
 */
export function sealText(roles: string[], serviceLabels: string[]): string {
  const labels = serviceLabels.filter((label) => !roles.some((role) => role.includes(label)));
  return [...roles, ...labels].map((word) => `${word} ✦ `).join("");
}

/** The client label a project may show publicly, respecting permissions. */
export function clientLabel(project: Project): string | undefined {
  const { client } = project;
  if (client.display === "name" && !isTodo(client.name)) return client.name;
  if (client.display === "anonymise" && !isTodo(client.alias)) return client.alias;
  return undefined;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2021" → "2021", "2021-03" → "Mar 2021", "present" → "Present". */
export function formatPartialDate(value: string): string | undefined {
  if (value === "present") return "Present";
  if (isTodo(value)) return undefined;
  const [year, month] = value.split("-");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

/** "Mar 2021 – Present". Undefined if either end is unknown. */
export function formatDateRange(start: string, end: string): string | undefined {
  const from = formatPartialDate(start);
  const to = formatPartialDate(end);
  if (!from || !to) return undefined;
  return from === to ? from : `${from} – ${to}`;
}
