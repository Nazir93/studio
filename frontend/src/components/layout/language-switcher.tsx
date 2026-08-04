"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/i18n/locale-context";
import { switchLocalePath } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/config";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, messages } = useLocale();
  const pathname = usePathname();

  const targets: { code: Locale; label: string }[] = [
    { code: "ru", label: messages.locale.ru },
    { code: "en", label: messages.locale.en },
  ];

  return (
    <div
      className={cn("inline-flex items-center gap-0.5 rounded-full border p-0.5", className)}
      style={{ borderColor: "var(--border)" }}
      role="group"
      aria-label={messages.locale.label}
    >
      {targets.map(({ code, label }) => {
        const active = locale === code;
        return (
          <a
            key={code}
            href={switchLocalePath(pathname, code)}
            className={cn(
              "rounded-full px-2.5 py-1 font-matrix text-[9px] uppercase tracking-[0.18em] transition-colors sm:text-[10px]",
              active ? "font-semibold" : "opacity-60 hover:opacity-100"
            )}
            style={{
              backgroundColor: active ? "var(--text)" : "transparent",
              color: active ? "var(--bg)" : "var(--text-muted)",
            }}
            aria-current={active ? "true" : undefined}
          >
            {label}
          </a>
        );
      })}
    </div>
  );
}
