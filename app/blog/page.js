import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { withSocial } from "@/lib/seo";

export const metadata = withSocial({
  title: "Dalhousie Travel Guide & Journal",
  description: "A Dalhousie travel guide — places to visit in Dalhousie, day trips, how to reach Dalhousie, and the best time to visit, from Hotel Luxe Vista Dalhousie By Snow Crest.",
  alternates: { canonical: "/blog" },
});

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Travel guide", path: "/blog" }]} />
          <p className="eyebrow">From the hills</p>
          <h1>The journal — a Dalhousie travel guide</h1>
          <p>Places to visit, day trips, and practical notes for planning a trip to Dalhousie and the surrounding hills — updated as we go.</p>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          {posts.length === 0 && <p>No posts yet — check back soon.</p>}
          <div className="post-grid">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
