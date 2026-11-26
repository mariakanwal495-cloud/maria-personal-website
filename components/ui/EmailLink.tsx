import { getSite, verified } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CopyEmailButton } from "./CopyEmailButton";
import { Placeholder } from "./Placeholder";

type EmailLinkProps = {
  /** Show a copy-to-clipboard button next to the address (DESIGN.md §12.1). */
  copyable?: boolean;
  tone?: "default" | "muted";
  size?: "body" | "lead";
  className?: string;
};

/** Maria's enquiry email. Placeholder in dev / omitted in production until supplied. */
export function EmailLink({
  copyable = false,
  tone = "default",
  size = "body",
  className,
}: EmailLinkProps) {
  const { email: rawEmail } = getSite().contact;
  const email = verified(rawEmail);
  if (!email) return <Placeholder label={rawEmail} />;

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <a
        href={`mailto:${email}`}
        className={cn(
          "inline-flex min-h-11 items-center link-draw",
          size === "lead" ? "text-lead" : "text-body",
          tone === "muted" ? "text-fg-muted hover:text-fg" : "text-fg",
        )}
      >
        {email}
      </a>
      {copyable && <CopyEmailButton email={email} />}
    </span>
  );
}
