import Link from "next/link";
import { isDev, showDrafts } from "@/lib/content/todo";
import { getDraftCount } from "@/lib/content/report";

/**
 * Development-only reminder that the preview contains temporary DRAFT copy and
 * draft entries (CLAUDE.md §3.6). Renders nothing in production.
 */
export function DevPreviewBadge() {
  if (!isDev || !showDrafts) return null;
  const drafts = getDraftCount();

  return (
    <Link
      href="/styleguide/content"
      className="fixed right-3 bottom-3 z-[60] inline-flex min-h-9 items-center gap-2 rounded-pill border border-dashed border-ink-500 bg-paper/95 px-3 text-label text-ink uppercase backdrop-blur-md"
    >
      <span aria-hidden="true" className="size-2 rounded-pill bg-accent" />
      Dev preview · {drafts} temporary texts
    </Link>
  );
}
