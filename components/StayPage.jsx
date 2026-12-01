import Link from "next/link";
import AmenityIcon from "@/components/AmenityIcon";
import RoomVisual from "@/components/RoomVisual";
import RidgeDivider from "@/components/RidgeDivider";
import FAQAccordion from "@/components/FAQAccordion";
import ContactActions from "@/components/ContactActions";
import Breadcrumbs from "@/components/Breadcrumbs";
import Photo from "@/components/Photo";
import { rooms } from "@/lib/rooms";
import { photos } from "@/lib/photos";

// Shared layout for /family-stay, /couple-stay and /group-stay.
// All the text comes from lib/stays.js.
export default function StayPage({ stay }) {
  const stayRooms = stay.roomSlugs
    .map((slug) => rooms.find((r) => r.slug === slug))
    .filter(Boolean);

  // No FAQPage markup here: most of these questions also appear on the
  // homepage, and Google asks for a repeated Q&A to be marked up only once.
  // The visible Q&A below is what answer engines read.
  const image = photos[stay.image];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: stay.crumb, path: stay.path }]} />
          <p className="eyebrow">{stay.eyebrow}</p>
          <h1>{stay.h1}</h1>
          <p>{stay.lead}</p>
          <ContactActions dark message={stay.whatsappMessage} track="stay_hero" />
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          <div className="split">
            <div className="split-copy">
              <h2>{stay.introTitle}</h2>
              {stay.intro.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="split-art">
              <Photo photo={image} alt={stay.imageAlt} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <RidgeDivider tone="night" />
          <div className="section-head" style={{ marginTop: "2.5rem" }}>
            <h2>{stay.highlightsTitle}</h2>
          </div>
          <div className="amenity-grid">
            {stay.highlights.map((item) => (
              <div className="amenity" key={item.title}>
                <AmenityIcon name={item.icon} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--linen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Rooms we suggest</p>
            <h2 style={{ fontSize: "1.6rem" }}>Best rooms for this kind of stay</h2>
          </div>
          <div className="related-rooms">
            {stayRooms.map((r, i) => (
              <Link key={r.slug} href={`/rooms/${r.slug}`} className="related-room">
                <div className="related-room-art">
                  <RoomVisual room={r} tone="copper" seed={i + 30} sizes="(min-width: 860px) 30vw, 100vw" />
                </div>
                <div>
                  <h3>{r.name}</h3>
                  <p style={{ margin: "0.25rem 0" }}>{r.blurb}</p>
                  <span className="room-price">{r.priceLabel}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Questions</p>
            <h2 style={{ fontSize: "1.6rem" }}>Good to know</h2>
          </div>
          <FAQAccordion items={stay.faqs} />
          <div className="inline-links">
            <Link href="/luxe-vista" className="text-link">Location &amp; distances →</Link>
            <Link href="/gallery" className="text-link">Photo gallery →</Link>
            <Link href="/dalhousie-khajjiar-faq" className="text-link">Dalhousie &amp; Khajjiar FAQs →</Link>
          </div>
        </div>
      </section>

      <section className="section section--night" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)", maxWidth: "32rem", margin: "0 auto 1rem" }}>
            {stay.ctaTitle}
          </h2>
          <p style={{ color: "var(--mist-soft)", maxWidth: "30rem", margin: "0 auto" }}>
            Check availability online, or message us your dates on WhatsApp.
          </p>
          <ContactActions dark center message={stay.whatsappMessage} track="stay_footer" />
        </div>
      </section>
    </>
  );
}
