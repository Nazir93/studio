import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { loadStudioBlogPosts } from "@/lib/cms-blog";
import { getMessages } from "@/lib/i18n/messages";
import { BlogPageContent } from "./content";

const BLOG_PAGE_SIZE = 6;

function parsePage(raw: string | string[] | undefined): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value || !/^\d+$/.test(value)) return 1;
  const page = Number(value);
  return page >= 1 ? page : 1;
}

export function generateMetadata({
  searchParams,
}: {
  searchParams: { page?: string | string[] };
}): Metadata {
  const m = getMessages();
  const page = parsePage(searchParams.page);
  return {
    title: page > 1 ? `Блог — страница ${page}` : `Блог — статьи и новости`,
    description: m.meta.description,
    alternates: { canonical: page > 1 ? `/blog?page=${page}` : "/blog" },
  };
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { page?: string | string[] };
}) {
  const posts = await loadStudioBlogPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / BLOG_PAGE_SIZE));
  const requested = parsePage(searchParams.page);
  if (requested > totalPages) redirect(totalPages <= 1 ? "/blog" : `/blog?page=${totalPages}`);
  const start = (requested - 1) * BLOG_PAGE_SIZE;
  return (
    <BlogPageContent
      posts={posts.slice(start, start + BLOG_PAGE_SIZE)}
      page={requested}
      totalPages={totalPages}
      startIndex={start}
    />
  );
}
