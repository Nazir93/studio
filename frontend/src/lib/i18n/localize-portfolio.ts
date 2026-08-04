import type { PortfolioCase } from "@/lib/portfolio-data";
import type { PortfolioCaseText } from "@/lib/i18n/content/portfolio-en";
import { PORTFOLIO_EN_BY_SLUG } from "@/lib/i18n/content/portfolio-en";
import type { Locale } from "@/lib/i18n/config";

export function localizePortfolioCase(caseItem: PortfolioCase, locale: Locale): PortfolioCase {
  if (locale === "ru") return caseItem;
  const tr = PORTFOLIO_EN_BY_SLUG[caseItem.slug];
  if (!tr) return caseItem;

  const { showcasePair: pairTr, ...rest } = tr;
  return {
    ...caseItem,
    ...rest,
    showcasePair: caseItem.showcasePair
      ? {
          ...caseItem.showcasePair,
          ...(pairTr?.label ? { label: pairTr.label } : {}),
        }
      : caseItem.showcasePair,
    resultMetrics: tr.resultMetrics ?? caseItem.resultMetrics,
    imageGallery: tr.imageGallery ?? caseItem.imageGallery,
    techStack: tr.techStack ?? caseItem.techStack,
  };
}

export function localizePortfolioCases(cases: PortfolioCase[], locale: Locale): PortfolioCase[] {
  return cases.map((c) => localizePortfolioCase(c, locale));
}
