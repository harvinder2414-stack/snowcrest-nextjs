import Link from "next/link";
import FAQAccordion from "@/components/FAQAccordion";
import FactBox from "@/components/FactBox";
import CtaBand from "@/components/CtaBand";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { faqCategories, allHotelFaqs } from "@/lib/faqData";
import { faqSchema } from "@/lib/schema";
import { FACTS_REVIEWED } from "@/lib/facts";
import { HOTEL_NAME } from "@/lib/config";
import { withSocial } from "@/lib/seo";

export const metadata = withSocial({
  title: "FAQs: Rooms, Rates & Booking",
  description:
    "Quick answers about Hotel Luxe Vista Dalhousie By Snow Crest: rooms and rates from ₹2,300, check-in and check-out, booking direct, facilities, location and group stays.",
  alternates: { canonical: "/faq" },
});

// This page owns the FAQPage markup for the hotel questions, so each question is
// marked up exactly once across the site.
const schema = faqSchema(allHotelFaqs);

export default function FaqPage() {
  return (
    <>
      <JsonLd data={schema} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "FAQs", path: "/faq" }]} />
          <p className="eyebrow">FAQs</p>
          <h1>{HOTEL_NAME}: your questions, answered</h1>
          <p>
            Direct answers about rooms, rates, booking, check-in, facilities and the location. Last reviewed{" "}
            {FACTS_REVIEWED}.
          </p>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          <nav className="faq-toc" aria-label="FAQ topics">
            {faqCategories.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="faq-chip">{c.title}</a>
            ))}
            <Link href="/dalhousie-khajjiar-faq" className="faq-chip faq-chip--alt">Dalhousie &amp; Khajjiar travel FAQs</Link>
          </nav>

          <div className="faq-layout">
            <div>
              {faqCategories.map((c) => (
                <section key={c.id} id={c.id} className="faq-group" aria-labelledby={`${c.id}-title`}>
                  <h2 id={`${c.id}-title`}>{c.title}</h2>
                  <p className="faq-group-intro">{c.intro}</p>
                  <FAQAccordion items={c.items} openFirst />
                </section>
              ))}
            </div>
            <div className="faq-side">
              <FactBox />
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Still have a question?"
        title="Ask the hotel directly"
        text="Message us on WhatsApp or call, and the team will answer, usually the same day."
        message="Hi, I have a question about Hotel Luxe Vista Dalhousie By Snow Crest."
        track="faq_cta"
      />
    </>
  );
}
