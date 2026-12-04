import Link from "next/link";
import AmenityIcon from "@/components/AmenityIcon";
import HeroBookBar from "@/components/HeroBookBar";
import FAQAccordion from "@/components/FAQAccordion";
import StarRating from "@/components/StarRating";
import ContactActions from "@/components/ContactActions";
import RoomCard from "@/components/RoomCard";
import PostCard from "@/components/PostCard";
import CtaBand from "@/components/CtaBand";
import Photo from "@/components/Photo";
import JsonLd from "@/components/JsonLd";
import { rooms } from "@/lib/rooms";
import { getAllPosts } from "@/lib/posts";
import { faqs } from "@/lib/faqs";
import { slot } from "@/lib/imageSlots";
import { faqSchema } from "@/lib/schema";
import { BOOKING_ENGINE_URL } from "@/lib/config";

export const metadata = {
  title: { absolute: "Hotel Luxe Vista by Snow Crest | Mountain View Hotel in Dalhousie" },
  description:
    "Stay at Hotel Luxe Vista by Snow Crest, a mountain view hotel in Banikhet near Dalhousie. Enjoy comfortable rooms, private balconies, mountain views and easy access to Dalhousie and Khajjiar.",
  alternates: { canonical: "/" },
};

// FAQPage markup for the questions shown on this page (marked up once per
// site). The homepage shows the top questions; all of them are on
// /dalhousie-khajjiar-faq.
const homeFaqs = faqs.slice(0, 6);
const homeFaqSchema = faqSchema(homeFaqs);

// Verified facilities only. Add or remove items here; the grid adjusts.
const facilities = [
  { icon: "mountain", title: "Mountain views", text: "Views of the hills from the hotel and its rooms." },
  { icon: "balcony", title: "Private balconies", text: "Balcony rooms available, including the King Room with Balcony." },
  { icon: "bed", title: "Duplex Rooms", text: "Spacious two-level rooms for families and groups." },
  { icon: "dining", title: "Multi-cuisine restaurant", text: "In-house dining, so you can eat without leaving the hotel." },
  { icon: "lift", title: "Lift", text: "Lift access in the hotel." },
  { icon: "car", title: "Parking", text: "Parking available for guests." },
  { icon: "wifi", title: "Wi-Fi", text: "Wi-Fi available for guests." },
  { icon: "clock", title: "24×7 front desk", text: "Someone at the desk at any hour." },
  { icon: "fire", title: "Group celebrations", text: "Bonfire arrangements and DJ & music setups for groups." },
];

