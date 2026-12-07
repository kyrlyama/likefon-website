import type { LocalizedText } from "@/types/i18n";

export type OpeningHoursData = {
  days: LocalizedText; // { en: "Mon–Sat", ru: "Пн–Сб", et: "E–L" }
  time: string; // "10:00–20:00", the same in every language
};

// How a store is stored in /data: texts in all languages.
// The store name ("Fama Keskus") is a proper name, it is not translated.
export type StoreData = {
  id: string;
  name: string;
  location: LocalizedText; // "Narva, 1st floor"
  hours: OpeningHoursData[];
  phone: string;
  mapUrl: string;
  image?: string; // optional: photos are added later
  // CSS object-position: which part of the photo stays visible when it is
  // cropped to a wide frame. "center 76%" = keep the lower part.
  // Only needed for photos that are not horizontal.
  imageFocus?: string;
};

export type OpeningHours = {
  days: string; // "Mon–Sat"
  time: string; // "10:00–20:00"
};

// What components get from lib: texts already in one language.
export type Store = Omit<StoreData, "location" | "hours"> & {
  location: string;
  hours: OpeningHours[];
};
