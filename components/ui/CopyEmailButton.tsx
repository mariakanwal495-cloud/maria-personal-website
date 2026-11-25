"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icon";

/** Copies the email address and announces it politely (DESIGN.md §12.1). */
export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const t = window.setTimeout(() => setStatus("idle"), 2400);
    return () => window.clearTimeout(t);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="inline-flex size-11 items-center justify-center rounded-pill border-[1.5px] border-border-strong text-fg transition-colors duration-300 hover:border-fg"
      >
        {status === "copied" ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
      </button>
      <span
        role="status"
        aria-live="polite"
        className="ml-3 text-small whitespace-nowrap text-fg-muted"
      >
        {status === "copied"
          ? "Email copied"
          : status === "failed"
            ? "Couldn't copy — please select the address"
            : ""}
      </span>
    </span>
  );
}
