"use client";

import { useEffect, useState, useMemo } from "react";
import { FONT_UI_MONO_NAV } from "@/lib/ui-typography";
import { usePathname, getLocalizedHref } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import { useLocale, useMessages } from "@/lib/i18n/locale-context";

const NAV_HREFS = ["/", "/services", "/portfolio", "/contacts"] as const;

const NAV_ICONS = [
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="pointer-events-none h-5 w-5 shrink-0">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="pointer-events-none h-5 w-5 shrink-0">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="pointer-events-none h-5 w-5 shrink-0">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="pointer-events-none h-5 w-5 shrink-0">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const nav = useMessages().nav;
  const navLabels = useMemo(
    () => [nav.home, nav.services, nav.portfolio, nav.contacts],
    [nav]
  );
  const navItems = useMemo(
    () =>
      NAV_HREFS.map((href, i) => ({
        href,
        label: navLabels[i],
        icon: NAV_ICONS[i],
      })),
    [navLabels]
  );
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "0px 0px 48px 0px" }
    );
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <nav
      className={cn(
        "mobile-bottom-nav-shell fixed bottom-0 left-0 right-0 z-50 border-t safe-bottom lg:hidden",
        "transition-[transform,opacity] duration-300 ease-out",
        footerVisible && "pointer-events-none translate-y-full opacity-0"
      )}
      style={{ borderColor: "var(--border)" }}
      aria-hidden={footerVisible}
    >
      <div className="flex items-stretch justify-around">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <a
              key={item.href}
              href={getLocalizedHref(item.href, locale)}
              className="relative z-10 flex min-h-[48px] min-w-0 flex-1 touch-manipulation flex-col items-center justify-center gap-0.5 px-1 py-2 transition-colors duration-200 sm:min-h-[52px]"
              style={{
                color: isActive ? "var(--accent)" : "var(--text-muted)",
              }}
            >
              {item.icon}
              <span className={`${FONT_UI_MONO_NAV} w-full truncate text-center tracking-[0.14em]`}>
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
