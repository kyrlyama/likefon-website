import type { Locale } from "@/i18n/routing";

export type { Locale };

// One text in every language of the site. TypeScript makes sure no
// language is missing: { en: "Catalog", ru: "Каталог", et: "Kataloog" }.
export type LocalizedText = Record<Locale, string>;
