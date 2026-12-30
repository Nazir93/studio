import { ACADEMY_URL } from "@/lib/constants";
import type { PortfolioCase } from "@/lib/portfolio-data";
import { PORTFOLIO_CASES } from "@/lib/portfolio-data";
import { isPortfolioSectorId } from "@/lib/portfolio-sectors";

function asCase(raw: unknown): PortfolioCase | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const title = String(o.title ?? "").trim();
  const slug = String(o.slug ?? "").trim();
  if (!title || !slug) return null;
  const body = String(o.heroDescription ?? o.shortDescription ?? "").trim();
  const sectorRaw = String(o.sector ?? "");
  return {
    id: String(o.id ?? slug),
    sector: isPortfolioSectorId(sectorRaw) ? sectorRaw : "web-services",
    slug,
    title,
    tag: String(o.tag ?? "Кейс"),
    industry: String(o.industry ?? ""),
    type: String(o.type ?? "WEB"),
    year: String(o.year ?? ""),
    area: String(o.area ?? ""),
    location: String(o.location ?? ""),
    shortDescription: String(o.shortDescription ?? body).slice(0, 800),
    heroDescription: body,
    features: Array.isArray(o.features) ? o.features.map((x) => String(x)) : [],
    goals: String(o.goals ?? body),
    leftText1: String(o.leftText1 ?? body),
    rightText1: String(o.rightText1 ?? ""),
    leftText2: String(o.leftText2 ?? ""),
    rightText2: String(o.rightText2 ?? ""),
    showcaseLabel1: String(o.showcaseLabel1 ?? o.tag ?? "Кейс"),
    heroImage: String(o.heroImage ?? "") || undefined,
    productionUrl: String(o.productionUrl ?? "") || undefined,
  };
}

export function mergePortfolioWithCms(cms: PortfolioCase[]): PortfolioCase[] {
  const slugs = new Set(cms.map((c) => c.slug));
  const rest = [...PORTFOLIO_CASES]
    .reverse()
    .filter((c) => !slugs.has(c.slug));
  return [...cms, ...rest];
}

export async function fetchAcademyStudioCases(): Promise<PortfolioCase[]> {
  const url = `${ACADEMY_URL.replace(/\/$/, "")}/api/studio/cases`;
  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const json = (await res.json()) as { cases?: unknown };
    if (!Array.isArray(json.cases)) return [];
    return json.cases
      .slice(0, 80)
      .map(asCase)
      .filter((c): c is PortfolioCase => Boolean(c));
  } catch {
    return [];
  }
}

export async function loadMergedPortfolioCases(): Promise<PortfolioCase[]> {
  const cms = await fetchAcademyStudioCases();
  return mergePortfolioWithCms(cms);
}
