import { getTranslations } from "next-intl/server";
import type { HeroSlide } from "@/types/hero";
import type { Locale } from "@/types/i18n";
import { getActivePromotions } from "@/lib/promotions";
import { getStores } from "@/lib/stores";

// Builds the home page carousel from data we already have: active
// promotions first (they sell), then the stores (they help people come).
// When a promotion expires, its slide disappears by itself.
export async function getHeroSlides(locale: Locale): Promise<HeroSlide[]> {
  const [promotions, stores, t] = await Promise.all([
    getActivePromotions(locale),
    getStores(locale),
    getTranslations({ locale }),
  ]);

  const promotionSlides: HeroSlide[] = promotions.map((promotion) => ({
    id: `promotion-${promotion.id}`,
    image: promotion.image,
    alt: promotion.imageAlt,
    href: "/promotions",
    linkLabel: t("common.seeOffer"),
  }));

  const storeSlides: HeroSlide[] = stores
    .filter((store) => store.image) // skip stores without a photo
    .map((store) => ({
      id: `store-${store.id}`,
      image: store.image!, // safe: filtered above
      alt: t("hero.storeAlt", { store: store.name }),
      href: store.mapUrl,
      external: true,
      linkLabel: t("common.directions"),
      caption: { title: store.name, subtitle: store.location },
      focus: store.imageFocus,
    }));

  return [...promotionSlides, ...storeSlides];
}
