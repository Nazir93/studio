import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";
import { COOKIE_SECTIONS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Cookie",
  description: "Какие cookie использует CODE 1.618 и как изменить выбор.",
};

export default function CookiesPage() {
  return (
    <LegalDoc
      title="Cookie"
      lead="Необходимые cookie работают сразу. Аналитика включается только после согласия."
      sections={COOKIE_SECTIONS}
      current="/cookies"
      showCookieChoice
    />
  );
}