const directBenefits = [
  { icon: "receipt", title: "Best available direct rates", text: "See our current rates when you book directly, with nothing added for a third-party platform." },
  { icon: "calendar", title: "Real-time availability", text: "Check availability for your exact dates on our own booking engine, live." },
  { icon: "person", title: "No OTA middleman", text: "You book and communicate directly with the hotel, with no third party in between." },
  { icon: "chat", title: "Direct hotel assistance", text: "Help with room selection, stay planning and special requests from someone who knows the property." },
  { icon: "badge", title: "Secure booking", text: "Complete your reservation securely through our own booking engine." },
];

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <JsonLd data={homeFaqSchema} />

      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-media">
          <Photo photo={slot("homeHero")} sizes="100vw" priority className="hero-media-img" />
        </div>
        <div className="container">
          <div className="hero-grid">
            <div>
              <p className="hero-eyebrow">Stay Worth Remembering</p>
              <h1>Hotel Luxe Vista by Snow Crest — Mountain View Hotel in Dalhousie</h1>
              <p className="hero-sub">
                A peaceful mountain view stay in Banikhet, about 7 km from Dalhousie Mall Road.
              </p>
              <ul className="hero-highlights">
                <li>Mountain views</li>
                <li>Private balcony rooms</li>
                <li>27 rooms</li>
              </ul>
              <ContactActions
                dark
                desktopOnly
                track="home_hero"
                message="Hi, I'd like to check availability at Hotel Luxe Vista by Snow Crest."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Booking bar: in normal flow, directly under the photo. */}
      <section className="book-bar-section">
        <div className="container">
          <HeroBookBar />
        </div>
      </section>

      {/* ---------- FACTS ---------- */}
      <section className="stat-strip" aria-label="Hotel at a glance">
        <div className="container">
          <div className="stat-strip-inner">
            <div className="stat-item"><strong>4-Star</strong><span>Hotel</span></div>
            <div className="stat-item"><strong>27</strong><span>Rooms</span></div>
            <div className="stat-item"><strong>4.5★</strong><span>Google rating</span></div>
            <div className="stat-item"><strong>7 km</strong><span>To Mall Road</span></div>
          </div>
        </div>
      </section>

      {/* ---------- INTRODUCTION ---------- */}
      <section className="section section--linen">
        <div className="container">
          <div className="split">
            <div className="split-copy">
              <p className="eyebrow">Welcome</p>
              <h2>A mountain view hotel in Dalhousie, run by people who live here</h2>
              <p>
                Snow Crest is a small hill-hospitality group. Luxe Vista is its flagship property, a mountain view
                hotel in Banikhet near Dalhousie, Himachal Pradesh, with thoughtfully designed rooms, scenic
                surroundings and a comfortable base for exploring Dalhousie and nearby Khajjiar.
              </p>
              <p>
                Every room is verified in person, every photo shows the actual room, and every booking sits on one
                calendar, so an open date is genuinely open.
              </p>
              <div className="inline-links">
                <Link href="/luxe-vista" className="text-link">Location &amp; distances →</Link>
                <Link href="/gallery" className="text-link">Photo gallery →</Link>
              </div>
            </div>
            <div className="split-art">
              <Photo photo={slot("homeIntro")} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ROOMS ---------- */}
      <section className="section section--linen-soft" id="rooms">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Rooms &amp; rates</p>
            <h2>Four room categories, 27 rooms</h2>
            <p>Starting from ₹2,300 a night, with the best available rates when you book direct.</p>
          </div>
          <div className="room-grid">
            {rooms.map((room) => (
              <RoomCard key={room.slug} room={room} track="home_rooms" />
            ))}
          </div>
          <div className="section-cta">
            <Link href="/rooms" className="btn btn--outline-ink">Compare all rooms</Link>
          </div>
        </div>
      </section>

      {/* ---------- STAY YOUR WAY ---------- */}
      <section className="section section--linen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Stay your way</p>
            <h2>Families, couples and groups</h2>
          </div>
          <div className="stay-grid">
            <Link href="/family-stay" className="stay-card">
              <h3>Family stay</h3>
              <p>Family Suite and two-level Duplex Rooms for four or more.</p>
              <span className="text-link">Family stays →</span>
            </Link>
            <Link href="/couple-stay" className="stay-card">
              <h3>Couple stay</h3>
              <p>Mountain-facing rooms and a King Room with a private balcony.</p>
              <span className="text-link">Couple stays →</span>
            </Link>
            <Link href="/group-stay" className="stay-card">
              <h3>Friends &amp; groups</h3>
              <p>27 rooms, bonfire arrangements and DJ &amp; music setups.</p>
              <span className="text-link">Group stays →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- WHY BOOK DIRECT ---------- */}
      <section className="section section--night">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Direct booking</p>
            <h2>Why book direct with Luxe Vista</h2>
            <p>No listing fees and no middleman markup. Just the hotel, the room and the rate.</p>
          </div>
          <div className="amenity-grid">
            {directBenefits.map((b) => (
              <div className="amenity" key={b.title}>
                <AmenityIcon name={b.icon} />
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <a href={BOOKING_ENGINE_URL} target="_blank" rel="noopener noreferrer" className="btn btn--copper" data-track="home_why_direct">
              Check Availability
            </a>
          </div>
        </div>
      </section>

      {/* ---------- FACILITIES ---------- */}
      <section className="section section--linen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Facilities &amp; experiences</p>
            <h2>Everything you need, nothing you don&apos;t</h2>
            <p>A peaceful hillside location in Banikhet, roughly 7 km from Dalhousie Mall Road.</p>
          </div>
          <div className="amenity-grid">
            {facilities.map((f) => (
              <div className="amenity" key={f.title}>
                <AmenityIcon name={f.icon} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- REVIEWS ---------- */}
      <section className="section section--linen-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Guest reviews</p>
            <h2>What guests say</h2>
            <div className="rating-row">
              <StarRating rating={4.5} />
              <span>4.5 on Google (93 reviews)</span>
            </div>
            <div className="rating-row">
              <StarRating rating={4.9} />
              <span>4.9/5 on Tripadvisor (20 reviews)</span>
            </div>
          </div>
          <div className="testimonial-row">
            <div className="testimonial">
              <blockquote>&ldquo;Clean, tidy, and a beautiful view of snow-laden mountains — the food was excellent too.&rdquo;</blockquote>
              <cite>Guest review, Google</cite>
            </div>
            <div className="testimonial">
              <blockquote>&ldquo;Staff were courteous and helpful, and the location was genuinely peaceful.&rdquo;</blockquote>
              <cite>Guest review, Tripadvisor</cite>
            </div>
            <div className="testimonial">
              <blockquote>&ldquo;A memorable stay — we&apos;d come back for the view alone.&rdquo;</blockquote>
              <cite>Guest review, Google</cite>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- JOURNAL ---------- */}
      <section className="section section--linen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Travel journal</p>
            <h2>Dalhousie travel guide</h2>
            <p>Notes on Dalhousie, Khajjiar and the surrounding hills.</p>
          </div>
          <div className="post-grid">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="section-cta">
            <Link href="/blog" className="btn btn--outline-ink">All travel guides</Link>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section section--linen-soft" id="faq">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Questions</p>
            <h2>Frequently asked questions</h2>
          </div>
          <FAQAccordion items={homeFaqs} />
          <p className="section-cta-left">
            <Link href="/dalhousie-khajjiar-faq" className="text-link">More Dalhousie &amp; Khajjiar travel FAQs →</Link>
          </p>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <CtaBand
        eyebrow="Plan your stay"
        title="Stay Worth Remembering"
        text="Check availability online, or send us your dates on WhatsApp and we'll confirm the same day."
        message="Hi, I'd like to check availability at Hotel Luxe Vista by Snow Crest."
        track="home_footer"
      />
    </>
  );
}
