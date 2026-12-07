import type { Store } from "@/types/store";
import type { Locale } from "@/types/i18n";
import { stores } from "@/data/stores";

export async function getStores(locale: Locale): Promise<Store[]> {
  return stores.map((store) => ({
    ...store,
    location: store.location[locale],
    hours: store.hours.map((item) => ({
      days: item.days[locale],
      time: item.time,
    })),
  }));
}
