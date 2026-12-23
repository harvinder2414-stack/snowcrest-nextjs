import { HOTEL_NAME, SITE_URL } from "@/lib/config";
import { getAllPosts } from "@/lib/posts";

// /feed.xml: an RSS feed of the travel journal. Feed readers, aggregators and
// crawlers use it to discover new posts quickly.
export const dynamic = "force-static";

function esc(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const posts = getAllPosts();
  const latest = posts.length ? new Date(posts[0].updated || posts[0].date) : new Date();
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/blog/${p.slug}`;
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${esc(p.excerpt)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(HOTEL_NAME)}: Dalhousie &amp; Khajjiar travel journal</title>
    <link>${SITE_URL}/blog</link>
    <description>Travel guides for Dalhousie and Khajjiar from ${esc(HOTEL_NAME)} in Banikhet, Himachal Pradesh.</description>
    <language>en-IN</language>
    <lastBuildDate>${latest.toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { "content-type": "application/rss+xml; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
