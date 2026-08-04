import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";
import { getBlogPosts } from "@/lib/i18n/localize-blog";
import { getLocale } from "@/lib/i18n/server-locale";
import { getMessages } from "@/lib/i18n/messages";
import { BlogPageContent } from "./content";

export function generateMetadata(): Metadata {
  const locale = getLocale();
  const m = getMessages(locale);
  return {
    title: locale === "en" ? `Blog — articles & news | ${SITE_NAME}` : `Блог — статьи и новости | ${SITE_NAME}`,
    description: m.meta.description,
    alternates: { canonical: locale === "en" ? "/en/blog" : "/blog" },
  };
}

export default function BlogPage() {
  const locale = getLocale();
  return <BlogPageContent posts={getBlogPosts(locale)} />;
}
