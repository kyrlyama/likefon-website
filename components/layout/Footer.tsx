import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { navLinks } from "@/lib/navigation";

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-neutral-900 text-white py-4">
      <Container>
        <nav aria-label={t("nav.footerLabel")}>
          <ul className="mb-4 flex flex-wrap justify-end gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-tag hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {t(`nav.${link.labelKey}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-center">{t("footer.copyright")}</p>
      </Container>
    </footer>
  );
}
