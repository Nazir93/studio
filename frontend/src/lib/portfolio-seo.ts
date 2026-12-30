/**
 * First three cases on /portfolio (newest first) are the studio's own work
 * and may be indexed. Every other case stays closed to search engines.
 */
export const INDEXABLE_PORTFOLIO_SLUGS = [
  "chastdushi",
  "birzha",
  "garant-montazh",
] as const;

const INDEXABLE = new Set<string>(INDEXABLE_PORTFOLIO_SLUGS);

export function isIndexablePortfolioSlug(slug: string): boolean {
  return INDEXABLE.has(slug);
}

export function portfolioSlugFromPath(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  const match = path.match(/^(?:\/studio)?\/portfolio\/([^/]+)$/);
  return match?.[1] ?? null;
}

export function isPortfolioListingPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path === "/portfolio" || path === "/studio/portfolio";
}

export function shouldNoindexPortfolioPath(pathname: string): boolean {
  if (isPortfolioListingPath(pathname)) return true;
  const slug = portfolioSlugFromPath(pathname);
  if (!slug) return false;
  return !isIndexablePortfolioSlug(slug);
}

export const PORTFOLIO_NOINDEX_ROBOTS = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
    nosnippet: true,
  },
} as const;

export const PORTFOLIO_INDEX_ROBOTS = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
  },
} as const;
