import {
  ACADEMY_URL,
  EXCHANGE_URL,
  MARKETPLACE_URL,
} from "@/lib/constants";
import { withBasePath } from "@/lib/base-path";

const ACADEMY_HREF =
  process.env.NEXT_PUBLIC_ACADEMY_URL?.trim() ||
  (process.env.NODE_ENV === "production" ? ACADEMY_URL : "http://127.0.0.1:3000");

const HUB_HREF =
  process.env.NEXT_PUBLIC_HUB_URL?.trim() ||
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:3300");

const LINKS = [
  { id: "academy", label: "Академия", href: ACADEMY_HREF },
  { id: "studio", label: "Студия", href: withBasePath("/") },
  { id: "exchange", label: "Биржа · тестовый режим", href: EXCHANGE_URL },
  { id: "market", label: "Маркетплейс · тестовый режим", href: MARKETPLACE_URL },
] as const;

export function BrandMenu() {
  return (
    <nav aria-label="Продукты CODE 1.618" className="brand-menu">
      {HUB_HREF ? (
        <a className="brand-menu-mark" href={HUB_HREF} aria-label="Хаб CODE 1.618">
          CODE 1.618
        </a>
      ) : (
        <span className="brand-menu-mark">CODE 1.618</span>
      )}
      <div className="brand-menu-links">
      {LINKS.map((item) => {
        const active = item.id === "studio";
        return (
          <a
            key={item.id}
            href={item.href}
            className={active ? "is-active" : undefined}
            aria-current={active ? "page" : undefined}
          >
            {item.label}
          </a>
        );
      })}
      </div>
    </nav>
  );
}
