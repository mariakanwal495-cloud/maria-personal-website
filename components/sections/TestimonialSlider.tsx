"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export type TestimonialPerson = {
  id: string;
  /** Accessible tab name (the person's name). */
  name: string;
  /** Server-rendered avatar + name + byline for the people list. */
  label: ReactNode;
};

type TestimonialSliderProps = {
  people: TestimonialPerson[];
  /** Server-rendered quote slides, same order as `people`. */
  slides: ReactNode[];
  /** Section heading block, rendered above the people list. */
  heading: ReactNode;
};

const pad = (n: number) => String(n).padStart(2, "0");

const control =
  "inline-flex size-11 items-center justify-center rounded-pill border border-border text-fg transition-colors duration-300 ease-out-quint hover:border-fg hover:bg-fg hover:text-canvas";

/**
 * Testimonials stage (DESIGN.md §10). Desktop: a people list (WAI-ARIA tabs — arrows,
 * Home/End) beside a black quote card. Mobile: the card alone with prev/next.
 * Slides share one grid cell (height = longest quote, no layout shift); inactive ones are
 * visibility-hidden and cross-fade. Without JS the first quote shows.
 */
export function TestimonialSlider({ people, slides, heading }: TestimonialSliderProps) {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const count = slides.length;
  const multiple = count > 1;

  const go = (next: number, focus = false) => {
    const i = (next + count) % count;
    setIndex(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onTabKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: count - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      go(keys[e.key]!, true);
    }
  };

  return (
    <div className="grid gap-(--stack-lg) lg:grid-cols-12 lg:gap-(--gutter)">
      <div className="flex flex-col gap-(--stack-lg) lg:col-span-4">
        {heading}
        {multiple && (
          <div
            role="tablist"
            aria-label="Testimonials"
            aria-orientation="vertical"
            onKeyDown={onTabKeyDown}
            className="hidden flex-col gap-2 lg:flex"
          >
            {people.map((person, i) => {
              const selected = i === index;
              return (
                <button
                  key={person.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  aria-label={person.name}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => go(i)}
                  className={cn(
                    "group relative flex items-center gap-4 overflow-hidden rounded-lg border p-3 pr-5 text-left transition-[background-color,border-color,color] duration-300 ease-out-quint",
                    selected
                      ? "border-fg bg-fg text-canvas"
                      : "border-border text-fg hover:border-fg-muted",
                  )}
                >
                  {person.label}
                  <ArrowRightIcon
                    size={18}
                    className={cn(
                      "ml-auto shrink-0 transition-[translate,opacity] duration-300 ease-out-quint",
                      selected
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60",
                    )}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div
        id={`${baseId}-panel`}
        role={multiple ? "tabpanel" : undefined}
        aria-labelledby={multiple ? `${baseId}-tab-${index}` : undefined}
        data-theme="night"
        className="overflow-hidden rounded-lg p-6 md:p-10 lg:col-span-8 xl:p-12"
      >
        <div className="flex items-start justify-between gap-4">
          {/* Oversized decorative opening mark (serif glyph, decorative — §1.1). */}
          <span
            aria-hidden="true"
            className="-mb-6 -ml-1 h-16 font-serif text-[7rem] leading-[0.85] text-fg-muted italic select-none md:h-20 md:text-[9rem]"
          >
            “
          </span>
          <div className="flex items-center gap-4">
            <p className="tabular text-label text-fg-muted uppercase" aria-live="polite">
              <span className="text-fg">{pad(index + 1)}</span> / {pad(count)}
            </p>
            {multiple && (
              <div className="flex gap-2">
                <button type="button" onClick={() => go(index - 1)} className={control}>
                  <ArrowRightIcon size={18} className="rotate-180" />
                  <span className="sr-only">Previous testimonial</span>
                </button>
                <button type="button" onClick={() => go(index + 1)} className={control}>
                  <ArrowRightIcon size={18} />
                  <span className="sr-only">Next testimonial</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Progress segments — one per quote; the current one is filled. */}
        {multiple && (
          <div aria-hidden="true" className="mt-5 flex gap-1.5">
            {slides.map((_, i) => (
              <span key={i} className="h-0.5 flex-1 overflow-hidden rounded-pill bg-night-line">
                <span
                  className={cn(
                    "block h-full origin-left bg-fg transition-transform duration-500 ease-out-quint",
                    i <= index ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </span>
            ))}
          </div>
        )}

        <div className="mt-(--stack-lg) grid">
          {slides.map((slide, i) => (
            <div
              key={people[i]?.id ?? i}
              className={cn(
                "transition-[opacity,translate,visibility] duration-500 ease-out-quint [grid-area:1/1]",
                i === index
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-3 opacity-0",
              )}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
