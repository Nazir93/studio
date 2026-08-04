import type { Locale } from "@/lib/i18n/config";
import { enMessages } from "@/lib/i18n/messages/en";
import { ruMessages } from "@/lib/i18n/messages/ru";
import type { Messages } from "@/lib/i18n/messages/types";

export type { Messages };

export function getMessages(locale: Locale): Messages {
  return (locale === "en" ? enMessages : ruMessages) as Messages;
}
