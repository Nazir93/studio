import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { getAllBlogSlugs } from "@/lib/blog-data";
import { getBlogPostBySlug } from "@/lib/i18n/localize-blog";
import { getLocale } from "@/lib/i18n/server-locale";
import { BlogArticle } from "@/components/blog/blog-article";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const locale = getLocale();
  const post = getBlogPostBySlug(params.slug, locale);
  if (!post) return { title: locale === "en" ? "Not found" : "Не найдено" };
  const path = locale === "en" ? `/en/blog/${post.slug}` : `/blog/${post.slug}`;
  return {
    title: `${post.title} | ${locale === "en" ? "Blog" : "Блог"} ${SITE_NAME}`,
    description: post.excerpt,
    alternates: { canonical: path },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `${SITE_URL}${path}`,
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const locale = getLocale();
  const post = getBlogPostBySlug(params.slug, locale);
  if (!post) notFound();
  return <BlogArticle post={post} />;
}
