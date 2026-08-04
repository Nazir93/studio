export const LOCALES = ["ru"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ru";
export const LOCALE_COOKIE = "code1618-locale";

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "ru";
}

/** Локализованные пути: EN отключён — всегда русские URL */
export function localizePath(path: string, _locale?: Locale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "" ? "/" : normalized;
}

export function stripLocalePrefix(pathname: string): { locale: Locale; pathname: string } {
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const stripped = pathname.replace(/^\/en/, "") || "/";
    return { locale: DEFAULT_LOCALE, pathname: stripped };
  }
  return { locale: DEFAULT_LOCALE, pathname: pathname || "/" };
}
