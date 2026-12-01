import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Underlined input (DESIGN.md §12.3 v2): no box, a 1.5px `border-strong` rule (≥ 3:1),
 * text at `lead`. Hover darkens the rule; focus thickens it to 3px in `fg`.
 */
export const inputClasses =
  "h-12 w-full rounded-none border-0 border-b-[1.5px] border-border-strong bg-transparent px-0 text-lead text-fg transition-[border-color,box-shadow] duration-300 ease-out-quint placeholder:text-fg-muted hover:border-fg focus-visible:border-fg focus-visible:shadow-[0_1.5px_0_0_var(--theme-fg)] focus-visible:outline-none aria-invalid:border-error";

/** The message box keeps a frame — a long underlined area reads poorly. */
export const textareaClasses =
  "min-h-40 w-full resize-y rounded-md border-[1.5px] border-border-strong bg-transparent px-4 py-3 text-body text-fg transition-[border-color,box-shadow] duration-300 ease-out-quint placeholder:text-fg-muted hover:border-fg focus-visible:border-fg focus-visible:shadow-[0_0_0_1.5px_var(--theme-fg)] focus-visible:outline-none aria-invalid:border-error";

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  /** Error text — linked to the control via aria-describedby (`${id}-error`). */
  error?: string;
  className?: string;
  children: ReactNode;
};

/** Visible label + control + inline error (DESIGN.md §12.3, §16). */
export function Field({ id, label, required = false, error, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label htmlFor={id} className="text-small font-medium text-fg">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-accent-text">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-fg-muted"> (optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 flex items-center gap-1.5 text-small text-error">
          <span
            aria-hidden="true"
            className="inline-flex size-4 items-center justify-center rounded-pill bg-error text-[0.625rem] font-bold text-white"
          >
            !
          </span>
          {error}
        </p>
      )}
    </div>
  );
}
