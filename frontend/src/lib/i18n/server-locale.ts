import { headers } from "next/headers";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";

/** EN отключён — всегда русский */
export function getLocale(): Locale {
  void headers();
  return DEFAULT_LOCALE;
}

export function getHtmlLang(_locale?: Locale): string {
  return "ru";
}

export function getOgLocale(_locale?: Locale): string {
  return "ru_RU";
}
