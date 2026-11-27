import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { getSite } from "@/lib/content";
import { HeaderShell } from "./HeaderShell";
import { MobileMenu } from "./MobileMenu";
import { NavIsland } from "./NavIsland";
import { NavList } from "./NavList";
import { Wordmark } from "./Wordmark";

/**
 * Site header (DESIGN.md §4): three free-standing parts on one row — wordmark (left),
 * a compact night nav island with a gliding highlight (centre), primary CTA (right). Server component; interactivity lives in small client leaves.
 */
export function Header() {
  const site = getSite();
  const mainNav = site.navigation.main;
  return (
    <HeaderShell>
      <Container>
        <div className="flex items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          {/* Free-standing wordmark; gains its own chip once content scrolls beneath it. */}
          <div className="-ml-2 justify-self-start rounded-pill py-1 pr-3 pl-2 transition-[background-color,box-shadow] duration-300 ease-out-quint group-data-[scrolled=true]/header:bg-surface/90 group-data-[scrolled=true]/header:shadow-hover group-data-[scrolled=true]/header:backdrop-blur-md">
            <Wordmark />
          </div>

          <nav aria-label="Main" className="hidden lg:block">
            <NavIsland>
              <NavList items={mainNav} variant="desktop" />
            </NavIsland>
          </nav>

          <div className="flex items-center gap-2 justify-self-end">
            {/* Full CTA on desktop, compact on mobile — one primary action at a time (§5.1). */}
            {/* Visibility lives on wrappers so it never competes with the button's own display. */}
            <span className="hidden lg:contents">
              <ButtonLink href={site.primaryCta.href} size="md" icon>
                {site.primaryCta.label}
              </ButtonLink>
            </span>
            <span className="contents lg:hidden">
              <ButtonLink href={site.primaryCta.href} size="sm">
                {site.primaryCta.label}
              </ButtonLink>
            </span>

            <MobileMenu
              brand={<Wordmark />}
              nav={<NavList items={[...mainNav, site.primaryCta]} variant="mobile" />}
              footer={<EmailLink tone="muted" />}
            />
          </div>
        </div>
      </Container>
    </HeaderShell>
  );
}
