import type { LocalizedText } from "@/types/i18n";

// How a promotion is stored in /data: every text in all languages.
export type PromotionData = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  // The banner has text inside the image, so alt must repeat the offer.
  imageAlt: LocalizedText;
  // ISO date "YYYY-MM-DD", last day the offer is valid.
  validUntil: string;
};

// What components get from lib: texts already in one language.
export type Promotion = Omit<
  PromotionData,
  "title" | "description" | "imageAlt"
> & {
  title: string;
  description: string;
  imageAlt: string;
};
