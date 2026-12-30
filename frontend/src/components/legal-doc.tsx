import { EMAIL, PHONE, PHONE_RAW, SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";
import { withBasePath } from "@/lib/base-path";
import { CookieChoiceButton } from "@/components/cookie-choice-button";

export const LEGAL_UPDATED = "23 декабря 2026";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

const LINKS = [
  { href: "/privacy", label: "Конфиденциальность" },
  { href: "/cookies", label: "Cookie" },
  { href: "/consent", label: "Согласие" },
] as const;

export function LegalDoc({
  title,
  lead,
  sections,
  current,
  showCookieChoice = false,
}: {
  title: string;
  lead: string;
  sections: LegalSection[];
  current: "/privacy" | "/cookies" | "/consent";
  showCookieChoice?: boolean;
}) {
  return (
    <article className="studio-legal">
      <p className="studio-legal-kicker">{SITE_NAME}</p>
      <h1>{title}</h1>
      <p className="studio-legal-lead">{lead}</p>
      <p className="studio-legal-date">Редакция от {LEGAL_UPDATED}</p>

      <nav className="studio-legal-nav" aria-label="Документы">
        {LINKS.map((item) => (
          <a
            key={item.href}
            href={withBasePath(item.href)}
            className={item.href === current ? "is-current" : undefined}
            aria-current={item.href === current ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {section.items ? (
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      {showCookieChoice ? <CookieChoiceButton /> : null}

      <section>
        <h2>Контакты по данным</h2>
        <p>
          {SITE_NAME}. Почта <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, телефон{" "}
          <a href={`tel:${PHONE_RAW}`}>{PHONE}</a>, Telegram{" "}
          <a href={SOCIAL_LINKS.telegramPersonal} target="_blank" rel="noopener noreferrer">
            @code_1618
          </a>
          .
        </p>
      </section>
    </article>
  );
}
