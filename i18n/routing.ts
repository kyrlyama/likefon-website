import { defineRouting } from "next-intl/routing";

// One place for all language rules. The proxy, the links and the
// language switcher all read this file.
export const routing = defineRouting({
  locales: ["en", "ru", "et"],
  defaultLocale: "en",
  // Every URL starts with the language: /en/services, /ru/services.
  localePrefix: "always",
  // The user's choice is saved for one year, so the next visit to "/"
  // opens the same language. No IP or country lookup: only this cookie
  // and the browser's Accept-Language header are used.
  localeCookie: {
    name: "NEXT_LOCALE",
    maxAge: 60 * 60 * 24 * 365,
  },
  // hreflang links come from generateMetadata (see lib/metadata.ts), so the
  // proxy does not add a second set in the HTTP "Link" header.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
