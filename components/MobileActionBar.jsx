import { TEL_LINK, BOOKING_ENGINE_URL, whatsappLink } from "@/lib/config";

// Phones only: a bottom bar with the three actions that turn visitors into
// enquiries — Call, WhatsApp, Book Direct. Always visible, no scrolling
// needed. Hidden on desktop (CSS), where the nav already has these.
export default function MobileActionBar() {
  return (
    <nav className="action-bar" aria-label="Quick contact">
      <a href={TEL_LINK} className="action-bar-btn" data-track="mobile_bar">
        Call
      </a>
      <a
        href={whatsappLink("Hi, I'd like to check availability at Hotel Luxe Vista Dalhousie By Snow Crest.")}
        target="_blank"
        rel="noopener noreferrer"
        className="action-bar-btn action-bar-btn--wa"
        data-track="mobile_bar"
      >
        WhatsApp
      </a>
      <a
        href={BOOKING_ENGINE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="action-bar-btn action-bar-btn--book"
        data-track="mobile_bar"
      >
        Book Direct
      </a>
    </nav>
  );
}
