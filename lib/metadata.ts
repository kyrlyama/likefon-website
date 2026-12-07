import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/types/i18n";

// Search engines need full URLs in hreflang links ("https://.../ru/services").
// Set SITE_URL (e.g. "https://example.ee") when the domain is known. On Vercel,
// Next.js falls back to the deployment URL; locally the links stay relative.
const metadataBase = process.env.SITE_URL
  ? new URL(process.env.SITE_URL)
  : undefined;

type PageKey =
  | "home"
  | "catalog"
  | "services"
  | "promotions"
  | "brands"
  | "contacts"
  | "search";

// Title, description and hreflang links for one page in one language.
// href is the page path without the language: "/services".
export async function getPageMetadata(
  locale: Locale,
  page: PageKey,
  href: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });

  // { en: "/en/services", ru: "/ru/services", et: "/et/services" }
  const languages = Object.fromEntries(
    routing.locales.map((code) => [code, getPathname({ locale: code, href })]),
  );

  return {
    metadataBase,
    title: t(`${page}.title`),
    description: t(`${page}.description`),
    alternates: {
      canonical: getPathname({ locale, href }),
      languages: {
        ...languages,
        // Visitors whose language we don't have get the English page.
        "x-default": getPathname({ locale: routing.defaultLocale, href }),
      },
    },
  };
}
