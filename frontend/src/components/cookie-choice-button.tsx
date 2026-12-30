"use client";

import { clearCookieConsent } from "@/lib/cookie-consent";

export function CookieChoiceButton() {
  return (
    <button type="button" className="studio-legal-choice" onClick={() => clearCookieConsent()}>
      Изменить выбор по cookie
    </button>
  );
}
