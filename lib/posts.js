import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import { slugify } from "./postFormat";

const postsDirectory = path.join(process.cwd(), "content/blog");

// Give every heading an id so long posts can have a "In this guide" list and
// readers (and search engines) can jump straight to a section: /blog/x#section.
marked.use({
  renderer: {
    heading(textOrToken, level, raw) {
      let html, depth, plain;
      if (typeof textOrToken === "object") {
        // newer marked versions pass a token object
        depth = textOrToken.depth;
        plain = textOrToken.text;
        html = this.parser.parseInline(textOrToken.tokens);
      } else {
        html = textOrToken;
        depth = level;
        plain = raw;
      }
      const id = slugify(String(plain).replace(/<[^>]*>/g, ""));
      return `<h${depth}${id ? ` id="${id}"` : ""}>${html}</h${depth}>\n`;
    },
  },
});

// Roughly 200 words per minute.
function readingMinutes(text) {
  const words = String(text).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function getAllPosts() {
  if (!fs.existsSync(postsDirectory)) return [];

  const filenames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith(".md"));

  const posts = filenames.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const fullPath = path.join(postsDirectory, filename);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title || slug,
      date: data.date || null,
      updated: data.updated || null,
      excerpt: data.excerpt || "",
      readingMinutes: readingMinutes(content),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const html = marked.parse(content);

  return {
    slug,
    title: data.title || slug,
    date: data.date || null,
    updated: data.updated || null,
    image: data.image || null,
    excerpt: data.excerpt || "",
    readingMinutes: readingMinutes(content),
    wordCount: String(content).trim().split(/\s+/).filter(Boolean).length,
    html,
  };
}

// Other posts to suggest at the end of an article (newest first).
export function getRelatedPosts(slug, count = 3) {
  return getAllPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, count);
}
