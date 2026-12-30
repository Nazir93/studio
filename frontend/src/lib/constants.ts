export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "CODE 1.618";
/** Читаемое написание бренда (как в домене code1618) */
export const SITE_BRAND_MARK = "CODE 1.618";
export const SITE_TAGLINE = "Студия разработки";
export const CITY = process.env.NEXT_PUBLIC_CITY || "";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://code1618.net/studio"
    : "http://localhost:3002/studio");
/** Домен для подписей в футере / политике (без протокола) */
export const SITE_DOMAIN = "code1618.net";
/** Академия CODE 1.618 — переход из студии (корень того же домена) */
export const ACADEMY_URL =
  process.env.NEXT_PUBLIC_ACADEMY_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://code1618.net"
    : "http://127.0.0.1:3000");
export const EXCHANGE_URL =
  process.env.NEXT_PUBLIC_EXCHANGE_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://code1618.net/work"
    : "http://localhost:3200");
export const MARKETPLACE_URL =
  process.env.NEXT_PUBLIC_MARKETPLACE_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://code1618.net/market"
    : "http://localhost:3100");

export const PHONE = "+7 917 704-18-93";
export const PHONE_RAW = "+79177041893";
export const EMAIL = "webaslanov@gmail.com";
export const ADDRESS = "";
export const WORKING_HOURS = "";

export const COMPANY = {
  fullName: "CODE 1.618",
  shortName: "CODE 1.618",
  inn: "",
  ogrnip: "",
  postalAddress: "",
  bank: {
    name: "",
    account: "",
    corrAccount: "",
    bic: "",
  },
};

export const SOCIAL_LINKS = {
  telegram: "https://t.me/academy_ii",
  telegramPersonal: "https://t.me/code_1618",
  vk: "https://vk.ru/club232438401",
  dzen: "https://dzen.ru/id/68b76ee752fbfd6b1618c470",
  vc: "https://vc.ru/id6220736",
  habr: "https://habr.com/ru/users/code1618/",
  dtf: "https://dtf.ru/id3584215",
  teletype: "https://teletype.in/@code1618",
  devto: "https://dev.to/code1618",
  hashnode: "https://code1618.hashnode.dev",
  /** WhatsApp: тот же номер, что и PHONE_RAW */
  whatsapp: "https://wa.me/79177041893",
  /** MAX (мессенджер) */
  max: "https://max.ru/u/f9LHodD0cOKXWSiERxwblhr1182uhvERfxKmce6N29hUgAgc79b6PhoMvLg",
};

export const PUBLIC_CONTACTS = [
  { label: "Telegram-канал", href: SOCIAL_LINKS.telegram, icon: "telegram" },
  { label: "Telegram", href: SOCIAL_LINKS.telegramPersonal, icon: "telegram" },
  { label: "ВКонтакте", href: SOCIAL_LINKS.vk, icon: "vk" },
  { label: "Яндекс Дзен", href: SOCIAL_LINKS.dzen, icon: "dzen" },
  { label: "VC.ru", href: SOCIAL_LINKS.vc, icon: "vc" },
  { label: "Хабр", href: SOCIAL_LINKS.habr, icon: "habr" },
  { label: "DTF", href: SOCIAL_LINKS.dtf, icon: "dtf" },
  { label: "Teletype", href: SOCIAL_LINKS.teletype, icon: "teletype" },
  { label: "DEV.to", href: SOCIAL_LINKS.devto, icon: "devto" },
  { label: "Hashnode", href: SOCIAL_LINKS.hashnode, icon: "hashnode" },
] as const;

export const SERVICES = [
  {
    id: "ai-automation",
    slug: "/services/ai-automation",
    title: "ИИ и автоматизация",
    shortDescription:
      "Monday.com, процессы, AI-сотрудники и RPA: меньше рутины в маркетинге, продажах и операционке.",
    icon: "zap" as const,
    coverImage: null as string | null,
    videoUrl: null as string | null,
  },
  {
    id: "testing",
    slug: "/services/testing",
    title: "Тестирование",
    shortDescription:
      "Сайты, приложения, ПО, API. Ручное и автоматизированное QA, проверка работ подрядчиков.",
    icon: "shield" as const,
    coverImage: null as string | null,
    videoUrl: null as string | null,
  },
  {
    id: "personal-cabinet",
    slug: "/services/personal-cabinet",
    title: "Личные кабинеты",
    shortDescription:
      "Порталы для сотрудников и клиентов: корпоративные сервисы, интеграции, безопасность. Time & material.",
    icon: "home" as const,
    coverImage: null as string | null,
    videoUrl: null as string | null,
  },
  {
    id: "preproject-research",
    slug: "/services/preproject-research",
    title: "Предпроектное исследование",
    shortDescription:
      "Discovery и нулевой спринт: воркшопы, анализ рынка, прототип в Figma, ТЗ и дорожная карта до старта разработки.",
    icon: "zap" as const,
    coverImage: null as string | null,
    videoUrl: null as string | null,
  },
  {
    id: "ux-ui-design",
    slug: "/services/ux-ui-design",
    title: "UX/UI-дизайн",
    shortDescription:
      "Интерфейсы сайтов и приложений: исследования, прототипы, UI-киты и дизайн-системы в Figma.",
    icon: "network" as const,
    coverImage: null as string | null,
    videoUrl: null as string | null,
  },
  {
    id: "development",
    slug: "/services/development",
    title: "Разработка",
    shortDescription:
      "Frontend, Backend, iOS, Android, API. Приложения и веб-сервисы на заказ со множеством интеграций.",
    icon: "code" as const,
    coverImage: null as string | null,
    videoUrl: null as string | null,
  },
  {
    id: "smart-contracts",
    slug: "/services/smart-contracts",
    title: "Смарт-контракты",
    shortDescription:
      "Solidity, тесты и аудит логики, деплой в EVM-сети, связка с фронтом и безопасные обновления.",
    icon: "fileCode" as const,
    coverImage: null as string | null,
    videoUrl: null as string | null,
  },
  {
    id: "outstaff",
    slug: "/services/outstaff",
    title: "Аутстаф",
    shortDescription:
      "Разработчики, дизайнеры, аналитики, тестеры. Усилим вашу команду или соберём с нуля.",
    icon: "users" as const,
    coverImage: null as string | null,
    videoUrl: null as string | null,
  },
  {
    id: "advertising",
    slug: "/services/advertising",
    title: "Реклама и продвижение",
    /** Короткий заголовок в сетке /services — полное название на главной и в шапке раздела */
    listTitle: "Реклама",
    shortDescription:
      "Таргет, контекст, SEO, SMM — заявки и сквозная аналитика по каналам.",
    icon: "megaphone" as const,
    coverImage: null as string | null,
    videoUrl: null as string | null,
  },
];

export const STATS = [
  { value: 7, label: "лет в разработке", suffix: "+" },
  { value: 45, label: "проектов реализовано", suffix: "+" },
  { value: 12, label: "специалистов в команде", suffix: "" },
  { value: 60, label: "дней гарантии на софт", suffix: "" },
] as const;
