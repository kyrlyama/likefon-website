import type { LocalizedText } from "@/types/i18n";

// How a category is stored in /data: every text in all languages.
export type CategoryData = {
  slug: string;
  name: LocalizedText;
  image: string;
  // What the customer finds in this category. Shown when the card opens.
  items: LocalizedText[];
};

// What components get from lib: texts already in one language.
export type Category = {
  slug: string;
  name: string;
  image: string;
  items: string[];
};
