import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { routing } from "@/i18n/routing";

// Runs on the server for every request (and at build time).
// The language comes from the [locale] folder via next/root-params,
// so pages stay static and no request headers are read.
export default getRequestConfig(async ({ locale }) => {
  // `locale` is set when code passes it explicitly, e.g.
  // getTranslations({ locale: "ru" }). Otherwise read the URL segment.
  const requested = locale ?? (await rootLocale());
  const active = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale: active,
    messages: (await import(`../messages/${active}.json`)).default,
    timeZone: "Europe/Tallinn",
  };
});
