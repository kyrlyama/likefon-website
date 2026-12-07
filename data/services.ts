import type { ServiceData, ServiceGroupId } from "@/types/service";
import type { LocalizedText } from "@/types/i18n";

// Order of the groups on the page.
export const serviceGroupTitles: Record<ServiceGroupId, LocalizedText> = {
  setup: {
    en: "Setup and data transfer",
    ru: "Настройка и перенос данных",
    et: "Seadistamine ja andmete ülekanne",
  },
  memory: {
    en: "Memory cleanup and files",
    ru: "Очистка памяти и файлы",
    et: "Mälu puhastamine ja failid",
  },
  cleaning: {
    en: "Cleaning and care",
    ru: "Чистка и уход",
    et: "Puhastus ja hooldus",
  },
  software: {
    en: "Diagnostics and software",
    ru: "Диагностика и программы",
    et: "Diagnostika ja tarkvara",
  },
  repairs: {
    en: "Repairs and installation",
    ru: "Ремонт и установка",
    et: "Remont ja paigaldus",
  },
};

export const services: ServiceData[] = [
  // Setup and data transfer
  {
    id: "data-transfer",
    group: "setup",
    name: {
      en: "Data transfer from an old phone to a new one",
      ru: "Перенос данных со старого телефона на новый",
      et: "Andmete ülekanne vanast telefonist uude",
    },
    price: 15,
  },
  {
    id: "new-phone-setup",
    group: "setup",
    name: {
      en: "First-time setup of a new phone",
      ru: "Первая настройка нового телефона",
      et: "Uue telefoni esmane seadistamine",
    },
    price: 5,
  },
  {
    id: "setup-after-reset",
    group: "setup",
    name: {
      en: "Phone setup after a factory reset",
      ru: "Настройка телефона после сброса до заводских настроек",
      et: "Telefoni seadistamine pärast tehaseseadetele lähtestamist",
    },
    price: 5,
  },
  {
    id: "google-account",
    group: "setup",
    name: {
      en: "Creating a Google account",
      ru: "Создание аккаунта Google",
      et: "Google'i konto loomine",
    },
    price: 5,
  },
  {
    id: "apple-id",
    group: "setup",
    name: {
      en: "Apple ID setup",
      ru: "Настройка Apple ID",
      et: "Apple ID seadistamine",
    },
    price: 5,
  },
  {
    id: "email-setup",
    group: "setup",
    name: {
      en: "Email setup",
      ru: "Настройка электронной почты",
      et: "E-posti seadistamine",
    },
    price: 3,
  },
  {
    id: "install-one-app",
    group: "setup",
    name: {
      en: "Installing one app",
      ru: "Установка одного приложения",
      et: "Ühe rakenduse paigaldamine",
    },
    price: 2,
  },
  {
    id: "install-several-apps",
    group: "setup",
    name: {
      en: "Installing and setting up several apps",
      ru: "Установка и настройка нескольких приложений",
      et: "Mitme rakenduse paigaldamine ja seadistamine",
    },
    price: 5,
  },
  {
    id: "wifi-bluetooth",
    group: "setup",
    name: {
      en: "Wi-Fi and Bluetooth setup",
      ru: "Настройка Wi-Fi и Bluetooth",
      et: "Wi-Fi ja Bluetoothi seadistamine",
    },
    price: 2,
  },
  {
    id: "mobile-internet",
    group: "setup",
    name: {
      en: "Mobile internet setup",
      ru: "Настройка мобильного интернета",
      et: "Mobiilse interneti seadistamine",
    },
    price: 3,
  },
  {
    id: "sim-contacts",
    group: "setup",
    name: {
      en: "Copying contacts to or from a SIM card",
      ru: "Копирование контактов на SIM-карту или с неё",
      et: "Kontaktide kopeerimine SIM-kaardile või sealt",
    },
    price: 3,
  },

  // Memory cleanup and files
  {
    id: "free-up-memory",
    group: "memory",
    name: {
      en: "Freeing up memory without deleting important data",
      ru: "Освобождение памяти без удаления важных данных",
      et: "Mälu vabastamine ilma olulisi andmeid kustutamata",
    },
    price: 5,
  },
  {
    id: "copy-photos",
    group: "memory",
    name: {
      en: "Copying photos and videos to a computer or external drive",
      ru: "Копирование фото и видео на компьютер или внешний накопитель",
      et: "Fotode ja videote kopeerimine arvutisse või välisele kettale",
    },
    price: 5,
  },
  {
    id: "data-backup",
    group: "memory",
    name: {
      en: "Data backup",
      ru: "Резервное копирование данных",
      et: "Andmete varundamine",
    },
    price: 5,
  },
  {
    id: "factory-reset",
    group: "memory",
    name: {
      en: "Factory reset",
      ru: "Сброс до заводских настроек",
      et: "Tehaseseadetele lähtestamine",
    },
    price: 5,
  },
  {
    id: "prepare-for-sale",
    group: "memory",
    name: {
      en: "Preparing a phone for sale: signing out of accounts and factory reset",
      ru: "Подготовка телефона к продаже: выход из аккаунтов и сброс до заводских настроек",
      et: "Telefoni ettevalmistamine müügiks: kontodest väljalogimine ja tehaseseadetele lähtestamine",
    },
    price: 8,
  },

  // Cleaning and care
  {
    id: "charging-port",
    group: "cleaning",
    name: {
      en: "Charging port cleaning",
      ru: "Чистка разъёма зарядки",
      et: "Laadimispesa puhastamine",
    },
    price: 5,
  },
  {
    id: "speaker-microphone",
    group: "cleaning",
    name: {
      en: "Speaker and microphone cleaning",
      ru: "Чистка динамика и микрофона",
      et: "Kõlari ja mikrofoni puhastamine",
    },
    price: 5,
  },
  {
    id: "exterior-cleaning",
    group: "cleaning",
    name: {
      en: "Deep cleaning of the phone's exterior",
      ru: "Глубокая чистка корпуса телефона",
      et: "Telefoni korpuse põhjalik puhastamine",
    },
    price: 5,
  },

  // Diagnostics and software
  {
    id: "os-update",
    group: "software",
    name: {
      en: "Operating system update",
      ru: "Обновление операционной системы",
      et: "Operatsioonisüsteemi uuendamine",
    },
    price: 5,
  },
  {
    id: "app-updates",
    group: "software",
    name: {
      en: "App updates",
      ru: "Обновление приложений",
      et: "Rakenduste uuendamine",
    },
    price: 3,
  },
  {
    id: "remove-apps",
    group: "software",
    name: {
      en: "Removing unnecessary apps",
      ru: "Удаление ненужных приложений",
      et: "Mittevajalike rakenduste eemaldamine",
    },
    price: 3,
  },
  {
    id: "account-recovery",
    group: "software",
    name: {
      en: "Help with account recovery",
      ru: "Помощь с восстановлением аккаунта",
      et: "Abi konto taastamisel",
    },
    price: 5,
  },
  {
    id: "cloud-backup",
    group: "software",
    name: {
      en: "iCloud or Google backup setup",
      ru: "Настройка резервного копирования в iCloud или Google",
      et: "iCloudi või Google'i varunduse seadistamine",
    },
    price: 5,
  },

  // Repairs and installation (from Figma, not in the price list: confirm with the client)
  {
    id: "glass-installation",
    group: "repairs",
    name: {
      en: "Screen protector installation",
      ru: "Поклейка защитного стекла",
      et: "Kaitseklaasi paigaldamine",
    },
    price: 0,
  },
  {
    id: "screen-repair",
    group: "repairs",
    name: {
      en: "Phone screen repair",
      ru: "Ремонт экрана телефона",
      et: "Telefoni ekraani remont",
    },
  },
  {
    id: "battery-replacement",
    group: "repairs",
    name: {
      en: "Phone battery replacement",
      ru: "Замена аккумулятора телефона",
      et: "Telefoni aku vahetus",
    },
  },
];
