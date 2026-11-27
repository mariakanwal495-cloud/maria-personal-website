import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getContentReport } from "@/lib/content/report";

/** Internal content-status dashboard (development only — 404 in production). */

export const metadata: Metadata = {
  title: "Content status",
  robots: { index: false, follow: false },
};

export default function ContentStatusPage() {
  if (process.env.NODE_ENV === "production") notFound();

  const groups = getContentReport();
  const all = groups.flatMap((g) => g.entries);
  const todoCount = all.reduce((n, e) => n + e.todos.length, 0);
  const draftCount = all.reduce((n, e) => n + e.drafts.length, 0);
  const ready = all.filter(
    (e) => e.blockers.length === 0 && e.todos.length === 0 && e.drafts.length === 0,
  ).length;

  return (
    <Section>
      <Container className="flex flex-col gap-(--section-y)">
        <header>
          <Eyebrow>Internal · Phase 2</Eyebrow>
          <Heading as="h1" size="display" className="mt-(--stack-md)">
            Content <em>status</em>
          </Heading>
          <Text variant="lead" tone="soft" measure className="mt-(--stack-md)">
            {todoCount} placeholders and {draftCount} temporary draft texts outstanding · {ready} of{" "}
            {all.length} entries complete. Draft copy, draft entries and blocked entries never
            appear in production.
          </Text>
        </header>

        {groups.map((group) => (
          <section key={group.title} className="border-t border-border pt-8">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <Heading as="h2" size="h3">
                {group.title}
              </Heading>
              <code className="text-small text-fg-muted">{group.source}</code>
            </div>

            {group.entries.length === 0 ? (
              <Text tone="muted">
                No entries yet — section is omitted until real content is added.
              </Text>
            ) : (
              <ul className="flex flex-col gap-6">
                {group.entries.map((entry) => {
                  const state =
                    entry.blockers.length > 0
                      ? { label: "Hidden in production", className: "bg-paper-200 text-ink-700" }
                      : entry.todos.length > 0 || entry.drafts.length > 0
                        ? { label: "Live — gaps omitted", className: "bg-ink text-paper" }
                        : { label: "Complete", className: "bg-success text-white" };
                  return (
                    <li key={entry.id} className="rounded-md border border-border bg-surface p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <code className="text-body font-medium">{entry.id}</code>
                        <span
                          className={`rounded-pill px-3 py-1 text-label uppercase ${state.className}`}
                        >
                          {state.label}
                        </span>
                      </div>
                      {entry.blockers.length > 0 && (
                        <div className="mt-4">
                          <p className="text-label text-fg-muted uppercase">Blocking</p>
                          <ul className="mt-2 list-disc pl-5 text-small text-fg-soft">
                            {entry.blockers.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {entry.todos.length > 0 && (
                        <div className="mt-4">
                          <p className="text-label text-fg-muted uppercase">
                            Placeholders ({entry.todos.length})
                          </p>
                          <ul className="mt-2 grid gap-1 text-small md:grid-cols-2">
                            {entry.todos.map((t) => (
                              <li key={t.path} className="text-fg-soft">
                                <code className="text-fg-muted">{t.path}</code> — {t.label}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {entry.drafts.length > 0 && (
                        <div className="mt-4">
                          <p className="text-label text-accent-text uppercase">
                            Temporary draft copy — replace with Maria&apos;s wording (
                            {entry.drafts.length})
                          </p>
                          <ul className="mt-2 grid gap-1 text-small">
                            {entry.drafts.map((d) => (
                              <li key={d.path} className="text-fg-soft">
                                <code className="text-fg-muted">{d.path}</code> — “{d.text}”
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        ))}
      </Container>
    </Section>
  );
}
