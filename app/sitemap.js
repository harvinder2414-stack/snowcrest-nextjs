import { rooms } from "@/lib/rooms";
import { getAllPosts } from "@/lib/posts";

// Next.js serves this at /sitemap.xml automatically. SITE_URL is in lib/config.js.
import { SITE_URL } from "@/lib/config";
import { CONTENT_UPDATED } from "@/lib/facts";

export default function sitemap() {
  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/luxe-vista", priority: 0.9, changeFrequency: "monthly" },
    { path: "/rooms", priority: 0.9, changeFrequency: "weekly" },
    { path: "/gallery", priority: 0.7, changeFrequency: "monthly" },
    { path: "/offers", priority: 0.8, changeFrequency: "weekly" },
    { path: "/family-stay", priority: 0.8, changeFrequency: "monthly" },
    { path: "/couple-stay", priority: 0.8, changeFrequency: "monthly" },
    { path: "/group-stay", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
    { path: "/dalhousie-khajjiar-faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  ].map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: new Date(CONTENT_UPDATED),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const roomRoutes = rooms.map((room) => ({
    url: `${SITE_URL}/rooms/${room.slug}`,
    lastModified: new Date(CONTENT_UPDATED),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const postRoutes = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updated || post.date || CONTENT_UPDATED),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...roomRoutes, ...postRoutes];
}
