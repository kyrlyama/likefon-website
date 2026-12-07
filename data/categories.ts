import type { CategoryData } from "@/types/category";

// TODO: confirm the item lists with the client.
// TODO: Estonian texts need a review by a native speaker.
export const categories: CategoryData[] = [
  {
    slug: "phone-cases",
    name: {
      en: "Phone cases",
      ru: "Чехлы для телефонов",
      et: "Telefoniümbrised",
    },
    image: "/images/categories/phone-cases.webp",
    items: [
      {
        en: "iPhone: from iPhone 8 to the newest models",
        ru: "iPhone: от iPhone 8 до новейших моделей",
        et: "iPhone: alates iPhone 8-st kuni uusimate mudeliteni",
      },
      {
        en: "Samsung Galaxy S, A and Z series",
        ru: "Samsung Galaxy серий S, A и Z",
        et: "Samsung Galaxy S-, A- ja Z-seeria",
      },
      {
        en: "Xiaomi, Redmi and POCO",
        ru: "Xiaomi, Redmi и POCO",
        et: "Xiaomi, Redmi ja POCO",
      },
      {
        en: "Cases for older models",
        ru: "Чехлы для старых моделей",
        et: "Ümbrised vanematele mudelitele",
      },
      {
        en: "Silicone, clear and leather cases",
        ru: "Силиконовые, прозрачные и кожаные чехлы",
        et: "Silikoon-, läbipaistvad ja nahkümbrised",
      },
      {
        en: "Book cases with card pockets",
        ru: "Чехлы-книжки с карманами для карт",
        et: "Raamatukujulised ümbrised kaarditaskutega",
      },
      { en: "MagSafe cases", ru: "Чехлы с MagSafe", et: "MagSafe-ümbrised" },
    ],
  },
  {
    slug: "screen-protectors",
    name: {
      en: "Screen protectors",
      ru: "Защитные стёкла",
      et: "Ekraanikaitsmed",
    },
    image: "/images/categories/screen-protectors.webp",
    items: [
      {
        en: "Tempered glass for iPhone, Samsung and Xiaomi",
        ru: "Закалённое стекло для iPhone, Samsung и Xiaomi",
        et: "Karastatud klaas iPhone'ile, Samsungile ja Xiaomile",
      },
      {
        en: "Full-cover and privacy glass",
        ru: "Стёкла на весь экран и стёкла «антишпион»",
        et: "Kogu ekraani katvad klaasid ja privaatsusklaasid",
      },
      {
        en: "Camera lens protectors",
        ru: "Защита для камеры",
        et: "Kaamera objektiivi kaitsmed",
      },
      {
        en: "Glass for older models",
        ru: "Стёкла для старых моделей",
        et: "Klaasid vanematele mudelitele",
      },
      {
        en: "Free installation in the store",
        ru: "Бесплатная поклейка в магазине",
        et: "Tasuta paigaldus poes",
      },
    ],
  },
  {
    slug: "tablet-cases",
    name: {
      en: "Tablet cases",
      ru: "Чехлы для планшетов",
      et: "Tahvelarvuti ümbrised",
    },
    image: "/images/categories/tablet-cases.webp",
    items: [
      {
        en: "iPad, iPad Air, iPad mini and iPad Pro",
        ru: "iPad, iPad Air, iPad mini и iPad Pro",
        et: "iPad, iPad Air, iPad mini ja iPad Pro",
      },
      {
        en: "Samsung Galaxy Tab",
        ru: "Samsung Galaxy Tab",
        et: "Samsung Galaxy Tab",
      },
      {
        en: "Xiaomi and Lenovo tablets",
        ru: "Планшеты Xiaomi и Lenovo",
        et: "Xiaomi ja Lenovo tahvelarvutid",
      },
      {
        en: "Book cases with a stand",
        ru: "Чехлы-книжки с подставкой",
        et: "Raamatukujulised ümbrised alusega",
      },
      {
        en: "Tempered glass for tablets",
        ru: "Закалённое стекло для планшетов",
        et: "Karastatud klaas tahvelarvutitele",
      },
    ],
  },
  {
    slug: "car-holders",
    name: { en: "Car holders", ru: "Автодержатели", et: "Autohoidikud" },
    image: "/images/categories/car-holders.webp",
    items: [
      {
        en: "Magnetic holders (MagSafe)",
        ru: "Магнитные держатели (MagSafe)",
        et: "Magnethoidikud (MagSafe)",
      },
      {
        en: "Air vent holders",
        ru: "Держатели на решётку вентиляции",
        et: "Ventilatsiooniava hoidikud",
      },
      {
        en: "Dashboard and windshield holders",
        ru: "Держатели на панель и лобовое стекло",
        et: "Armatuurlaua ja tuuleklaasi hoidikud",
      },
      {
        en: "Holders with wireless charging",
        ru: "Держатели с беспроводной зарядкой",
        et: "Juhtmevaba laadimisega hoidikud",
      },
    ],
  },
  {
    slug: "laptop-bags",
    name: {
      en: "Laptop bags",
      ru: "Сумки для ноутбуков",
      et: "Sülearvutikotid",
    },
    image: "/images/categories/laptop-bags.webp",
    items: [
      {
        en: 'Sizes from 13" to 17"',
        ru: 'Размеры от 13" до 17"',
        et: 'Suurused 13" kuni 17"',
      },
      {
        en: "Sleeves and bags with a shoulder strap",
        ru: "Чехлы и сумки с плечевым ремнём",
        et: "Ümbrised ja õlarihmaga kotid",
      },
      {
        en: "Men's and women's designs",
        ru: "Мужские и женские модели",
        et: "Mees- ja naistemudelid",
      },
      {
        en: "Water-resistant materials",
        ru: "Водоотталкивающие материалы",
        et: "Vetthülgavad materjalid",
      },
    ],
  },
  {
    slug: "headphones",
    name: { en: "Headphones", ru: "Наушники", et: "Kõrvaklapid" },
    image: "/images/categories/headphones.webp",
    items: [
      {
        en: "Wireless earbuds",
        ru: "Беспроводные наушники-вкладыши",
        et: "Juhtmevabad nööpkõrvaklapid",
      },
      {
        en: "Over-ear headphones",
        ru: "Полноразмерные наушники",
        et: "Kõrvapealsed kõrvaklapid",
      },
      {
        en: "Wired earphones: 3.5 mm, USB-C and Lightning",
        ru: "Проводные наушники: 3,5 мм, USB-C и Lightning",
        et: "Juhtmega kõrvaklapid: 3,5 mm, USB-C ja Lightning",
      },
    ],
  },
  {
    slug: "charging",
    name: { en: "Charging", ru: "Зарядка", et: "Laadimine" },
    image: "/images/categories/charging.webp",
    items: [
      {
        en: "Fast chargers (USB-C, Power Delivery)",
        ru: "Быстрые зарядные устройства (USB-C, Power Delivery)",
        et: "Kiirlaadijad (USB-C, Power Delivery)",
      },
      {
        en: "Cables: USB-C, Lightning and Micro-USB",
        ru: "Кабели: USB-C, Lightning и Micro-USB",
        et: "Kaablid: USB-C, Lightning ja Micro-USB",
      },
      { en: "Power banks", ru: "Пауэрбанки", et: "Akupangad" },
      {
        en: "Car chargers",
        ru: "Автомобильные зарядные устройства",
        et: "Autolaadijad",
      },
      {
        en: "Wireless chargers",
        ru: "Беспроводные зарядные устройства",
        et: "Juhtmevabad laadijad",
      },
    ],
  },
  {
    slug: "selfie-sticks",
    name: { en: "Selfie sticks", ru: "Селфи-палки", et: "Selfiepulgad" },
    image: "/images/categories/selfie-sticks.webp",
    items: [
      {
        en: "Selfie sticks with a tripod",
        ru: "Селфи-палки со штативом",
        et: "Statiiviga selfiepulgad",
      },
      {
        en: "Bluetooth remote control",
        ru: "Bluetooth-пульт",
        et: "Bluetooth-pult",
      },
      { en: "Ring lights", ru: "Кольцевые лампы", et: "Rõngasvalgustid" },
      {
        en: "Phone tripods",
        ru: "Штативы для телефона",
        et: "Telefonistatiivid",
      },
    ],
  },
];
