import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import type { NavItem, NavSection } from "@/lib/nav-config";
import { PORTFOLIO_SECTORS } from "@/lib/portfolio-sectors";

export function getHeaderTopLinks(locale: Locale): NavItem[] {
  const n = getMessages(locale).nav;
  return [
    { href: "/portfolio", label: n.portfolio },
    { href: "/services", label: n.services },
    { href: "/services/ai-automation", label: n.aiAutomation },
    { href: "/blog", label: n.blog },
    { href: "/contacts", label: n.contacts },
  ];
}

export function getNavSections(locale: Locale): NavSection[] {
  const n = getMessages(locale).nav;
  const sectors = getMessages(locale).sectors;
  return [
    {
      label: n.portfolio,
      items: [
        { href: "/portfolio", label: n.all },
        ...PORTFOLIO_SECTORS.map((s) => ({
          href: `/portfolio?sector=${s.id}`,
          label: sectors[s.id],
        })),
      ],
    },
    {
      label: n.services,
      items: [
        { href: "/services", label: n.allServices },
        { href: "/services/development", label: n.devSoftware },
        { href: "/services/smart-contracts", label: n.smartContracts },
        { href: "/services/ux-ui-design", label: n.uxUi },
        { href: "/services/preproject-research", label: n.discovery },
        { href: "/services/testing", label: n.testing },
        { href: "/services/personal-cabinet", label: n.personalCabinet },
        { href: "/services/outstaff", label: n.outstaff },
      ],
    },
    {
      label: n.aiAutomation,
      items: [
        { href: "/services/ai-automation", label: n.monday },
        { href: "/services/ai-automation#ai-workers", label: n.aiWorkers },
      ],
    },
    {
      label: n.blog,
      items: [{ href: "/blog", label: n.blogStudio }],
    },
    {
      label: locale === "en" ? "Contact" : "Связь",
      items: [
        { href: "/contacts", label: n.contacts },
        { href: "/brief?source=nav", label: n.discuss },
      ],
    },
  ];
}

export function getPortfolioSectorLabels(locale: Locale) {
  return getMessages(locale).sectors;
}
