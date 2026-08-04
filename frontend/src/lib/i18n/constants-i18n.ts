import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages/types";
import { getMessages } from "@/lib/i18n/messages";
import { SERVICES } from "@/lib/constants";

type ServiceId = keyof Messages["services"]["byId"];

export function getLocalizedServices(locale: Locale) {
  const byId = getMessages(locale).services.byId;
  return SERVICES.map((service) => {
    const tr = byId[service.id as ServiceId];
    return {
      ...service,
      title: tr?.title ?? service.title,
      listTitle:
        (tr && "listTitle" in tr && tr.listTitle) || tr?.title || service.title,
      shortDescription: tr?.shortDescription ?? service.shortDescription,
    };
  });
}

export function getLocalizedStats(locale: Locale) {
  return getMessages(locale).stats;
}

export function getSiteTagline(locale: Locale) {
  return getMessages(locale).meta.tagline;
}
