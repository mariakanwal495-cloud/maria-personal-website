"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import type { Category } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export type FilterableItem = {
  key: string;
  categories: Category[];
  /** Server-rendered card. */
  card: ReactNode;
};

type WorkFiltersProps = {
  /** Only categories that have projects (DESIGN.md §8.4). */
  filters: { id: Category; label: string }[];
  items: FilterableItem[];
};

const PARAM = "category";
/** Fired after we rewrite the URL ourselves (replaceState emits no event). */
const CHANGE = "work-filter-change";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

const readParam = () => new URLSearchParams(window.location.search).get(PARAM);

/**
 * Work index filters (DESIGN.md §8.4): pill chips that filter the server-rendered cards and
 * keep the choice in `?category=` so a filtered view can be shared. The grid renders in full
 * without JavaScript; the filter is read from the URL after hydration.
 */
export function WorkFilters({ filters, items }: WorkFiltersProps) {
  // The URL is the source of truth; the server snapshot (no filter) matches the static HTML.
  const fromUrl = useSyncExternalStore(subscribe, readParam, () => null);
  const active = filters.find((f) => f.id === fromUrl)?.id ?? null;

  function choose(next: Category | null) {
    const url = new URL(window.location.href);
    if (next) url.searchParams.set(PARAM, next);
    else url.searchParams.delete(PARAM);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(CHANGE));
  }

  const shown = active ? items.filter((item) => item.categories.includes(active)) : items;
  const chips: { id: Category | null; label: string }[] = [{ id: null, label: "All" }, ...filters];

  return (
    <>
      {filters.length > 1 && (
        <div
          role="group"
          aria-label="Filter work by service"
          className="mb-(--stack-lg) flex flex-wrap gap-2"
        >
          {chips.map((chip) => {
            const pressed = active === chip.id;
            return (
              <button
                key={chip.label}
                type="button"
                aria-pressed={pressed}
                onClick={() => choose(chip.id)}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-pill border-[1.5px] px-5 text-small font-medium transition-[background-color,color,border-color] duration-300 ease-out-quint",
                  pressed
                    ? "border-fg bg-fg text-canvas"
                    : "border-border-strong text-fg hover:border-fg",
                  "tabular",
                )}
              >
                {chip.label}
                <span className={cn("ml-2 text-label", pressed ? "opacity-70" : "text-fg-muted")}>
                  {chip.id
                    ? items.filter((item) => item.categories.includes(chip.id!)).length
                    : items.length}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </p>

      <ul className="grid gap-x-(--gutter) gap-y-(--stack-lg) md:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => (
          <li key={`${active ?? "all"}-${item.key}`} className="animate-fade-rise">
            {item.card}
          </li>
        ))}
      </ul>
    </>
  );
}
