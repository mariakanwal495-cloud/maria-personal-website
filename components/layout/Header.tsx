import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { getSite } from "@/lib/content";
import { HeaderShell } from "./HeaderShell";
import { MobileMenu } from "./MobileMenu";
import { NavList } from "./NavList";
import { Wordmark } from "./Wordmark";

/** Site header (DESIGN.md §4). Server component; interactivity lives in small client leaves. */
export function Header() {
  const site = getSite();
  const mainNav = site.navigation.main;
  return (
    <HeaderShell>
      <Container className="flex h-(--header-h) items-center justify-between gap-6">
        <Wordmark />

        <nav aria-label="Main" className="hidden lg:block">
          <NavList items={mainNav} variant="desktop" />
        </nav>

        <div className="flex items-center gap-3">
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
      </Container>
    </HeaderShell>
  );
}
