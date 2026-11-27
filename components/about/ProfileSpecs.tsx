import { cn } from "@/lib/utils";

export type ProfileSpecsProps = {
  /** Verified role titles, e.g. ["Brand Identity Designer"]. */
  roles: string[];
  /** Service titles, verbatim. */
  services: string[];
  /** Optional wide tile — "Drawn to" (exact bio excerpt) or "Based in". */
  extra?: { label: string; value: string };
  className?: string;
};

/**
 * Profile spec card (DESIGN.md §11): a small bento of three tiles instead of a flat
 * three-column list — a black "Discipline" tile, an indexed "Services" list and a wide
 * tile for "Drawn to" (with a decorative type + colour specimen) or "Based in".
 * Still one <dl>, so the label/value pairs read correctly in assistive tech.
 */
export function ProfileSpecs({ roles, services, extra, className }: ProfileSpecsProps) {
  const isDrawnTo = extra?.label.toLowerCase() === "drawn to";

  return (
    <dl className={cn("grid gap-3 sm:grid-cols-2", className)}>
      {/* Discipline — the one dark tile, so the role is what the eye lands on first. */}
      <div
        data-theme="night"
        className="group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-lg p-5 md:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <dt className="text-label text-fg-muted uppercase">Discipline</dt>
          <span
            aria-hidden="true"
            className="inline-flex size-9 items-center justify-center rounded-pill border border-border font-serif text-lg text-fg italic transition-transform duration-500 ease-out-quint [@media(hover:hover)]:group-hover:rotate-90"
          >
            ✦
          </span>
        </div>
        <dd className="mt-8 flex flex-col text-h4 text-fg">
          {roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </dd>
        {/* Faint construction ring in the corner — decorative. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-10 size-36 rounded-pill border border-border"
        />
      </div>

      {/* Services — an index, numbered like the Services section. */}
      <div className="flex flex-col rounded-lg border border-border bg-surface p-5 md:p-6">
        <dt className="flex items-baseline justify-between text-label text-fg-muted uppercase">
          <span>Services</span>
          <span className="tabular">{String(services.length).padStart(2, "0")}</span>
        </dt>
        <dd className="mt-4 flex-1">
          <ul className="flex flex-col">
            {services.map((service, i) => (
              <li
                key={service}
                className="group flex items-center justify-between gap-4 border-b border-border py-2.5 text-small text-fg last:border-b-0 last:pb-0"
              >
                <span className="transition-transform duration-300 ease-out-quint [@media(hover:hover)]:group-hover:translate-x-1">
                  {service}
                </span>
                <span
                  aria-hidden="true"
                  className="tabular text-label text-fg-muted transition-colors duration-300 group-hover:text-accent-text"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </dd>
      </div>

      {extra && (
        <div className="group flex flex-col gap-5 rounded-lg bg-paper-200 p-5 sm:col-span-2 sm:flex-row sm:items-center sm:gap-6 md:p-6">
          {isDrawnTo && <Specimen />}
          <div>
            <dt className="text-label text-fg-muted uppercase">{extra.label}</dt>
            <dd className="mt-2 max-w-[46ch] text-body text-fg">{extra.value}</dd>
          </div>
        </div>
      )}
    </dl>
  );
}

const SWATCHES = ["bg-ink", "bg-accent", "border border-line bg-paper-50"];

/** "Aa" + three overlapping swatches that fan apart on hover — decorative. */
function Specimen() {
  return (
    <div aria-hidden="true" className="flex shrink-0 items-center gap-4">
      <span className="inline-flex size-16 items-center justify-center rounded-md bg-paper-50 text-[2rem] leading-none font-medium tracking-[-0.04em] text-fg">
        A<span className="font-serif font-normal text-accent-text italic">a</span>
      </span>
      <span className="flex">
        {SWATCHES.map((swatch, i) => (
          <span
            key={swatch}
            className={cn(
              "size-10 rounded-pill ring-2 ring-paper-200 transition-transform duration-500 ease-out-quint not-first:-ml-3",
              i === 1 && "[@media(hover:hover)]:group-hover:translate-x-1.5",
              i === 2 && "[@media(hover:hover)]:group-hover:translate-x-3",
              swatch,
            )}
          />
        ))}
      </span>
    </div>
  );
}
