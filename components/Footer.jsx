import Link from "next/link";
import RidgeDivider from "./RidgeDivider";
import { rooms } from "@/lib/rooms";
import { HOTEL_PHONE_DISPLAY, HOTEL_EMAIL, HOTEL_FULL_ADDRESS, TEL_LINK, HOTEL_WHATSAPP_DISPLAY, whatsappLink } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <RidgeDivider tone="night" />
        <div className="footer-grid" style={{ marginTop: "2.5rem" }}>
          <div>
            <div className="footer-mark">
              Luxe Vista
              <span className="footer-mark-byline">by Snow Crest</span>
            </div>
            <p style={{ marginTop: "1rem", maxWidth: "26rem", fontSize: "0.95rem" }}>
              A mountain-view hotel in Banikhet, Dalhousie — verified rooms,
              real photos, and direct WhatsApp booking. Snow Crest&apos;s
              flagship property.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/luxe-vista">Location &amp; distances</Link></li>
              <li><Link href="/rooms">Rooms &amp; rates</Link></li>
              <li><Link href="/gallery">Photo gallery</Link></li>
              <li><Link href="/offers">Offers</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/blog">Dalhousie travel guide</Link></li>
              <li><Link href="/dalhousie-khajjiar-faq">Dalhousie &amp; Khajjiar FAQs</Link></li>
            </ul>
            <h4 style={{ marginTop: "1.25rem" }}>Rooms</h4>
            <ul>
              {rooms.map((r) => (
                <li key={r.slug}><Link href={`/rooms/${r.slug}`}>{r.name}</Link></li>
              ))}
            </ul>
            <h4 style={{ marginTop: "1.25rem" }}>Stay your way</h4>
            <ul>
              <li><Link href="/family-stay">Family stay</Link></li>
              <li><Link href="/couple-stay">Couple stay</Link></li>
              <li><Link href="/group-stay">Group &amp; celebrations</Link></li>
            </ul>
          </div>

          <div>
            <h4>Visit</h4>
            <ul>
              <li>{HOTEL_FULL_ADDRESS}</li>
              <li>~6,000 ft, about 7 km from Dalhousie Mall Road</li>
              <li><a href={TEL_LINK} data-track="footer">Call {HOTEL_PHONE_DISPLAY}</a></li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-track="footer">
                  WhatsApp {HOTEL_WHATSAPP_DISPLAY}
                </a>
              </li>
              <li><a href={`mailto:${HOTEL_EMAIL}`}>{HOTEL_EMAIL}</a></li>
              <li>
                <a
                  href="https://www.instagram.com/hotelsnowcrest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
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
          <span>© {new Date().getFullYear()} Hotel Luxe Vista by Snow Crest</span>
          <span>
            Banikhet, Dalhousie, Himachal Pradesh{" · "}
            <Link href="/admin/blog" rel="nofollow" className="footer-team-link">Team login</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
