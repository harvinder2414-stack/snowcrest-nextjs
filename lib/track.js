// Sends a custom event to Google Analytics 4 (and to Google Tag Manager's
// dataLayer, if you use GTM). Safe to call anywhere in the browser — if no
// analytics is installed it simply does nothing.
//
// Events used on this site (full plan: docs/SEO-CONVERSION-PLAN.md)
//   Key events (mark these three as "Key events" in GA4):
//     phone_click           — someone taps a call link
//     whatsapp_click        — someone taps a WhatsApp link / sends the WhatsApp form
//     booking_engine_click  — someone leaves for the letsbook.me booking engine.
//                             This is booking INTENT, not a confirmed booking.
//   Engagement events (not key events):
//     booking_cta_click     — an on-site booking step, e.g. "Send an enquiry"
//     room_view             — a room detail page was opened (room_slug param)
//
// Parameters: link_location (where on the page), link_url, room_slug.

export function trackEvent(name, params = {}) {
  if (typeof window === "undefined") return;
  try {
    const payload = { page_path: window.location.pathname, ...params };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...payload });
    if (typeof window.gtag === "function") {
      window.gtag("event", name, payload);
    }
  } catch (err) {
    // Analytics must never break the page.
  }
}
