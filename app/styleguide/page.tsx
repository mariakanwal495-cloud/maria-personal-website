import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { CtaBand } from "@/components/sections/CtaBand";

/**
 * Internal design-system preview (development only — 404 in production).
 * Specimen text here is descriptive of the tokens, never Maria's content.
 */

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const palette = [
  { name: "paper (white)", hex: "#FAFAFA", className: "bg-paper" },
  { name: "paper-50", hex: "#FFFFFF", className: "bg-paper-50" },
  { name: "paper-200", hex: "#EFEFEF", className: "bg-paper-200" },
  { name: "line", hex: "#E4E4E4", className: "bg-line" },
  { name: "ink (black)", hex: "#0A0A0A", className: "bg-ink" },
  { name: "ink-700", hex: "#3A3A3A", className: "bg-ink-700" },
  { name: "ink-500", hex: "#666666", className: "bg-ink-500" },
  { name: "night", hex: "#0F0F0F", className: "bg-night" },
  { name: "accent (royal blue)", hex: "#1E35FF", className: "bg-accent" },
  { name: "accent-deep", hex: "#1E35FF", className: "bg-accent-deep" },
  { name: "accent-light", hex: "#8A96FF", className: "bg-accent-light" },
];

const typeScale = [
  { token: "display-xl", size: "48 → 128px", className: "text-display-xl" },
  { token: "display", size: "40 → 96px", className: "text-display" },
  { token: "h1", size: "36 → 72px", className: "text-h1" },
  { token: "h2", size: "32 → 56px", className: "text-h2" },
  { token: "h3", size: "24 → 32px", className: "text-h3" },
  { token: "h4", size: "20 → 24px", className: "text-h4" },
  { token: "lead", size: "18 → 22px", className: "text-lead" },
  { token: "body", size: "16 → 18px", className: "text-body" },
  { token: "small", size: "14 → 15px", className: "text-small" },
  { token: "quote", size: "26 → 44px", className: "text-quote" },
];

function Block({
  title,
  index,
  children,
}: {
  title: string;
  index: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-border pt-8">
      <Eyebrow index={index} className="mb-8">
        {title}
      </Eyebrow>
      {children}
    </div>
  );
}

function ButtonMatrix() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <Button size="lg" icon>
          Primary large
        </Button>
        <Button>Primary medium</Button>
        <Button size="sm">Primary small</Button>
        <Button disabled>Disabled</Button>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <ButtonLink href="/styleguide" variant="secondary" size="lg" icon>
          Secondary large
        </ButtonLink>
        <ButtonLink href="/styleguide" variant="secondary">
          Secondary medium
        </ButtonLink>
        <ButtonLink href="/styleguide" variant="secondary" size="sm">
          Secondary small
        </ButtonLink>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <ArrowLink href="/styleguide">Arrow link</ArrowLink>
        <ArrowLink href="https://example.com" newTab>
          External arrow link
        </ArrowLink>
        <a href="#" className="link-draw text-fg">
          Underline-draw link
        </a>
      </div>
    </div>
  );
}

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <>
      <Section>
        <Container className="flex flex-col gap-(--section-y)">
          <header>
            <Eyebrow>Internal · Phase 1</Eyebrow>
            <Heading as="h1" size="display" className="mt-(--stack-md)">
              Design <em>system</em>
            </Heading>
            <Text variant="lead" tone="soft" measure className="mt-(--stack-md)">
              Live preview of the tokens and components defined in DESIGN.md. Development only.
            </Text>
          </header>

          <Block index="01" title="Colour">
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
              {palette.map((c) => (
                <li key={c.name} className="flex flex-col gap-2">
                  <span className={`aspect-[4/3] rounded-md border border-border ${c.className}`} />
                  <span className="text-small font-medium">{c.name}</span>
                  <span className="text-small text-fg-muted uppercase">{c.hex}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block index="02" title="Typography — Instrument Sans">
            <ul className="flex flex-col gap-8">
              {typeScale.map((t) => (
                <li key={t.token} className="grid gap-2 md:grid-cols-[10rem_1fr] md:items-baseline">
                  <span className="text-label text-fg-muted uppercase">
                    {t.token} · {t.size}
                  </span>
                  <span className={t.className}>
                    Type with an <em>italic</em> accent
                  </span>
                </li>
              ))}
              <li className="grid gap-2 md:grid-cols-[10rem_1fr] md:items-baseline">
                <span className="text-label text-fg-muted uppercase">label · 12 → 13px</span>
                <span className="text-label uppercase">Eyebrow label</span>
              </li>
              <li className="grid gap-2 md:grid-cols-[10rem_1fr] md:items-baseline">
                <span className="text-label text-fg-muted uppercase">accent em</span>
                <Heading as="p" size="display" accentEm>
                  Accent on <em>display</em> only
                </Heading>
              </li>
            </ul>
          </Block>

          <Block index="03" title="Grid — 4 / 8 / 12 columns">
            <div className="grid-page">
              {Array.from({ length: 12 }, (_, i) => (
                <div
                  key={i}
                  className={`h-24 rounded-sm bg-accent/15 ${i >= 4 ? "hidden md:block" : ""} ${i >= 8 ? "md:hidden lg:block" : ""}`}
                />
              ))}
            </div>
          </Block>

          <Block index="04" title="Buttons & links — paper">
            <ButtonMatrix />
          </Block>

          <Block index="05" title="Chips">
            <div className="flex flex-wrap gap-3">
              <Chip selected>All</Chip>
              <Chip>Logo</Chip>
              <Chip>Brand Identity</Chip>
              <Chip>Packaging</Chip>
            </div>
          </Block>

          <Block index="06" title="Placeholders (dev only)">
            <div className="flex flex-col gap-4">
              <Placeholder
                label="TODO(content): project cover image"
                variant="block"
                className="aspect-[16/10]"
              />
              <p>
                Inline: <Placeholder label="TODO(content): client name" />
              </p>
            </div>
          </Block>
        </Container>
      </Section>

      <Section theme="night">
        <Container>
          <Block index="07" title="Buttons & links — night">
            <ButtonMatrix />
          </Block>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Reusable CTA band"
        heading={
          <>
            [CTA headline — awaiting <em>approved</em> copy]
          </>
        }
      />
    </>
  );
}
