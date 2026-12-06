// Central place for the hotel's contact and booking details — update once
// here and every page that uses it (navbar, footer, contact form, hero
// booking bar) picks up the change automatically.

export const HOTEL_WHATSAPP = "917018512267"; // country code + number, no + or spaces
export const HOTEL_PHONE_DISPLAY = "+91 93171 90212";
export const HOTEL_EMAIL = "snowcresthotels@gmail.com";

// Real booking engine (Yanolja Cloud / eZee via letsbook.me) — connected
// directly, no proxy or query-string guesswork needed for it to work.
export const BOOKING_ENGINE_URL = "https://letsbook.me/booking/hotelluxevistabysnowcrest";

// ---- Added: shared contact helpers (used by call / WhatsApp / booking buttons) ----

// Live site address. Used for canonical URLs, sitemap, robots and share links.
export const SITE_URL = "https://www.snowcresthotels.com";

// Phone in tel: format (country code, no spaces). The calling number shown on
// the site is HOTEL_PHONE_DISPLAY above; the WhatsApp number is HOTEL_WHATSAPP.
export const HOTEL_PHONE_TEL = "+919317190212";
export const TEL_LINK = `tel:${HOTEL_PHONE_TEL}`;

export const HOTEL_WHATSAPP_DISPLAY = "+91 70185 12267";

// Official address — one version, used everywhere (schema, contact page, footer).
export const HOTEL_STREET_ADDRESS = "Village Allennali, P.O. Bathri, Banikhet";
export const HOTEL_POSTAL_CODE = "176306";
export const HOTEL_FULL_ADDRESS =
  "Village Allennali, P.O. Bathri, Banikhet, Dalhousie, Himachal Pradesh 176306";

// Builds a wa.me link, optionally with a pre-filled message.
export function whatsappLink(text) {
  const base = `https://wa.me/${HOTEL_WHATSAPP}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

// ---- Added (SEO/AEO pass): one entity definition used everywhere ----
export const HOTEL_NAME = "Hotel Luxe Vista Dalhousie By Snow Crest";

// Check-in / check-out, as already stated in lib/faqs.js. Change both together.
export const CHECKIN_TIME = "12:00";
export const CHECKOUT_TIME = "11:00";

// Same Google Maps links the contact page already used.
export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Luxe%20Vista%20by%20Snow%20Crest%20Banikhet%20Dalhousie";
export const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Luxe%20Vista%20by%20Snow%20Crest%2C%20Banikhet%2C%20Dalhousie%2C%20Himachal%20Pradesh%20176306";

// ---- Live reviews (Google + Tripadvisor) ----
// Tripadvisor's ID for "Hotel Luxe Vista Dalhousie by Snow Crest" (the number
// after "-d" in the listing URL). Override with TRIPADVISOR_LOCATION_ID in Vercel.
export const TRIPADVISOR_LOCATION_ID = process.env.TRIPADVISOR_LOCATION_ID || "33925711";
export const TRIPADVISOR_URL =
  "https://www.tripadvisor.in/Hotel_Review-g503693-d33925711-Reviews-Hotel_Luxe_Vista_Dalhousie_by_Snow_Crest-Dalhousie_Chamba_District_Himachal_Pradesh.html";
