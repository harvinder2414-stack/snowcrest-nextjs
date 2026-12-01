import BlogAdminForm from "@/components/BlogAdminForm";

// Private page for the hotel team: write a journal post and publish it.
// Not linked anywhere on the site and hidden from search engines.
export const metadata = {
  title: "Add a journal post",
  robots: { index: false, follow: false },
};

export default function AdminBlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Team only</p>
          <h1>Add a journal post</h1>
          <p>Write the post, press Publish, and it goes live on the website in a minute or two.</p>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          <BlogAdminForm />
        </div>
      </section>
    </>
  );
}
