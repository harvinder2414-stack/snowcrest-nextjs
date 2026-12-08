import Link from "next/link";
import FAQAccordion from "@/components/FAQAccordion";
import ContactActions from "@/components/ContactActions";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { dalhousieFaqs, khajjiarFaqs } from "@/lib/destinationFaqs";
import { faqSchema } from "@/lib/schema";
import { withSocial } from "@/lib/seo";

export const metadata = withSocial({
  title: "Dalhousie & Khajjiar Travel FAQs",
  description:
    "Dalhousie & Khajjiar travel FAQs: best time to visit, how to reach, distances, places to see and day-trip planning, from Hotel Luxe Vista Dalhousie By Snow Crest.",
  alternates: { canonical: "/dalhousie-khajjiar-faq" },
});

// These two hotel-distance questions are already marked up on the homepage
// (same answer, slightly different wording), so they stay visible here but are
// left out of this page's FAQPage markup. Google: mark up a repeated Q&A once.
const MARKED_UP_ELSEWHERE = [
  "How far is Hotel Luxe Vista from Dalhousie Mall Road?",
  "How far is Khajjiar from Hotel Luxe Vista?",
];
const destinationFaqSchema = faqSchema(
  [...dalhousieFaqs, ...khajjiarFaqs].filter((f) => !MARKED_UP_ELSEWHERE.includes(f.question))
);

export default function DestinationFaqPage() {
  return (
    <>
      <JsonLd data={destinationFaqSchema} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Dalhousie & Khajjiar FAQs", path: "/dalhousie-khajjiar-faq" }]} />
          <p className="eyebrow">Travel FAQs</p>
          <h1>Dalhousie and Khajjiar: your questions answered</h1>
          <p>
            Distances, timing, how to reach and what to see, from the team at Hotel Luxe Vista in Banikhet.
          </p>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Dalhousie</p>
            <h2>Planning a trip to Dalhousie</h2>
          </div>
          <FAQAccordion items={dalhousieFaqs} />
        </div>
      </section>

      <section className="section section--linen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Khajjiar</p>
            <h2>Visiting Khajjiar</h2>
          </div>
          <FAQAccordion items={khajjiarFaqs} />
          <p>
            Staying with us? See the{" "}
            <Link href="/luxe-vista#distances" className="text-link">
              distances from the hotel
            </Link>
            . Want more detail? Read our{" "}
            <Link href="/blog/khajjiar-day-trip-guide" className="text-link">
              Khajjiar day trip guide
            </Link>{" "}
            or the{" "}
            <Link href="/blog/how-to-reach-dalhousie" className="text-link">
              guide to reaching Dalhousie
            </Link>
            . For everything in one place, see the{" "}
            <Link href="/blog/dalhousie-khajjiar-travel-guide" className="text-link">
              complete Dalhousie &amp; Khajjiar travel guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section section--night section--cta">
        <div className="container">
          <h2>
            Stay near Dalhousie and Khajjiar
          </h2>
          <p>
            Check availability online, or message us your dates on WhatsApp.
          </p>
          <ContactActions
            dark
            center
            track="destination_faq"
            message="Hi, I'm planning a trip to Dalhousie and Khajjiar and would like to check availability at Hotel Luxe Vista Dalhousie By Snow Crest. Dates: ___ ."
          />
        </div>
      </section>
    </>
  );
}
