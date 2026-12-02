import { BOOKING_ENGINE_URL, TEL_LINK, HOTEL_PHONE_DISPLAY, whatsappLink } from "@/lib/config";

// The standard trio of buttons — Book Direct, WhatsApp, Call — reused across
// the site so every page gives a visitor three ways to act.
// message: pre-filled WhatsApp text.  dark: use on dark sections/photos.
// track: link_location sent to GA4.  room: room slug sent with the event.
// showBook: false when the page already has its own booking button nearby
//           (avoids two competing "Book" buttons side by side).
export default function ContactActions({
  message = "Hi, I'd like to check availability at Hotel Luxe Vista by Snow Crest.",
  dark = false,
  center = false,
  bookLabel = "Check Availability",
  track = "cta",
  room,
  showBook = true,
  desktopOnly = false, // hide on phones (the bottom bar already has Call / WhatsApp / Book)
}) {
  const outline = dark ? "btn btn--outline-night" : "btn btn--outline-ink";
  const roomAttr = room ? { "data-room": room } : {};
  return (
    <div
      className={`hero-actions contact-actions${desktopOnly ? " contact-actions--desktop" : ""}`}
      style={center ? { justifyContent: "center" } : undefined}
    >
      {showBook && (
        <a href={BOOKING_ENGINE_URL} target="_blank" rel="noopener noreferrer" className="btn btn--copper" data-track={track} {...roomAttr}>
          {bookLabel}
        </a>
      )}
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={outline} data-track={track} {...roomAttr}>
        WhatsApp us
      </a>
      <a href={TEL_LINK} className={outline} data-track={track} {...roomAttr}>
        Call {HOTEL_PHONE_DISPLAY}
      </a>
    </div>
  );
}
