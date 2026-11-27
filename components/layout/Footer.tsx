import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { ArrowRightIcon } from "@/components/ui/Icon";
import { Placeholder } from "@/components/ui/Placeholder";
import { getServices, getSite, isDev, verified } from "@/lib/content";
import { CurrentYear } from "./CurrentYear";
import { LocalTime } from "./LocalTime";
import { NavList } from "./NavList";
import { Wordmark } from "./Wordmark";

const columnLabel = "mb-3 text-label text-fg-muted uppercase";
const linkClass = "inline-flex min-h-10 items-center link-draw text-small text-fg";

/**
 * Site footer (DESIGN.md §13) — compact: brand column (wordmark, line, email, status +
 * local time) + Explore / Services / Elsewhere, then a slim legal bar.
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

            {/* Status line: availability pill, then local time · location. */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-small text-fg-muted">
              {availability ? (
                <span className="inline-flex h-8 items-center gap-2 rounded-pill border border-border px-3 text-fg">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-pill bg-accent ring-4 ring-accent/25"
                  />
                  {availability}
                </span>
              ) : (
                <Placeholder label={contact.availability ?? "TODO(content): availability"} />
              )}
              {timezone ? (
                <span>
                  <LocalTime timeZone={timezone} />
                  {location && <> · {location}</>}
                </span>
              ) : location ? (
                <span>{location}</span>
              ) : (
                <Placeholder label={contact.location} />
              )}
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-7">
            <h2 className={columnLabel}>Explore</h2>
            <NavList items={footerNav} variant="footer" />
          </nav>

          {services.length > 0 && (
            <div className="lg:col-span-2">
              <h2 className={columnLabel}>Services</h2>
              <ul>
                {services.map((service) => (
                  <li key={service.id}>
                    <Link href={`/services#${service.id}`} className={linkClass}>
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(site.socials.length > 0 || isDev) && (
            <div className="lg:col-span-2">
              <h2 className={columnLabel}>Elsewhere</h2>
              {site.socials.length > 0 ? (
                <ul>
                  {site.socials.map((social) => (
                    <li key={social.href}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-10 items-center gap-1.5 text-small text-fg"
                      >
                        <span className="link-draw">{social.label}</span>
                        <ArrowRightIcon
                          size={13}
                          className="-rotate-45 text-fg-muted transition-[rotate,color] duration-300 ease-out-quint group-hover:rotate-0 group-hover:text-accent-text"
                        />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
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
              <a href="#top" className="group inline-flex min-h-11 items-center gap-1.5 text-fg">
                <span className="link-draw">Back to top</span>
                <ArrowRightIcon
                  size={14}
                  className="-rotate-90 transition-transform duration-300 ease-out-quint group-hover:-translate-y-0.5"
                />
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
