import type { Locale } from "@/lib/i18n/config";
import { ruMessages } from "@/lib/i18n/messages/ru";
import type { Messages } from "@/lib/i18n/messages/types";

export type { Messages };

/** EN отключён — всегда русские строки */
export function getMessages(_locale?: Locale): Messages {
  return ruMessages as Messages;
}
