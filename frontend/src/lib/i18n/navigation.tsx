"use client";

import NextLink from "next/link";
import { usePathname as useNextPathname, useRouter as useNextRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { localizePath, stripLocalePrefix, type Locale } from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/locale-context";
import { withBasePath } from "@/lib/base-path";

export function usePathname() {
  const pathname = useNextPathname();
  return stripLocalePrefix(pathname).pathname;
}

export function useRouter() {
  const router = useNextRouter();
  const { locale } = useLocale();

  return {
    ...router,
    push(href: string, options?: Parameters<typeof router.push>[1]) {
      return router.push(localizePath(href, locale), options);
    },
    replace(href: string, options?: Parameters<typeof router.replace>[1]) {
      return router.replace(localizePath(href, locale), options);
    },
  };
}

type LinkProps = ComponentProps<typeof NextLink>;

export function Link({ href, ...props }: LinkProps) {
  const { locale } = useLocale();
  const resolved =
    typeof href === "string"
      ? localizePath(href, locale)
      : { ...href, pathname: localizePath(href.pathname ?? "/", locale) };

  return <NextLink href={resolved} {...props} />;
}

/** For plain `<a>` (not next/link): includes basePath. External URLs pass through. */
export function getLocalizedHref(href: string, locale: Locale): string {
  if (/^https?:\/\//i.test(href) || href.startsWith("//")) return href;
  return withBasePath(localizePath(href, locale));
}

export function switchLocalePath(currentPath: string, target: Locale): string {
  const { pathname } = stripLocalePrefix(currentPath);
  return localizePath(pathname, target);
}
