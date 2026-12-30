import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteShell } from "@/components/layout/site-shell";
import { ThemeProvider } from "@/lib/theme-context";
import { ModalProvider } from "@/lib/modal-context";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/constants";
import { AnalyticsScripts } from "@/components/seo/analytics";
import { CookieBanner } from "@/components/cookie-banner";
import { BrandMenu } from "@/components/layout/brand-menu";
import { JsonLd } from "@/components/seo/json-ld";
import { LocaleProvider } from "@/lib/i18n/locale-context";
import { getLocale, getHtmlLang } from "@/lib/i18n/server-locale";
import { telegramBootScript } from "@/lib/telegram-boot-script";
import "./globals.css";

/** Unbounded — заголовки героя (как academy .h-big) */
const unboundedHeading = localFont({
  src: [
    { path: "../../public/fonts/unbounded-cyrillic-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/unbounded-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/unbounded-cyrillic-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/unbounded-latin-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/unbounded-cyrillic-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/unbounded-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-main",
  display: "swap",
});

/** AKONY — заголовки героя и акценты (как было) */
const akonyMain = localFont({
  src: [{ path: "../../public/fonts/AKONY.woff2", weight: "400", style: "normal" }],
  variable: "--font-akony",
  display: "swap",
});

/** Body + кейсы — локальный Montserrat (без Google Fonts в Docker build) */
const interBody = localFont({
  src: [
    { path: "../../public/fonts/montserrat-cyrillic-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/montserrat-cyrillic-ext-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/montserrat-latin-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/montserrat-cyrillic-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/montserrat-cyrillic-ext-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/montserrat-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/montserrat-cyrillic-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/montserrat-cyrillic-ext-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/montserrat-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const montserratPortfolio = localFont({
  src: [
    { path: "../../public/fonts/montserrat-cyrillic-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/montserrat-cyrillic-ext-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/montserrat-latin-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/montserrat-cyrillic-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/montserrat-cyrillic-ext-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/montserrat-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/montserrat-cyrillic-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/montserrat-cyrillic-ext-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/montserrat-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
  preload: false,
});

const blackOpsOne = localFont({
  src: [{ path: "../../public/fonts/BlackOpsOne.otf", weight: "400", style: "normal" }],
  variable: "--font-blackops",
  display: "swap",
  preload: false,
});

const metalLord = localFont({
  src: [{ path: "../../public/fonts/MetalLord.otf", weight: "400", style: "normal" }],
  variable: "--font-metallord",
  display: "swap",
  preload: false,
});

const redMolot = localFont({
  src: [{ path: "../../public/fonts/RedMolot.ttf", weight: "400", style: "normal" }],
  variable: "--font-redmolot",
  display: "swap",
  preload: false,
});

const spriteGraffiti = localFont({
  src: [{ path: "../../public/fonts/SpriteGraffiti.woff2", weight: "400", style: "normal" }],
  variable: "--font-graffiti",
  display: "swap",
  preload: false,
});

/** Единая конфигурация viewport — корректно на мобильных, notch, масштабирование */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#fafafa",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: "CODE 1.618 — студия разработки сайтов, лендингов, корпоративных порталов и ИИ-решений.",
  keywords: [
    "CODE 1.618",
    "студия разработки",
    "разработка сайтов",
    "лендинги",
    "корпоративные порталы",
    "ИИ работники",
    "веб-разработка",
  ],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: "Разработка сайтов, лендингов, корпоративных порталов и ИИ-решений.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: SITE_URL,
  },
  applicationName: "CODE 1.618",
  manifest: "/studio/manifest.json",
  appleWebApp: {
    capable: true,
    title: "CODE 1.618",
    statusBarStyle: "default",
  },
  /** Favicon и иконки PWA собраны из `/public/logo.png` */
  icons: {
    icon: [
      { url: "/studio/favicon.ico?v=12", sizes: "48x48", type: "image/x-icon" },
      { url: "/studio/favicon.png?v=12", sizes: "32x32", type: "image/png" },
      { url: "/studio/favicon-16.png?v=12", sizes: "16x16", type: "image/png" },
      { url: "/studio/icon-192.png?v=11", sizes: "192x192", type: "image/png" },
      { url: "/studio/icon-512.png?v=11", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/studio/favicon.ico?v=12",
    apple: [{ url: "/studio/apple-touch-icon.png?v=11", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = getLocale();

  return (
    <html
      lang={getHtmlLang(locale)}
      data-theme="light"
      suppressHydrationWarning
      className={`${unboundedHeading.variable} ${akonyMain.variable} ${interBody.variable} ${montserratPortfolio.variable} ${blackOpsOne.variable} ${metalLord.variable} ${redMolot.variable} ${spriteGraffiti.variable}`}
    >
      <head>
        <link rel="icon" href="/studio/favicon.ico?v=12" sizes="any" />
        <link rel="icon" href="/studio/favicon.png?v=12" type="image/png" sizes="32x32" />
        <link rel="icon" href="/studio/favicon-16.png?v=12" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/studio/apple-touch-icon.png?v=11" />
        <link rel="manifest" href="/studio/manifest.json" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(navigator.serviceWorker){navigator.serviceWorker.register('/studio/sw.js',{scope:'/studio/'}).catch(function(){});}",
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=document.documentElement;r.setAttribute('data-theme','light');r.style.colorScheme='light';r.style.background='#fafafa';localStorage.setItem('code1618-theme','light');localStorage.setItem('ah_theme','light');document.cookie='ah_theme=light;path=/;max-age=31536000;samesite=lax';}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: telegramBootScript("/studio/telegram-web-app.js"),
          }}
        />
        <meta name="format-detection" content="telephone=no" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <JsonLd />
      </head>
      <body className="font-body font-normal normal-case antialiased theme-bg theme-text transition-colors duration-500">
        <LocaleProvider locale={locale}>
          <ThemeProvider>
            <ModalProvider>
              <BrandMenu />
              <SiteShell>{children}</SiteShell>
            </ModalProvider>
          </ThemeProvider>
          <CookieBanner />
        </LocaleProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}
