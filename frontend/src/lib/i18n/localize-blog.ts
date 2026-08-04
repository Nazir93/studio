import type { Locale } from "@/lib/i18n/config";
import { BLOG_POSTS_EN } from "@/lib/i18n/content/blog-en";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog-data";

export function getBlogPosts(locale: Locale): BlogPost[] {
  return locale === "en" ? BLOG_POSTS_EN : BLOG_POSTS;
}

export function getBlogPostBySlug(slug: string, locale: Locale): BlogPost | undefined {
  return getBlogPosts(locale).find((p) => p.slug === slug);
}
