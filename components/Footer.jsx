import Link from "next/link";
import { rooms } from "@/lib/rooms";
import { HOTEL_PHONE_DISPLAY, HOTEL_EMAIL, HOTEL_FULL_ADDRESS, TEL_LINK, HOTEL_WHATSAPP_DISPLAY, BOOKING_ENGINE_URL, whatsappLink } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-mark">
              Hotel Luxe Vista
              <span className="footer-mark-byline">Dalhousie By Snow Crest</span>
            </div>
            <p className="footer-tagline">Stay Worth Remembering</p>
            <p>
              A 4-star mountain view hotel in Banikhet, Dalhousie. Verified rooms, real photos and direct booking.
            </p>
            <p>
              <a href={BOOKING_ENGINE_URL} target="_blank" rel="noopener noreferrer" className="text-link" data-track="footer">
                Book direct →
              </a>
            </p>
          </div>

          <div className="footer-cols">
            <div>
              <h4>Explore</h4>
              <ul>
                <li><Link href="/rooms">Rooms &amp; rates</Link></li>
                <li><Link href="/gallery">Photo gallery</Link></li>
                <li><Link href="/luxe-vista">Location</Link></li>
                <li><Link href="/offers">Offers</Link></li>
                <li><Link href="/blog">Travel guide</Link></li>
                <li><Link href="/faq">FAQs</Link></li>
                <li><Link href="/dalhousie-khajjiar-faq">Dalhousie &amp; Khajjiar FAQs</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4>Rooms</h4>
              <ul>
                {rooms.map((r) => (
                  <li key={r.slug}><Link href={`/rooms/${r.slug}`}>{r.name}</Link></li>
                ))}
              </ul>
              <h4 className="footer-h4-gap">Stay your way</h4>
              <ul>
                <li><Link href="/family-stay">Family stay</Link></li>
                <li><Link href="/couple-stay">Couple stay</Link></li>
                <li><Link href="/group-stay">Groups &amp; celebrations</Link></li>
              </ul>
            </div>
          </div>

          <div>
            <h4>Visit &amp; contact</h4>
            <ul>
              <li>{HOTEL_FULL_ADDRESS}</li>
              <li>About 7 km from Dalhousie Mall Road</li>
              <li><a href={TEL_LINK} data-track="footer">Call {HOTEL_PHONE_DISPLAY}</a></li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-track="footer">
                  WhatsApp {HOTEL_WHATSAPP_DISPLAY}
                </a>
              </li>
              <li><a href={`mailto:${HOTEL_EMAIL}`}>{HOTEL_EMAIL}</a></li>
              <li>
                <a href="https://www.instagram.com/hotelsnowcrest" target="_blank" rel="noopener noreferrer" className="social-link">
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="12" cy="12" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" />
                  </svg>
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Hotel Luxe Vista Dalhousie By Snow Crest</span>
          <span>
            Banikhet, Dalhousie, Himachal Pradesh{" · "}
            <Link href="/privacy-policy">Privacy policy</Link>{" · "}
            <Link href="/admin/blog" rel="nofollow" className="footer-team-link">Team login</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
