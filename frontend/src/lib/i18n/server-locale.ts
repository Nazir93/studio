import { headers } from "next/headers";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n/config";

export function getLocale(): Locale {
  const locale = headers().get("x-locale");
  return isLocale(locale) ? locale : DEFAULT_LOCALE;
}

export function getHtmlLang(locale: Locale = getLocale()): string {
  return locale === "en" ? "en" : "ru";
}

export function getOgLocale(locale: Locale = getLocale()): string {
  return locale === "en" ? "en_US" : "ru_RU";
}
