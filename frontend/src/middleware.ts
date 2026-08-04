import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, stripLocalePrefix } from "@/lib/i18n/config";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/videos") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const { locale, pathname: internalPath } = stripLocalePrefix(pathname);

  if (locale === "en" && pathname !== internalPath) {
    const url = request.nextUrl.clone();
    url.pathname = internalPath;
    /**
     * За TLS-прокси (nginx) nextUrl часто https://localhost — rewrite на https
     * к Node на :3000 даёт EPROTO / 500. Внутренний rewrite всегда по http.
     */
    if (url.protocol === "https:" && (url.hostname === "localhost" || url.hostname === "127.0.0.1")) {
      url.protocol = "http:";
    }
    const response = NextResponse.rewrite(url);
    response.cookies.set(LOCALE_COOKIE, "en", { path: "/", sameSite: "lax" });
    response.headers.set("x-locale", "en");
    return response;
  }

  const response = NextResponse.next();
  response.headers.set("x-locale", DEFAULT_LOCALE);
  response.cookies.set(LOCALE_COOKIE, DEFAULT_LOCALE, { path: "/", sameSite: "lax" });
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
