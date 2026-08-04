import type { PortfolioCase } from "@/lib/portfolio-data";
import type { Locale } from "@/lib/i18n/config";

export function localizePortfolioCase(caseItem: PortfolioCase, _locale?: Locale): PortfolioCase {
  return caseItem;
}

export function localizePortfolioCases(cases: PortfolioCase[], _locale?: Locale): PortfolioCase[] {
  return cases;
}
