import Link from "next/link";
import RidgeDivider from "@/components/RidgeDivider";
import AmenityIcon from "@/components/AmenityIcon";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactActions from "@/components/ContactActions";
import Photo from "@/components/Photo";
import { photos } from "@/lib/photos";
import { faqs } from "@/lib/faqs";
import {
  HOTEL_NAME,
  HOTEL_FULL_ADDRESS,
  HOTEL_PHONE_DISPLAY,
  HOTEL_WHATSAPP_DISPLAY,
  TEL_LINK,
  whatsappLink,
  DIRECTIONS_URL,
  BOOKING_ENGINE_URL,
} from "@/lib/config";

// Search intent for this page: LOCATION — "hotel in Banikhet", "hotel near
// Khajjiar", "how far from Mall Road". The homepage owns the broad
// "mountain view hotel in Dalhousie" intent, so this page no longer uses that
// phrase as its title/H1 (previous title: "Mountain View Hotel in Dalhousie").
// See docs/SEO-CONVERSION-PLAN.md, section "Homepage vs /luxe-vista".
export const metadata = {
  title: { absolute: "Hotel in Banikhet near Dalhousie & Khajjiar | Luxe Vista" },
  description:
    "Where Hotel Luxe Vista by Snow Crest is: Banikhet, about 7 km from Dalhousie Mall Road and 20–24 km from Khajjiar, at roughly 6,000 ft. Address, distances and how to get here.",
  alternates: { canonical: "/luxe-vista" },
};

// Answers reused word for word from lib/faqs.js, so the site never gives two
// different answers to the same question.
const pick = (q) => faqs.find((f) => f.question === q)?.answer;
const locationQa = [
  { q: "Where is Hotel Luxe Vista by Snow Crest located?", a: pick("Is Luxe Vista located in Dalhousie or near it?") },
  { q: "How far is the hotel from Dalhousie Mall Road?", a: pick("How far is the hotel from Dalhousie Mall Road?") },
  { q: "How far is Khajjiar from the hotel?", a: pick("How far is Khajjiar from the hotel?") },
  { q: "How do I reach Luxe Vista from Pathankot?", a: pick("How do I reach Luxe Vista from Pathankot?") },
  { q: "What attractions are near the hotel?", a: pick("What attractions are near the hotel?") },
].filter((x) => x.a);

