"use client";

import { useEffect, useState } from "react";
import { getLocalizedHref } from "@/lib/i18n/navigation";
import { useLocale } from "@/lib/i18n/locale-context";
import {
  COOKIE_CONSENT_EVENT,
  readCookieConsent,
  writeCookieConsent,
  type CookieConsent,
} from "@/lib/cookie-consent";

export function CookieBanner() {
  const { locale } = useLocale();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => setOpen(readCookieConsent() == null);
    sync();
    setReady(true);
    window.addEventListener(COOKIE_CONSENT_EVENT, sync);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, sync);
  }, []);

  if (!ready || !open) return null;

  function choose(value: CookieConsent) {
    writeCookieConsent(value);
    setOpen(false);
  }

  return (
    <div className="studio-cookie" role="dialog" aria-labelledby="studio-cookie-title" aria-live="polite">
      <p id="studio-cookie-title" className="studio-cookie-title">
        Cookie
      </p>
      <p className="studio-cookie-text">
        Необходимые cookie держат тему и оформление. Аналитика включается только если
        принять все.{" "}
        <a href={getLocalizedHref("/cookies", locale)}>Подробнее</a>
        {" · "}
        <a href={getLocalizedHref("/privacy", locale)}>Политика</a>
      </p>
      <div className="studio-cookie-actions">
        <button type="button" className="studio-cookie-primary" onClick={() => choose("all")}>
          Принять все
        </button>
        <button type="button" className="studio-cookie-secondary" onClick={() => choose("necessary")}>
          Только необходимые
        </button>
      </div>
    </div>
  );
}
