import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { Placeholder } from "@/components/ui/Placeholder";
import { Text } from "@/components/ui/Text";
import { getSite, verified } from "@/lib/content";
import { CurrentYear } from "./CurrentYear";
import { NavList } from "./NavList";
import { Wordmark } from "./Wordmark";

/** Site footer (DESIGN.md §13). Night theme; 4 → 2 → 1 columns. */
export function Footer() {
  const site = getSite();
  const { footer: footerNav, legal: legalNav } = site.navigation;
  const footerLine = verified(site.footerLine);
  const location = verified(site.contact.location);
  // Until a legal/trading name is confirmed, fall back to the verified first name.
  const owner = verified(site.legalName) ?? site.name;

  return (
    <footer data-theme="night" className="pt-(--section-y) pb-8">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-(--gutter)">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <Wordmark />
            {footerLine ? (
              <Text tone="muted" measure>
                {footerLine}
              </Text>
            ) : (
              <Placeholder label={site.footerLine} />
            )}
            <div className="flex flex-col gap-1 pt-2">
              <EmailLink copyable />
              {location ? (
                <Text variant="small" tone="muted">
                  {location}
                </Text>
              ) : (
                <Placeholder label={site.contact.location} />
              )}
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="mb-4 text-label text-fg-muted uppercase">Explore</h2>
            <NavList items={footerNav} variant="footer" />
          </nav>

          <div className="lg:col-span-3">
            <h2 className="mb-4 text-label text-fg-muted uppercase">Elsewhere</h2>
            {site.socials.length > 0 ? (
              <ul className="flex flex-col gap-1">
                {site.socials.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center link-draw text-body text-fg"
                    >
                      {social.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <Placeholder label="TODO(content): social profile links" />
            )}
          </div>
        </div>

        <div className="mt-(--section-y) flex flex-col-reverse gap-4 border-t border-border pt-6 text-small text-fg-muted md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {owner}
          </p>
          <ul className="flex gap-6">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center link-draw">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
