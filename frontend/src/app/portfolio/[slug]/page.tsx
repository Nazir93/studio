import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/constants";
import { getCaseBySlug, getAllCaseSlugs } from "@/lib/portfolio-data";
import { loadMergedPortfolioCases } from "@/lib/cms-cases";
import {
  isIndexablePortfolioSlug,
  PORTFOLIO_INDEX_ROBOTS,
  PORTFOLIO_NOINDEX_ROBOTS,
} from "@/lib/portfolio-seo";
import { CaseContent } from "./content";

interface Props {
  params: { slug: string };
}

export const dynamicParams = true;

export function generateStaticParams() {
  return getAllCaseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const merged = await loadMergedPortfolioCases();
  const project =
    merged.find((c) => c.slug === params.slug) ?? getCaseBySlug(params.slug);
  if (!project) return {};

  const path = `/portfolio/${project.slug}`;

  return {
    title: `${project.title} — ${project.type}`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title}`,
      description: project.shortDescription,
      type: "article",
      url: `${SITE_URL}${path}`,
    },
    alternates: { canonical: path },
    robots: isIndexablePortfolioSlug(project.slug)
      ? PORTFOLIO_INDEX_ROBOTS
      : PORTFOLIO_NOINDEX_ROBOTS,
  };
}

export default async function CasePage({ params }: Props) {
  const merged = await loadMergedPortfolioCases();
  const project =
    merged.find((c) => c.slug === params.slug) ?? getCaseBySlug(params.slug);
  if (!project) notFound();

  return <CaseContent project={project} />;
}
