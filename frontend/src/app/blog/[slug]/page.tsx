import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/constants";
import { getAllBlogSlugs } from "@/lib/blog-data";
import { loadStudioBlogPost } from "@/lib/cms-blog";
import { BlogArticle } from "@/components/blog/blog-article";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await loadStudioBlogPost(params.slug);
  if (!post) return { title: "Не найдено" };
  const path = `/blog/${post.slug}`;
  return {
    title: `${post.title} | Блог`,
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

export default async function BlogPostPage({ params }: Props) {
  const post = await loadStudioBlogPost(params.slug);
  if (!post) notFound();
  return <BlogArticle post={post} />;
}
