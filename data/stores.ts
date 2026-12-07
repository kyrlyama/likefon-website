import type { StoreData } from "@/types/store";
import { STORE_PHONE } from "@/lib/contact";

// TODO: confirm hours and phone numbers with the client.
const hours = [
  { days: { en: "Mon–Sat", ru: "Пн–Сб", et: "E–L" }, time: "10:00–20:00" },
  {
    days: { en: "Sunday", ru: "Воскресенье", et: "Pühapäev" },
    time: "10:00–18:00",
  },
];

export const stores: StoreData[] = [
  {
    id: "fama",
    name: "Fama Keskus",
    location: {
      en: "Narva, 1st floor",
      ru: "Нарва, 1-й этаж",
      et: "Narva, 1. korrus",
    },
    hours,
    phone: STORE_PHONE,
    mapUrl: "https://maps.app.goo.gl/bcefdHh6xo6Jg2Xc9",
    image: "/images/stores/fama.webp",
  },
  {
    id: "astri",
    name: "Astri Keskus",
    location: {
      en: "Narva, 2nd floor",
      ru: "Нарва, 2-й этаж",
      et: "Narva, 2. korrus",
    },
    hours,
    phone: STORE_PHONE,
    mapUrl: "https://maps.app.goo.gl/KYBpuaqQyNQ6g8Qw6",
    image: "/images/stores/astri.webp",
    // The photo is vertical (800×1422): keep the kiosk, crop the ceiling.
    // TODO: ask the client for a horizontal photo, it will be sharper.
    imageFocus: "center 76%",
  },
];
