import Link from "next/link";

// One journal post as a card. Used on the homepage and the journal page.
// Posts live in content/blog/*.md (or add them from /admin/blog).
export default function PostCard({ post }) {
  const date = post.date
    ? new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "";
  return (
    <Link href={`/blog/${post.slug}`} className="post-card">
      <p className="post-date">
        {date}
        {post.readingMinutes > 1 ? ` · ${post.readingMinutes} min read` : ""}
      </p>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <span className="text-link">Read more →</span>
    </Link>
  );
}
