import type { PromotionData } from "@/types/promotion";

export const promotions: PromotionData[] = [
  {
    id: "screen-protector-50",
    title: {
      en: "-50% on screen protectors",
      ru: "-50% на защитные стёкла",
      et: "-50% ekraanikaitsmetele",
    },
    description: {
      en: "Buy a case and get a screen protector at half price. For iPhone, Samsung and Xiaomi.",
      ru: "Купите чехол и получите защитное стекло за полцены. Для iPhone, Samsung и Xiaomi.",
      et: "Ostke ümbris ja saate ekraanikaitsme poole hinnaga. iPhone'ile, Samsungile ja Xiaomile.",
    },
    image: "/images/promotion.webp",
    imageAlt: {
      en: "-50% on screen protectors when you buy a case",
      ru: "-50% на защитные стёкла при покупке чехла",
      et: "-50% ekraanikaitsmetele ümbrise ostmisel",
    },
    validUntil: "2026-12-31", // TODO: confirm the real end date with the client
  },
];
