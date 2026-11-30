import fs from "node:fs";
import path from "node:path";

import { POSTS_PER_PAGE } from "@/lib/site";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "faq"; items: Array<{ q: string; a: string }> }
  | {
      type: "sources";
      items: Array<{ label: string; publisher: string; url: string }>;
    };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  datePublished: string;
  dateModified: string;
  image: string;
  imageAlt: string;
  /**
   * SEO title tag, written to fit within what search engines display (~60 chars).
   * Optional: the eight 2024-25 legacy imports do not carry one, and
   * `/news/[slug]` falls back to the branded `title` for those.
   */
  metaTitle?: string;
  /**
   * SEO meta description (~155 chars). Optional, same legacy exception as
   * `metaTitle`; the fallback is `excerpt`, which is written for the page
   * itself and runs longer than a description should.
   */
  metaDescription?: string;
  body: BlogBlock[];
};

const contentDir = path.join(process.cwd(), "content", "blog");

function loadAll(): Record<string, BlogPost> {
  if (!fs.existsSync(contentDir)) return {};
  const out: Record<string, BlogPost> = {};
  for (const file of fs.readdirSync(contentDir)) {
    if (!file.endsWith(".json")) continue;
    const slug = file.replace(/\.json$/, "");
    const raw = fs.readFileSync(path.join(contentDir, file), "utf8");
    out[slug] = JSON.parse(raw) as BlogPost;
  }
  return out;
}

export const BLOG_POSTS: Record<string, BlogPost> = loadAll();

export const BLOG_SLUGS = Object.keys(BLOG_POSTS);

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS[slug];
}

export function listBlogPostsByDate(): BlogPost[] {
  return Object.values(BLOG_POSTS).sort((a, b) =>
    a.datePublished < b.datePublished ? 1 : -1,
  );
}

/**
 * Pagination for the /news index, derived from content/blog/*.json so a new
 * post file is the only thing needed to surface a post on the site. Do not
 * reintroduce a hand-maintained post list — it silently orphans new posts.
 */
export const POST_PAGE_COUNT = Math.max(
  1,
  Math.ceil(BLOG_SLUGS.length / POSTS_PER_PAGE),
);

export function getPostsForPage(page: number): BlogPost[] {
  const start = (page - 1) * POSTS_PER_PAGE;
  return listBlogPostsByDate().slice(start, start + POSTS_PER_PAGE);
}
