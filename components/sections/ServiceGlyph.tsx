import type { Category } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Decorative line illustration per service (DESIGN.md §9) — a designer's working view
 * (construction grid, specimen + swatches, die-line box). Abstract by design: it never
 * imitates client work or a logo. Theme-aware via semantic tokens; aria-hidden.
 */
export function ServiceGlyph({ id, className }: { id: Category; className?: string }) {
  const Glyph = glyphs[id];
  if (!Glyph) return null;
  return (
    <svg
      viewBox="0 0 320 160"
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeWidth={1.25}
      className={cn("h-full w-full stroke-fg-muted", className)}
    >
      <Grid id={`service-grid-${id}`} />
      <Glyph />
    </svg>
  );
}

/** Faint 16px dot grid — the artboard. */
function Grid({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.75" className="fill-border stroke-none" />
        </pattern>
      </defs>
      <rect width="320" height="160" fill={`url(#${id})`} stroke="none" />
    </>
  );
}

/** Construction circles, guides and anchor handles around one accent form. */
function LogoGlyph() {
  return (
    <>
      <path d="M40 80h240M160 16v128" strokeDasharray="3 5" />
      <rect x="108" y="28" width="104" height="104" strokeDasharray="3 5" />
      <circle cx="140" cy="80" r="52" />
      <circle cx="180" cy="80" r="52" />
      <path d="M160 37a52 52 0 0 1 0 86a52 52 0 0 1 0-86Z" className="fill-accent stroke-none" />
      {[
        [160, 37],
        [160, 123],
        [88, 80],
        [232, 80],
      ].map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x - 3.5}
          y={y - 3.5}
          width="7"
          height="7"
          className="fill-canvas stroke-fg"
        />
      ))}
    </>
  );
}

/** Type specimen, palette swatches and text bars — the parts of an identity system. */
function IdentityGlyph() {
  return (
    <>
      <text
        x="44"
        y="112"
        className="fill-fg stroke-none font-serif italic"
        style={{ fontSize: 88 }}
      >
        Aa
      </text>
      <path d="M44 124h108" strokeDasharray="3 5" />
      <circle cx="196" cy="56" r="17" className="fill-accent stroke-none" />
      <circle cx="236" cy="56" r="17" className="fill-fg stroke-none" />
      <circle cx="276" cy="56" r="17" className="fill-accent-text stroke-none" />
      <circle cx="196" cy="56" r="24" strokeDasharray="2 4" />
      <rect x="180" y="96" width="112" height="6" rx="3" className="fill-fg-muted stroke-none" />
      <rect x="180" y="110" width="84" height="6" rx="3" className="fill-border stroke-none" />
      <rect x="180" y="124" width="98" height="6" rx="3" className="fill-border stroke-none" />
    </>
  );
}

/** Isometric box with a dashed tuck flap — packaging from the die-line up. */
function PackagingGlyph() {
  return (
    <>
      <path d="M160 34l60 28-60 28-60-28z" className="fill-accent stroke-none" />
      <path d="M100 62l60 28v56l-60-28z" className="stroke-fg" />
      <path d="M220 62l-60 28v56l60-28z" className="fill-border stroke-fg" />
      <path d="M160 34l60 28 22-18-60-28z" strokeDasharray="3 5" />
      <path d="M118 104l24 11" className="stroke-fg" />
      <path d="M40 146h240" strokeDasharray="3 5" />
    </>
  );
}

const glyphs: Partial<Record<Category, () => React.JSX.Element>> = {
  logo: LogoGlyph,
  "brand-identity": IdentityGlyph,
  packaging: PackagingGlyph,
};
