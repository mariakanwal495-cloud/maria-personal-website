import type { CSSProperties, ReactNode } from "react";
import { RevealWords } from "@/components/motion/RevealWords";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ArrowUpRightIcon } from "@/components/ui/Icon";
import type { NavItem } from "@/lib/content";

const rise = (step: number): CSSProperties => ({ animationDelay: `${step * 80}ms` });

type ContactPanelProps = {
  intro: string;
  email?: string;
  phone?: string;
  socials: NavItem[];
};

/**
 * /contact left column (DESIGN.md §12.3 v2): an inset night panel — title whose words rise
 * in, a short intro, then Maria's direct details as hairline rows (verified values only).
 * Row hover: underline draws, arrow turns (fine pointers).
 */
export function ContactPanel({ intro, email, phone, socials }: ContactPanelProps) {
  return (
    <div
      data-theme="night"
      className="flex flex-col justify-between gap-(--section-y-sm) rounded-lg p-6 md:p-10 lg:sticky lg:top-[calc(var(--header-h)+var(--stack-sm))]"
    >
      <div>
        <Eyebrow className="animate-rise-in" style={rise(0)}>
          Contact
        </Eyebrow>
        <Heading
          id="contact-heading"
          as="h1"
          size="display"
          accentEm
          className="mt-(--stack-md) max-w-[9ch]"
        >
          <RevealWords text="Start a *project*" mode="enter" delay={80} />
        </Heading>
        <p
          className="mt-(--stack-md) max-w-[36ch] animate-rise-in text-lead text-fg-soft"
          style={rise(3)}
        >
          {intro}
        </p>
      </div>

      <ul className="animate-rise-in" style={rise(4)} aria-label="Direct contact">
        {email && (
          <Row label="Email">
            <a
              href={`mailto:${email}`}
              className="group inline-flex min-h-11 min-w-0 items-center text-lead break-all"
            >
              <span className="link-draw">{email}</span>
            </a>
            <CopyEmailButton email={email} />
          </Row>
        )}
        {phone && (
          <Row label="Phone">
            <RowLink href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</RowLink>
          </Row>
        )}
        {socials.map((s) => (
          <Row key={s.href} label="Elsewhere">
            <RowLink href={s.href} external>
              {s.label}
            </RowLink>
          </Row>
        ))}
      </ul>
    </div>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="border-t border-border py-4 last:border-b">
      <p className="text-label text-fg-muted uppercase">{label}</p>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4">{children}</div>
    </li>
  );
}

function RowLink({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex min-h-11 w-full items-center justify-between gap-4 text-lead"
    >
      <span className="link-draw">{children}</span>
      <ArrowUpRightIcon
        size={20}
        className="text-fg-muted transition-[rotate,color] duration-500 ease-out-quint group-hover:rotate-45 group-hover:text-fg"
      />
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
