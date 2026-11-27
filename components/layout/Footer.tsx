import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { ArrowRightIcon } from "@/components/ui/Icon";
import { Placeholder } from "@/components/ui/Placeholder";
import { getServices, getSite, isDev, verified } from "@/lib/content";
import { CurrentYear } from "./CurrentYear";
import { LocalTime } from "./LocalTime";
import { FooterLinkList } from "./FooterLinkList";
import { Wordmark } from "./Wordmark";

const columnLabel = "mb-3 text-label text-fg-muted uppercase";

/**
 * Site footer (DESIGN.md §13 v2): brand column (wordmark, line, email, status +
 * local time) + Explore / Services / Elsewhere with hover-dim links, then a slim legal bar.
 */
export function Footer() {
  const site = getSite();
  const services = getServices();
  const { footer: footerNav, legal: legalNav } = site.navigation;
  const { contact } = site;
  const footerLine = verified(site.footerLine);
  const phone = verified(contact.phone);
  const location = verified(contact.location);
  const availability = verified(contact.availability);
  const timezone = verified(contact.timezone);
  // Until a legal/trading name is confirmed, fall back to the verified first name.
  const owner = verified(site.legalName) ?? site.name;

  return (
    <footer data-theme="night" className="border-t border-border">
      <Container className="pt-14 md:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-(--gutter)">
          <div className="col-span-2 flex flex-col items-start gap-3 lg:col-span-5">
            <Wordmark />
            {footerLine ? (
              <p className="max-w-[36ch] text-small text-fg-muted">{footerLine}</p>
            ) : (
              <Placeholder label={site.footerLine} />
            )}
            <EmailLink copyable size="lead" className="mt-1" />
            {phone && (
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="inline-flex min-h-10 items-center link-draw text-small text-fg"
              >
                {phone}
              </a>
            )}

            {/* Status line (only when verified): availability pill, then local time · location. */}
            {(availability || timezone || location) && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-small text-fg-muted">
                {availability && (
                  <span className="inline-flex h-8 items-center gap-2 rounded-pill border border-border px-3 text-fg">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-pill bg-accent ring-4 ring-accent/25"
                    />
                    {availability}
                  </span>
                )}
                {timezone ? (
                  <span>
                    <LocalTime timeZone={timezone} />
                    {location && <> · {location}</>}
                  </span>
                ) : (
                  location && <span>{location}</span>
                )}
              </div>
            )}
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-7">
            <h2 className={columnLabel}>Explore</h2>
            <FooterLinkList items={footerNav} />
          </nav>

          {services.length > 0 && (
            <div className="lg:col-span-2">
              <h2 className={columnLabel}>Services</h2>
              <FooterLinkList
                items={services.map((s) => ({ href: `/services#${s.id}`, label: s.title }))}
              />
            </div>
          )}

          {(site.socials.length > 0 || isDev) && (
            <div className="lg:col-span-2">
              <h2 className={columnLabel}>Elsewhere</h2>
              {site.socials.length > 0 ? (
                <FooterLinkList
                  items={site.socials.map((s) => ({
                    href: s.href,
                    label: s.label,
                    external: true,
                  }))}
                />
              ) : (
                <Placeholder label="TODO(content): social links — Behance, Instagram, LinkedIn, Dribbble, Pinterest (whichever she uses)" />
              )}
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border py-5 text-small text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {owner} · {site.roles.join(" · ")}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center link-draw">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="#top" className="group inline-flex min-h-11 items-center gap-2.5 text-fg">
                <span className="link-draw">Back to top</span>
                {/* Disc fills accent; the arrow leaves through the top and re-enters below. */}
                <span
                  aria-hidden="true"
                  className="relative inline-flex size-9 items-center justify-center overflow-hidden rounded-pill border border-border-strong transition-colors duration-300 ease-out-quint group-hover:border-accent group-hover:bg-accent group-hover:text-paper"
                >
                  <ArrowRightIcon
                    size={15}
                    className="-rotate-90 transition-transform duration-500 ease-out-quint group-hover:-translate-y-8"
                  />
                  <ArrowRightIcon
                    size={15}
                    className="absolute translate-y-8 -rotate-90 transition-transform duration-500 ease-out-quint group-hover:translate-y-0"
                  />
                </span>
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
