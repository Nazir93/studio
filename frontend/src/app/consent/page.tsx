import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";
import { CONSENT_SECTIONS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Согласие на обработку данных",
  description: "Согласие на обработку персональных данных при заявке в CODE 1.618.",
};

export default function ConsentPage() {
  return (
    <LegalDoc
      title="Согласие на обработку данных"
      lead="Текст согласия, которое вы даёте, когда отправляете бриф или заявку."
      sections={CONSENT_SECTIONS}
      current="/consent"
    />
  );
}
