"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";
import { TerminalWindow } from "@/components/ui/terminal-window";
import { ContactChannelsBar } from "@/components/ui/contact-channels-bar";
import { SITE_BRAND_MARK } from "@/lib/constants";
import { cn } from "@/lib/utils";

type LeadRequestChromeProps = {
  children: ReactNode;
  /** page: ссылка «Главная»; modal: кнопка закрытия */
  mode: "page" | "modal";
  onClose?: () => void;
  titleId?: string;
  className?: string;
};

/**
 * Единый каркас заявки CODE1618: шапка → заголовок → TerminalWindow → каналы.
 * Используется на /brief и в ContactModal.
 */
export function LeadRequestChrome({
  children,
  mode,
  onClose,
  titleId,
  className,
}: LeadRequestChromeProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-3xl flex-col gap-3 overflow-x-hidden px-3 py-4 sm:gap-4 sm:px-5 md:max-w-[52rem] md:px-6 md:py-6",
        className
      )}
      style={{
        paddingTop: "max(1rem, env(safe-area-inset-top))",
      }}
    >
      <header className="flex shrink-0 items-center justify-between gap-2">
        {mode === "page" ? (
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-matrix text-[9px] uppercase tracking-[0.2em] transition-opacity hover:opacity-80 sm:text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            <ArrowLeft size={12} className="shrink-0 opacity-80" aria-hidden />
            Главная
          </Link>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 font-matrix text-[9px] uppercase tracking-[0.2em] transition-opacity hover:opacity-80 sm:text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            <ArrowLeft size={12} className="shrink-0 opacity-80" aria-hidden />
            Закрыть
          </button>
        )}
        <div className="flex items-center gap-2">
          <span
            className="font-matrix text-[9px] uppercase tracking-[0.28em] sm:text-[10px]"
            style={{ color: "var(--text-subtle)" }}
          >
            Заявка
          </span>
          {mode === "modal" ? (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 transition-opacity hover:opacity-80"
              style={{ color: "var(--text-muted)" }}
              aria-label="Закрыть"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          ) : null}
        </div>
      </header>

      <div className="shrink-0">
        <h1
          id={titleId}
          className="font-heading text-base leading-tight tracking-tight sm:text-lg md:text-xl"
          style={{ color: "var(--text)" }}
        >
          Расскажите о задаче
        </h1>
        <p
          className="mt-0.5 line-clamp-2 max-w-xl font-body text-[11px] leading-snug sm:text-[12px]"
          style={{ color: "var(--text-muted)" }}
        >
          Контакты и краткое ТЗ — ответим с уточнениями по срокам и формату.
        </p>
      </div>

      <TerminalWindow
        titleBar={SITE_BRAND_MARK}
        scrollableContent={false}
        className="w-full min-w-0 text-[10px] sm:text-[11px]"
        innerClassName="!flex !flex-col !gap-1 !overflow-x-hidden !overflow-y-visible !p-2 sm:!p-3 md:!p-4"
      >
        <p
          className="mb-1.5 shrink-0 font-mono text-[9px] leading-tight sm:text-[10px]"
          style={{ color: "var(--text-subtle)" }}
        >
          # Тема и комментарий обязательны.
        </p>
        <div className="min-w-0">{children}</div>
      </TerminalWindow>

      <ContactChannelsBar className="shrink-0 scale-[0.92] sm:scale-100" />
    </div>
  );
}
