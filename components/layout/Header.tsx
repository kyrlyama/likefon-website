import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { navLinks } from "@/lib/navigation";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { STORE_PHONE } from "@/lib/contact";
import { Logo } from "@/components/Logo";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-600";

// A plain solid bar with a bottom border, not a floating glass pill.
// Solid white keeps the text readable over any content that scrolls under it.
export function Header() {
  const t = useTranslations();

  return (
    <header className="sticky top-0 z-20 bg-primary-50 pt-3 pb-2">
      <Container>
        <div className="flex h-16 items-center justify-between rounded-full bg-white pr-2 pl-5">
          {/* aria-label: screen readers say "Likefon, home page", not "Like". */}
          <Link
            href="/"
            aria-label={t("header.homeLabel")}
            className={`rounded-control text-h1 ${focusRing}`}
          >
            <Logo />
          </Link>

          <nav aria-label={t("nav.mainLabel")} className="hidden gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-control px-3 py-2 text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 ${focusRing}`}
              >
                {t(`nav.${link.labelKey}`)}
              </Link>
            ))}
          </nav>

          {/* Laptop: language + call. Phone: both live in the MobileMenu. */}
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher size="sm" />
            <ButtonLink href={`tel:${STORE_PHONE}`} size="sm">
              <Phone className="size-4" aria-hidden="true" />
              {t("common.callStore")}
            </ButtonLink>
          </div>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
