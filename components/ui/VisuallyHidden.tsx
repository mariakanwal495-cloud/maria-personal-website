import type { ComponentPropsWithoutRef } from "react";

/** Text available to assistive technology but not shown visually. */
export function VisuallyHidden(props: ComponentPropsWithoutRef<"span">) {
  return <span className="sr-only" {...props} />;
}
