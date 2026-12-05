import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  image: string;
  imageAlt: string;
  affiliateUrl: string;
};

export type Article = ArticleMeta & { html: string };

function isArticleSlug(name: string): boolean {
  // slug dirs look like "how-to-teach-a-dog-to-stay"
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name);
}

function readArticle(slug: string): Article | null {
  const file = path.join(ARTICLES_DIR, slug, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = matter(raw);

  // The markdown body repeats the title as H1; the page renders the H1 itself.
  const body = content.replace(/^#\s+.*\n+/, "");

  const html = marked.parse(body, { async: false }) as string;

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    author: String(data.author ?? "Pet Bliss Life"),
    category: String(data.category ?? "Dog Training"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    image: String(data.image ?? `/images/articles/${slug}/cover.jpg`),
    imageAlt: String(data.imageAlt ?? data.title ?? slug),
    affiliateUrl: String(
      data.affiliateUrl ?? process.env.AFFILIATE_URL ?? ""
    ),
    html,
  };
}

export function getArticle(slug: string): Article | null {
  return readArticle(slug);
}

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];

  const slugs = fs
    .readdirSync(ARTICLES_DIR)
    .filter((name) => isArticleSlug(name))
    .filter((name) =>
      fs.existsSync(path.join(ARTICLES_DIR, name, `${name}.md`))
    )
    // Skip drafts without assets: a missing cover breaks OG images and Pinterest pins.
    .filter((name) =>
      fs.existsSync(
        path.join(process.cwd(), "public", "images", "articles", name, "cover.jpg")
      )
    )
    .sort();

  return slugs
    .map((slug) => {
      const article = readArticle(slug);
      if (!article) return null;
      const { html, ...meta } = article;
      void html;
      return meta;
    })
    .filter((article): article is ArticleMeta => article !== null)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export const SITE_URL = "https://www.petblisslife.com";
