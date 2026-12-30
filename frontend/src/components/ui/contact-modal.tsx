"use client";

import { useEffect, useId } from "react";
import { useModal } from "@/lib/modal-context";
import { LeadRequestChrome } from "@/components/forms/lead-request-chrome";
import { LeadBriefForm } from "@/components/forms/lead-brief-form";

export function ContactModal() {
  const { isOpen, closeModal, leadSourceHint } = useModal();
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-stretch justify-center overflow-y-auto overscroll-contain sm:items-start sm:py-6"
      role="presentation"
    >
      <button
        type="button"
        className="fixed inset-0 bg-[color-mix(in_srgb,var(--bg)_55%,black)] backdrop-blur-[6px]"
        aria-label="Закрыть форму"
        onClick={closeModal}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-[101] w-full max-w-3xl bg-[var(--bg)] sm:my-auto sm:max-w-[52rem] sm:rounded-2xl sm:border sm:shadow-2xl"
        style={{ borderColor: "var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <LeadRequestChrome mode="modal" onClose={closeModal} titleId={titleId}>
          <LeadBriefForm
            sourceHint={leadSourceHint}
            onSuccess={closeModal}
            variant="page"
          />
        </LeadRequestChrome>
      </div>
    </div>
  );
}
