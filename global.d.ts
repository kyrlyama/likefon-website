import type { Locale } from "@/i18n/routing";
import type messages from "./messages/en.json";

// Type-safe translations: t("catalog.title") is checked against en.json,
// and a typo in a key is a TypeScript error.
declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
