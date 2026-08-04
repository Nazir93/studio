import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";
import { getBlogPosts } from "@/lib/i18n/localize-blog";
import { getMessages } from "@/lib/i18n/messages";
import { BlogPageContent } from "./content";

export function generateMetadata(): Metadata {
  const m = getMessages();
  return {
    title: `Блог — статьи и новости | ${SITE_NAME}`,
    description: m.meta.description,
    alternates: { canonical: "/blog" },
  };
}

export default function BlogPage() {
  return <BlogPageContent posts={getBlogPosts()} />;
}
