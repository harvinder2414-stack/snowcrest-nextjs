import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Breadcrumbs from "@/components/Breadcrumbs";
import { rooms } from "@/lib/rooms";
import {
  DIRECTIONS_URL,
  GOOGLE_MAPS_URL,
  HOTEL_WHATSAPP_DISPLAY,
  HOTEL_PHONE_DISPLAY,
  HOTEL_EMAIL,
  HOTEL_FULL_ADDRESS,
  BOOKING_ENGINE_URL,
  TEL_LINK,
  whatsappLink,
} from "@/lib/config";
import { withSocial } from "@/lib/seo";
import FAQAccordion from "@/components/FAQAccordion";
import { pickFaqs, bookingFaqIds } from "@/lib/faqData";

export const metadata = withSocial({
  title: "Dalhousie Hotel Booking",
  description: "Book your hotel in Dalhousie directly — check availability and send a booking request to Hotel Luxe Vista Dalhousie By Snow Crest, Banikhet.",
  alternates: { canonical: "/contact" },
});

export default function ContactPage({ searchParams }) {
  // Room pages link here as /contact?room=<slug>; only accept slugs that exist.
  const requestedRoom = rooms.some((r) => r.slug === searchParams?.room) ? searchParams.room : "";

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Book & contact", path: "/contact" }]} />
          <p className="eyebrow">Plan your stay</p>
          <h1>Dalhousie hotel booking, direct and simple</h1>
          <p>
            Book online instantly, or send us your dates and we&apos;ll
            confirm by WhatsApp, usually the same day.
          </p>
        </div>
      </section>

      <section className="section section--linen-soft section--cta">
        <div className="container">
          <p className="eyebrow">Fastest way to book</p>
          <h2>Book online instantly</h2>
          <p>
            Real-time availability and rates, secure payment, instant
            confirmation.
          </p>
          <a
            href={BOOKING_ENGINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--copper"
            data-track="contact_page_primary"
          >
            Check Availability &amp; Book
          </a>
        </div>
      </section>

      <section className="section section--linen-soft section--flush-top">
        <div className="container">
          <div className="split">
            <div className="split-copy">
              <p className="eyebrow">Prefer to send us your details?</p>
              <ContactForm
                initialValues={{
                  checkin: searchParams?.checkin || "",
                  checkout: searchParams?.checkout || "",
                  guests: searchParams?.guests || "2",
                  roomType: requestedRoom,
                }}
              />
            </div>
            <div className="split-copy">
              <p className="eyebrow">Prefer to reach us directly?</p>
              <h2>Other ways to book</h2>
              <div className="contact-methods">
                <div className="contact-method">
                  <div>
                    <strong>WhatsApp</strong>
                    <span>
                      <a href={whatsappLink("Hi, I'd like to check availability at Hotel Luxe Vista Dalhousie By Snow Crest.")} target="_blank" rel="noopener noreferrer" data-track="contact_page">
                        {HOTEL_WHATSAPP_DISPLAY}
                      </a>{" "}
                      — fastest response.
                    </span>
                  </div>
                </div>
                <div className="contact-method">
                  <div>
                    <strong>Phone</strong>
                    <span>
                      <a href={TEL_LINK} data-track="contact_page">{HOTEL_PHONE_DISPLAY}</a>
                    </span>
                  </div>
                </div>
                <div className="contact-method">
                  <div>
                    <strong>Email</strong>
                    <span>
                      <a href={`mailto:${HOTEL_EMAIL}`}>{HOTEL_EMAIL}</a>
                    </span>
                  </div>
                </div>
                <div className="contact-method">
                  <div>
                    <strong>Address</strong>
                    <span>{HOTEL_FULL_ADDRESS}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--linen-soft section--flush-top">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Find us</p>
            <h2>Banikhet, near Dalhousie</h2>
          </div>
          <div className="map-embed">
            <iframe
              src="https://www.google.com/maps?q=Luxe%20Vista%20by%20Snow%20Crest%2C%20Banikhet%2C%20Dalhousie%2C%20Himachal%20Pradesh%20176306&z=15&output=embed"
              title="Hotel Luxe Vista Dalhousie By Snow Crest on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="map-links">
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline-ink"
            >
              Get Directions
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              View on Google Maps →
            </a>
          </div>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What happens next</p>
            <h2>How booking works</h2>
          </div>
          <div className="steps">
            <div className="step">
              <h3>Send your dates</h3>
              <p>Tell us when you&apos;d like to arrive, how many guests, and which room caught your eye.</p>
            </div>
            <div className="step">
              <h3>We confirm availability</h3>
              <p>We check the room and reply on WhatsApp, usually the same day.</p>
            </div>
            <div className="step">
              <h3>You get a confirmation</h3>
              <p>Once confirmed, your room is held for your dates.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--linen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Booking questions</p>
            <h2>Before you book</h2>
          </div>
          <FAQAccordion items={pickFaqs(bookingFaqIds)} />
          <p className="section-cta-left">
            <Link href="/faq" className="text-link">All hotel FAQs →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
