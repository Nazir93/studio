"use client";

import { useCallback, useEffect, useMemo, useState, type MouseEvent } from "react";
import { FONT_UI_MONO_NAV } from "@/lib/ui-typography";
import { Link, usePathname, useRouter } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import { useLocale, useMessages } from "@/lib/i18n/locale-context";
import { LiquidGlassFilter, useLiquidRefraction } from "@/components/liquid-glass";

type NavItem = {
  id: string;
  href: string;
  label: string;
  icon: React.ReactNode;
  match: (pathname: string) => boolean;
};

const ICON = "pointer-events-none h-5 w-5 shrink-0";

const ICONS = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={ICON} aria-hidden>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  cases: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={ICON} aria-hidden>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  services: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={ICON} aria-hidden>
      <path d="M4 7h16M4 12h10M4 17h13" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={ICON} aria-hidden>
      <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" />
      <path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15z" />
    </svg>
  ),
  contacts: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={ICON} aria-hidden>
      <path d="M4 6h16v12H4z" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  ),
};

function useDockCollapseOnScroll(threshold = 8) {
  const [collapsed, setCollapsed] = useState(false);

  const expand = useCallback(() => {
    setCollapsed(false);
  }, []);

  useEffect(() => {
    const last = new WeakMap<EventTarget, number>();
    let raf = 0;
    let pending: boolean | null = null;
    const collapseAfter = Math.max(threshold, 12);
    const expandAfter = Math.max(threshold + 10, 22);

    const commit = (next: boolean) => {
      pending = next;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (pending == null) return;
        const value = pending;
        pending = null;
        setCollapsed(value);
      });
    };

    const onScroll = (e: Event) => {
      const target = e.target;
      const el =
        target === document || target === window
          ? document.scrollingElement
          : (target as Element);
      if (!el || !(el instanceof Element)) return;
      if (el.closest("nav.lg-dock")) return;
      if (el.scrollHeight - el.clientHeight < 40) return;
      const y = el.scrollTop;
      const key = el as EventTarget;
      if (!last.has(key)) last.set(key, y);
      const delta = y - (last.get(key) as number);
      if (y < 24) {
        last.set(key, y);
        commit(false);
        return;
      }
      if (delta >= collapseAfter) {
        last.set(key, y);
        commit(true);
      } else if (delta <= -expandAfter) {
        last.set(key, y);
        commit(false);
      }
    };

    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      cancelAnimationFrame(raf);
    };
  }, [threshold]);

  return { collapsed, expand };
}

/** Studio sections. Product switching stays in the top brand menu. */
export function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const nav = useMessages().nav;
  const { locale } = useLocale();
  const { collapsed, expand } = useDockCollapseOnScroll();
  const refract = useLiquidRefraction();
  const navItems = useMemo<NavItem[]>(
    () => [
      {
        id: "home",
        href: "/",
        label: nav.home,
        icon: ICONS.home,
        match: (path) => path === "/" || path === "",
      },
      {
        id: "cases",
        href: "/portfolio",
        label: nav.portfolio,
        icon: ICONS.cases,
        match: (path) => path === "/portfolio" || path.startsWith("/portfolio/"),
      },
      {
        id: "services",
        href: "/services",
        label: nav.services,
        icon: ICONS.services,
        match: (path) =>
          (path === "/services" || path.startsWith("/services/")) &&
          !path.startsWith("/services/ai-automation"),
      },
      {
        id: "ai",
        href: "/services/ai-automation",
        label: locale === "en" ? "AI" : "ИИ",
        icon: ICONS.ai,
        match: (path) => path.startsWith("/services/ai-automation"),
      },
      {
        id: "contacts",
        href: "/contacts",
        label: nav.contacts,
        icon: ICONS.contacts,
        match: (path) =>
          path === "/contacts" ||
          path.startsWith("/contacts/") ||
          path === "/brief" ||
          path.startsWith("/brief/"),
      },
    ],
    [locale, nav]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const onItemClick = (e: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (!item.match(pathname)) return;
    e.preventDefault();
    if (pathname === item.href) {
      window.scrollTo(0, 0);
      return;
    }
    router.push(item.href, { scroll: true });
  };

  return (
    <nav
      className={cn(
        "lg-dock fixed z-50 lg:hidden",
        refract && "lg-refract",
        collapsed && "is-collapsed"
      )}
      aria-label="Навигация"
      aria-expanded={!collapsed}
    >
      <LiquidGlassFilter />
      <span className="lg-lens" aria-hidden />
      <span className="lg-shine" aria-hidden />
      <button
        type="button"
        className="lg-dock-mark"
        aria-label="Открыть навигацию"
        aria-hidden={!collapsed}
        tabIndex={collapsed ? 0 : -1}
        onClick={expand}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/studio/logo.png?v=11" alt="" width={52} height={52} draggable={false} />
      </button>
      <div
        className="lg-dock-tabs"
        aria-hidden={collapsed || undefined}
        inert={collapsed || undefined}
      >
        <span
          className="lg-dock-indicator"
          aria-hidden
          style={{
            left: `calc(${(Math.max(0, navItems.findIndex((item) => item.match(pathname))) + 0.5) * (100 / navItems.length)}% - 22px)`,
          }}
        />
        {navItems.map((item) => {
          const isActive = item.match(pathname);

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn("lg-dock-item", isActive && "is-active")}
              aria-current={isActive ? "page" : undefined}
              aria-label={item.label}
              title={item.label}
              onClick={(e) => onItemClick(e, item)}
            >
              {item.icon}
              <span className={`${FONT_UI_MONO_NAV} lg-dock-label w-full truncate text-center`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
