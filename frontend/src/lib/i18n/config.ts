export const LOCALES = ["ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ru";
export const LOCALE_COOKIE = "code1618-locale";

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "ru" || value === "en";
}

export function localizePath(path: string, locale: Locale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return normalized === "" ? "/" : normalized;
  if (normalized === "/") return "/en";
  return `/en${normalized}`;
}

export function stripLocalePrefix(pathname: string): { locale: Locale; pathname: string } {
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const stripped = pathname.replace(/^\/en/, "") || "/";
    return { locale: "en", pathname: stripped };
  }
  return { locale: DEFAULT_LOCALE, pathname: pathname || "/" };
}
