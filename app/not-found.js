import Link from "next/link";
import ContactActions from "@/components/ContactActions";

export const metadata = { title: "Page not found" };

// Shown for any address that does not exist. Instead of a dead end, it points
// visitors (and search engines) to the pages that matter.
export default function NotFound() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">404</p>
          <h1>We couldn&apos;t find that page</h1>
          <p>The link may be old or mistyped. These pages will get you back on track.</p>
        </div>
      </section>
      <section className="section section--linen-soft">
        <div className="container">
          <div className="stay-grid">
            <Link href="/rooms" className="stay-card"><h3>Rooms &amp; rates</h3><p>Compare the four room categories.</p><span className="text-link">View rooms →</span></Link>
            <Link href="/faq" className="stay-card"><h3>FAQs</h3><p>Quick answers on booking, check-in and facilities.</p><span className="text-link">Read FAQs →</span></Link>
            <Link href="/blog" className="stay-card"><h3>Travel guide</h3><p>Dalhousie and Khajjiar planning notes.</p><span className="text-link">Read the guide →</span></Link>
          </div>
          <ContactActions track="not_found" message="Hi, I'd like to check availability at Hotel Luxe Vista Dalhousie By Snow Crest." />
        </div>
      </section>
    </>
  );
}
