import type { Locale } from "@/lib/i18n/config";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog-data";

export function getBlogPosts(_locale?: Locale): BlogPost[] {
  return BLOG_POSTS;
}

export function getBlogPostBySlug(slug: string, _locale?: Locale): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
