import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

/**
 * Portfolio listing and demo cases stay crawlable with noindex.
 * Disallow would hide the noindex tag and leave already-found URLs indexed.
 * Own cases (chastdushi, birzha, garant-montazh) are indexable.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/spasibo"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
