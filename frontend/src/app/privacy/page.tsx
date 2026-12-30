import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";
import { PRIVACY_SECTIONS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Как CODE 1.618 обрабатывает персональные данные на сайте студии и академии.",
};

export default function PrivacyPage() {
  return (
    <LegalDoc
      title="Политика конфиденциальности"
      lead="Какие данные получает студия и академия, зачем они нужны и как ими распорядиться."
      sections={PRIVACY_SECTIONS}
      current="/privacy"
    />
  );
}
