import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  author: string;
  image: string;
  imageAlt: string;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  content: string;
}

const postsDir = path.join(process.cwd(), "content", "posts");

function readPost(file: string): Post {
  const slug = file.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
  const { data, content } = matter(raw);
  const words = content.split(/\s+/).length;
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    category: String(data.category ?? "Guides"),
    author: String(data.author ?? "Heliora Energy Team"),
    image: String(data.image ?? ""),
    imageAlt: String(data.imageAlt ?? ""),
    readingMinutes: Math.max(1, Math.round(words / 200)),
    content,
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDir)) return [];
  return fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith(".mdx"))
    .map(readPost)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((post) => {
      const { content, ...meta } = post;
      void content;
      return meta;
    });
}

export function getPostBySlug(slug: string): Post | null {
  const file = `${slug}.mdx`;
  if (!fs.existsSync(path.join(postsDir, file))) return null;
  return readPost(file);
}

export function getCategories(): string[] {
  return [...new Set(getAllPosts().map((p) => p.category))];
}

