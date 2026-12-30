import { ACADEMY_URL } from "@/lib/constants";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog-data";

function asPost(raw: unknown): BlogPost | null {
  if (!raw || typeof raw !== "object") return null;
  const row = raw as Record<string, unknown>;
  const title = String(row.title ?? "").trim();
  const slug = String(row.slug ?? "").trim();
  if (!title || !slug) return null;
  const sections = Array.isArray(row.sections)
    ? row.sections
        .map((item) => {
          if (!item || typeof item !== "object") return null;
          const section = item as Record<string, unknown>;
          const paragraphs = Array.isArray(section.paragraphs)
            ? section.paragraphs.map((p) => String(p).trim()).filter(Boolean)
            : [];
          if (!paragraphs.length) return null;
          const heading = String(section.heading ?? "").trim();
          return heading ? { heading, paragraphs } : { paragraphs };
        })
        .filter((item): item is BlogPost["sections"][number] => Boolean(item))
    : [];
  return {
    slug,
    title,
    excerpt: String(row.excerpt ?? "").trim(),
    category: String(row.category ?? "Студия").trim() || "Студия",
    date: String(row.date ?? "").trim(),
    readTime: String(row.readTime ?? "").trim() || "4 мин",
    sections: sections.length ? sections : [{ paragraphs: [String(row.excerpt ?? title)] }],
  };
}

export async function loadStudioBlogPosts(): Promise<BlogPost[]> {
  const url = `${ACADEMY_URL.replace(/\/$/, "")}/api/studio/blog`;
  let cms: BlogPost[] = [];
  const hidden = new Set<string>();
  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (res.ok) {
      const json = (await res.json()) as { posts?: unknown; hidden?: unknown };
      if (Array.isArray(json.posts)) {
        cms = json.posts
          .slice(0, 80)
          .map(asPost)
          .filter((item): item is BlogPost => Boolean(item));
      }
      if (Array.isArray(json.hidden)) {
        for (const slug of json.hidden) hidden.add(String(slug));
      }
    }
  } catch {
    cms = [];
  }

  const cmsSlugs = new Set(cms.map((post) => post.slug));
  const rest = BLOG_POSTS.filter((post) => !cmsSlugs.has(post.slug) && !hidden.has(post.slug));
  return [...cms, ...rest];
}

export async function loadStudioBlogPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await loadStudioBlogPosts();
  return posts.find((post) => post.slug === slug);
}
