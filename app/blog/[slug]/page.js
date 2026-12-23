import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { withSocial } from "@/lib/seo";
import ContactActions from "@/components/ContactActions";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { blogPostingSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/config";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return withSocial({
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", ...(post.date ? { publishedTime: post.date } : {}) },
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, 3);
  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const shareLink = `https://wa.me/?text=${encodeURIComponent(`${post.title} ${postUrl}`)}`;

  const articleSchema = blogPostingSchema(post);

  return (
    <>
      <JsonLd data={articleSchema} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Travel guide", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
          <p className="eyebrow">
            {post.date &&
              new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            {post.readingMinutes > 1 ? ` · ${post.readingMinutes} min read` : ""}
          </p>
          <h1>{post.title}</h1>
          <p className="post-byline">
            By the Hotel Luxe Vista team
            {post.updated
              ? ` · Updated ${new Date(post.updated).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`
              : ""}
          </p>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />

          {/* Where to stay: internal links from guides to the pages that convert */}
          <aside className="stay-box" aria-labelledby="stay-box-title">
            <h2 id="stay-box-title">Where to stay</h2>
            <p>
              Hotel Luxe Vista Dalhousie By Snow Crest is in Banikhet, about 7 km from Dalhousie Mall Road and
              20–24 km from Khajjiar, with a mountain-facing window in every room.
            </p>
            <ul>
              <li><Link href="/luxe-vista">Location, distances and how to get here</Link></li>
              <li><Link href="/rooms">Rooms and rates, from ₹2,300 a night</Link></li>
              <li><Link href="/family-stay">Family stays</Link>, <Link href="/couple-stay">couple stays</Link> and <Link href="/group-stay">group stays</Link></li>
              <li><Link href="/gallery">Photo gallery</Link></li>
            </ul>
          </aside>

          <div className="post-share">
            <span>Found this useful? Send it to your travel group:</span>
            <a href={shareLink} target="_blank" rel="noopener noreferrer" className="btn btn--outline-ink" data-track="blog_share">
              Share on WhatsApp
            </a>
          </div>

          <div className="post-cta">
            <h2>Planning your Dalhousie trip?</h2>
            <p>
              Hotel Luxe Vista is in Banikhet, about 7 km from Dalhousie Mall Road. Check availability
              or message us your dates.
            </p>
            <ContactActions
              center
              track="blog_post"
              message={`Hi, I read "${post.title}" on your website and I'd like to check availability at Hotel Luxe Vista Dalhousie By Snow Crest. Dates: ___ .`}
            />
          </div>

          {related.length > 0 && (
            <div className="post-related">
              <h2>Keep reading</h2>
              <ul>
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                    <span>{p.readingMinutes} min read</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="section-cta">
            <Link href="/blog" className="text-link">
              ← Back to the journal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
