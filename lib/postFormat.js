// Pure helpers shared by the admin form (browser) and the publish API (server).
// No file-system access here, so it is safe to import in both places.

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

export function isValidSlug(slug) {
  return typeof slug === "string" && slug.length >= 3 && slug.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

// Builds the exact file format the site reads from content/blog/*.md
export function buildPostMarkdown({ title, date, excerpt, content }) {
  const quote = (s) => JSON.stringify(String(s).replace(/\s+/g, " ").trim());
  return (
    "---\n" +
    `title: ${quote(title)}\n` +
    `date: "${date}"\n` +
    `excerpt: ${quote(excerpt)}\n` +
    "---\n\n" +
    String(content).trim() +
    "\n"
  );
}
