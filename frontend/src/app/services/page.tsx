import type { Metadata } from "next";
import { ServicesPageContent } from "./content";

export const metadata: Metadata = {
  title: `Услуги`,
  description:
    "ИИ и автоматизация, тестирование, личные кабинеты, предпроектные исследования, UX/UI, разработка, аутстаф, реклама и продвижение — полный цикл под ключ.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
