import type { Locale } from "@/types/i18n";

// The site language -> the Intl locale used for dates.
// en-GB, not en-US: day before month, as people in Estonia expect.
const dateLocales: Record<Locale, string> = {
  en: "en-GB",
  ru: "ru-RU",
  et: "et-EE",
};

// Always "12 €" (Estonian style), in every language of the site.
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("et-EE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

// 10, 15 -> "10–15 €". 0 -> freeLabel ("Free"). Same min and max -> "10 €".
// freeLabel comes from the messages, so it is translated.
export function formatPriceRange(
  min: number,
  max: number | undefined,
  freeLabel: string,
): string {
  if (min === 0 && !max) return freeLabel;
  if (max === undefined || max === min) return formatPrice(min);
  return `${min}–${formatPrice(max)}`;
}

// "2026-12-31" -> en "31/12/2026", ru "31.12.2026", et "31.12.2026"
export function formatDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(dateLocales[locale], {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Europe/Tallinn",
  }).format(new Date(isoDate));
}
