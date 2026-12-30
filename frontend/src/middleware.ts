import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE } from "@/lib/i18n/config";
import { shouldNoindexPortfolioPath } from "@/lib/portfolio-seo";

function stripEnPrefix(pathname: string): string | null {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3) || "/";
  return null;
}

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

  const withoutEn = stripEnPrefix(pathname);
  if (withoutEn !== null) {
    const url = request.nextUrl.clone();
    url.pathname = withoutEn;
    if (url.protocol === "https:" && (url.hostname === "localhost" || url.hostname === "127.0.0.1")) {
      url.protocol = "http:";
    }
    const response = NextResponse.redirect(url, 308);
    response.cookies.set(LOCALE_COOKIE, DEFAULT_LOCALE, { path: "/", sameSite: "lax" });
    return response;
  }

  const response = NextResponse.next();
  response.headers.set("x-locale", DEFAULT_LOCALE);
  response.cookies.set(LOCALE_COOKIE, DEFAULT_LOCALE, { path: "/", sameSite: "lax" });

  // Demo / mock cases stay out of search; the three own projects may be indexed.
  if (shouldNoindexPortfolioPath(pathname)) {
    response.headers.set(
      "X-Robots-Tag",
      "noindex, nofollow, noarchive, nosnippet, noimageindex",
    );
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