export default function LuxeVistaPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Location", path: "/luxe-vista" }]} />
          <p className="eyebrow">Snow Crest&apos;s flagship property</p>
          <h1>Luxe Vista: a hotel in Banikhet, near Dalhousie and Khajjiar</h1>
          <p>
            A mountain view stay in Banikhet, near Dalhousie. Everything you
            see here is real — the rooms, the photos, the location and the
            experience.
          </p>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          <div className="split">
            <div className="split-copy">
              <p className="eyebrow">Location</p>
              <h2>A hotel in Banikhet, near Dalhousie — chosen for the view first</h2>
              <p>
                Luxe Vista sits in Banikhet, a peaceful hillside area
                approximately 7 km from Dalhousie Mall Road and roughly
                6,000 ft above sea level — about ten kilometres above the
                Dalhousie highway. It&apos;s an easy drive from Dalhousie Bus
                Stand and Subhash Chowk, close enough for a day in town and
                far enough to stay quiet at night.
              </p>
              <p>
                Verified in person and photographed as-is: mountain views
                from every room, balconies from most. It&apos;s also a
                convenient hotel near Khajjiar for guests who&apos;d rather
                stay somewhere quieter than the town centre and drive in
                for the day.
              </p>
              <div className="split-facts">
                <div className="split-fact">
                  <strong>27</strong>
                  <span>Rooms, 4 categories</span>
                </div>
                <div className="split-fact">
                  <strong>~6,000ft</strong>
                  <span>Above sea level</span>
                </div>
                <div className="split-fact">
                  <strong>~7km</strong>
                  <span>To Dalhousie Mall Road</span>
                </div>
              </div>
            </div>
            <div className="split-art">
              <Photo photo={photos.balconyView} priority />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- AT A GLANCE (consistent entity facts) ---------- */}
      <section className="section section--linen" id="at-a-glance">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">At a glance</p>
            <h2>Hotel Luxe Vista by Snow Crest: key facts</h2>
          </div>
          <dl className="facts">
            <div><dt>Name</dt><dd>{HOTEL_NAME}</dd></div>
            <div><dt>Address</dt><dd>{HOTEL_FULL_ADDRESS}</dd></div>
            <div><dt>Area</dt><dd>Banikhet, a hillside area near Dalhousie, roughly 6,000 ft above sea level</dd></div>
            <div><dt>Rooms</dt><dd>27 rooms in four categories: <Link href="/rooms">King Mountain View, King Room with Balcony, Family Suite and Duplex Room</Link></dd></div>
            <div><dt>Rates</dt><dd>From ₹2,300 a night (King Mountain View). Other categories are confirmed directly, as they vary by season.</dd></div>
            <div><dt>Check-in / check-out</dt><dd>Check-in from 12:00 PM, check-out by 11:00 AM</dd></div>
            <div><dt>Facilities</dt><dd>In-house multi-cuisine restaurant, free parking, Wi-Fi, lift, in-room heating, marble bathrooms</dd></div>
            <div><dt>Phone</dt><dd><a href={TEL_LINK} data-track="location_facts">{HOTEL_PHONE_DISPLAY}</a></dd></div>
            <div><dt>WhatsApp</dt><dd><a href={whatsappLink("Hi, I'd like to check availability at Hotel Luxe Vista by Snow Crest.")} target="_blank" rel="noopener noreferrer" data-track="location_facts">{HOTEL_WHATSAPP_DISPLAY}</a></dd></div>
            <div><dt>Book direct</dt><dd><a href={BOOKING_ENGINE_URL} target="_blank" rel="noopener noreferrer" data-track="location_facts">Live availability and online booking</a>, or message us your dates on WhatsApp</dd></div>
          </dl>
        </div>
      </section>

      {/* ---------- DISTANCES ---------- */}
      <section className="section section--linen-soft" id="distances">
        <div className="container">
          <div className="split">
            <div className="split-copy">
              <p className="eyebrow">Getting around</p>
              <h2>Distances from the hotel</h2>
              <p>Approximate road distances and drive times. Allow extra time in winter and in the monsoon.</p>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">From Luxe Vista to</th>
                      <th scope="col">Distance</th>
                      <th scope="col">By road</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><th scope="row">Dalhousie Mall Road</th><td data-label="Distance">About 7 km</td><td data-label="By road">20–25 minutes</td></tr>
                    <tr><th scope="row"><Link href="/blog/khajjiar-day-trip-guide">Khajjiar</Link></th><td data-label="Distance">20–24 km</td><td data-label="By road">45 minutes to an hour</td></tr>
                    <tr><th scope="row">Pathankot (nearest railway station)</th><td data-label="Distance">Roughly 80 km</td><td data-label="By road">2.5 to 3 hours</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="inline-links">
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="text-link">Get directions on Google Maps →</a>
                <Link href="/blog/how-to-reach-dalhousie" className="text-link">How to reach Dalhousie →</Link>
              </div>
            </div>
            <div className="split-art">
              <Photo photo={photos.exterior} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- LOCATION Q&A (question headings, short factual answers) ---------- */}
      <section className="section section--linen">
        <div className="container container--narrow-left">
          <div className="section-head">
            <p className="eyebrow">Location questions</p>
            <h2>Getting here and around</h2>
          </div>
          {locationQa.map((item) => (
            <div key={item.q} style={{ marginBottom: "1.75rem" }}>
              <h3 style={{ fontSize: "1.2rem", marginBottom: "0.4rem" }}>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
          <p>
            <Link href="/dalhousie-khajjiar-faq" className="text-link">More Dalhousie &amp; Khajjiar travel questions →</Link>
          </p>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <RidgeDivider tone="night" />
          <div className="section-head" style={{ marginTop: "2.5rem" }}>
            <p className="eyebrow">What to expect</p>
            <h2>Real, verified, and on one calendar</h2>
          </div>
          <div className="amenity-grid">
            <div className="amenity">
              <AmenityIcon name="camera" />
              <h3>Verified rooms</h3>
              <p>Every room is verified in person, and every photo shows the actual room — not a stock image.</p>
            </div>
            <div className="amenity">
              <AmenityIcon name="calendar" />
              <h3>One calendar</h3>
              <p>Every booking sits on one calendar, so an open date is genuinely open.</p>
            </div>
            <div className="amenity">
              <AmenityIcon name="heating" />
              <h3>Winter-ready</h3>
              <p>Heated rooms, real mattresses, and hot water that actually stays hot through the hill winters.</p>
            </div>
            <div className="amenity">
              <AmenityIcon name="person" />
              <h3>A person, not a queue</h3>
              <p>Room requests, dietary notes, and travel plans are handled directly by staff who know the property.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--linen" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 style={{ maxWidth: "28rem", margin: "0 auto 1.5rem" }}>See the rooms</h2>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link href="/rooms" className="btn btn--outline-ink">
              View rooms &amp; rates
            </Link>
            <Link href="/gallery" className="btn btn--outline-ink">
              Photo gallery
            </Link>
          </div>
          <ContactActions
            center
            track="location_footer"
            message="Hi, I'd like to check availability at Hotel Luxe Vista by Snow Crest. Dates: ___ ."
          />
        </div>
      </section>
    </>
  );
}
