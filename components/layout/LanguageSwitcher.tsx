"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

type LanguageSwitcherProps = {
  // sm: laptop header, same 40px height as the "Call the store" button.
  // md: mobile menu, 44px+ touch targets.
  size?: "sm" | "md";
};

const languages: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "et", label: "ET" },
  { code: "ru", label: "RU" },
];

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-11 px-4 text-body",
};

export function LanguageSwitcher({ size = "md" }: LanguageSwitcherProps) {
  const t = useTranslations("language");
  const current = useLocale();
  // The page path without the language: "/services". The Link below adds
  // the new language, so /en/services becomes /ru/services.
  const pathname = usePathname();

  return (
    // Segmented control: grey track (inset surface), the active language is
    // a white segment with a border. No shadow: it does not float.
    <div
      role="group"
      aria-label={t("label")}
      className="grid grid-cols-3 gap-1 rounded-control bg-neutral-100 p-1"
    >
      {languages.map((language) => {
        const isActive = language.code === current;

        return (
          // Real links, not buttons: they work without JavaScript, can be
          // opened in a new tab, and search engines can follow them.
          // `locale` also saves the choice in the NEXT_LOCALE cookie.
          // inline-flex + centering: a link is not centred like a button.
          <Link
            key={language.code}
            href={pathname}
            locale={language.code}
            lang={language.code}
            aria-current={isActive ? "true" : undefined}
            className={`inline-flex items-center justify-center rounded-tag font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 ${sizes[size]} ${
              isActive
                ? "border border-neutral-300 bg-white text-neutral-900"
                : "border border-transparent text-neutral-700 hover:text-neutral-900"
            }`}
          >
            {language.label}
          </Link>
        );
      })}
    </div>
  );
}
