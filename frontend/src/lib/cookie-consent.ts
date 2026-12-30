/** Shared with the academy on the same origin. */
export const COOKIE_CONSENT_KEY = "code1618-cookie-consent";
export const COOKIE_CONSENT_AT_KEY = "code1618-cookie-consent-at";
export const COOKIE_CONSENT_EVENT = "code1618-consent";
const COOKIE_CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export type CookieConsent = "necessary" | "all";

export function readCookieConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (raw !== "all" && raw !== "necessary") return null;
    const at = Number(localStorage.getItem(COOKIE_CONSENT_AT_KEY));
    if (!Number.isFinite(at) || Date.now() - at > COOKIE_CONSENT_MAX_AGE_MS) {
      localStorage.removeItem(COOKIE_CONSENT_KEY);
      localStorage.removeItem(COOKIE_CONSENT_AT_KEY);
      return null;
    }
    return raw;
  } catch {
    return null;
  }
}

export function writeCookieConsent(value: CookieConsent) {
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, value);
    localStorage.setItem(COOKIE_CONSENT_AT_KEY, String(Date.now()));
  } catch {
    /* private mode */
  }
  window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
}

export function clearCookieConsent() {
  try {
    localStorage.removeItem(COOKIE_CONSENT_KEY);
    localStorage.removeItem(COOKIE_CONSENT_AT_KEY);
  } catch {
    /* private mode */
  }
  window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
}

export function analyticsAllowed(): boolean {
  return readCookieConsent() === "all";
}
