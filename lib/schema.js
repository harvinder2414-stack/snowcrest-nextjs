// Structured data (schema.org JSON-LD), built from the same data the pages
// show, so markup and visible content cannot drift apart.
//
// What is marked up, and why (see docs/SEO-CONVERSION-PLAN.md):
//   Hotel           — sitewide, one entity with a stable @id. Supports local
//                     search and gives answer engines consistent facts.
//   BreadcrumbList  — inner pages. Eligible for breadcrumb display in Google.
//   BlogPosting     — journal posts.
//   WebSite         — sitewide; names the site and links it to the hotel.
//   FAQPage         — only on /faq (hotel questions) and the destination FAQ
//                     page; each question is marked up once across the site.
//                     Google stopped showing FAQ rich results in 2026; the
//                     visible Q&A is what matters for answer engines, the
//                     markup is kept only because it is valid and cheap.
import {
  SITE_URL,
  HOTEL_NAME,
  HOTEL_PHONE_TEL,
  HOTEL_EMAIL,
  HOTEL_STREET_ADDRESS,
  HOTEL_POSTAL_CODE,
  BOOKING_ENGINE_URL,
  CHECKIN_TIME,
  CHECKOUT_TIME,
  GOOGLE_MAPS_URL,
  TRIPADVISOR_URL,
} from "./config";

export const HOTEL_ID = `${SITE_URL}/#hotel`;

export const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  "@id": HOTEL_ID,
  name: HOTEL_NAME,
  alternateName: ["Hotel Luxe Vista by Snow Crest", "Luxe Vista by Snow Crest", "Luxe Vista"],
  description:
    "A mountain view hotel in Banikhet, near Dalhousie, Himachal Pradesh, with 27 rooms across four categories, about 7 km from Dalhousie Mall Road.",
  url: SITE_URL,
  image: [
    `${SITE_URL}/images/hotel-exterior.webp`,
    `${SITE_URL}/images/king-mountain-view-2.avif`,
    `${SITE_URL}/images/king-room-balcony-1.avif`,
    `${SITE_URL}/images/family-suite-1.jpg`,
  ],
  telephone: HOTEL_PHONE_TEL,
  email: HOTEL_EMAIL,
  priceRange: "₹2,300+",
  currenciesAccepted: "INR",
  numberOfRooms: 27,
  checkinTime: CHECKIN_TIME,
  checkoutTime: CHECKOUT_TIME,
  address: {
    "@type": "PostalAddress",
    streetAddress: HOTEL_STREET_ADDRESS,
    addressLocality: "Dalhousie",
    addressRegion: "Himachal Pradesh",
    postalCode: HOTEL_POSTAL_CODE,
    addressCountry: "IN",
  },
  // TODO: Banikhet locality coordinates. Replace with the exact pin from the
  // Google Business Profile.
  geo: { "@type": "GeoCoordinates", latitude: 32.5456, longitude: 75.9437 },
  hasMap: GOOGLE_MAPS_URL,
  // aggregateRating intentionally NOT marked up: Google ignores a business's
  // own rating markup, and a fixed number here would go out of date now that
  // the visible ratings on the homepage are fetched live.
  amenityFeature: [
    "Mountain-facing rooms",
    "Private balconies (select rooms)",
    "In-room heating",
    "Marble bathrooms",
    "Free parking",
    "Wi-Fi",
    "Lift",
    "In-house multi-cuisine restaurant",
  ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  // Where else the hotel exists online. Keeping these consistent helps search and
  // AI answer engines tie the listings to one hotel.
  sameAs: ["https://www.instagram.com/hotelsnowcrest", TRIPADVISOR_URL],
  parentOrganization: { "@type": "Organization", name: "Snow Crest", url: SITE_URL },
  // Front desk is staffed 24 hours.
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: BOOKING_ENGINE_URL,
      actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"],
    },
    result: { "@type": "LodgingReservation", name: `Book a room at ${HOTEL_NAME}` },
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: HOTEL_NAME,
  inLanguage: "en-IN",
  publisher: { "@id": HOTEL_ID },
};

// A list page (journal, rooms): tells search engines which pages belong to it.
export function collectionSchema({ name, description, path, items }) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    name,
    description,
    url,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": HOTEL_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: `${SITE_URL}${item.path}`,
      })),
    },
  };
}

export function breadcrumbSchema(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqSchema(items) {
  if (!items || items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function blogPostingSchema(post) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.image || "/images/hotel-exterior.webp"}`,
    datePublished: post.date || undefined,
    dateModified: post.updated || post.date || undefined,
    inLanguage: "en-IN",
    ...(post.wordCount ? { wordCount: post.wordCount } : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author: { "@type": "Organization", name: HOTEL_NAME, url: SITE_URL },
    publisher: { "@id": HOTEL_ID },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: [{ "@type": "Place", name: "Dalhousie, Himachal Pradesh" }, { "@type": "Place", name: "Khajjiar, Himachal Pradesh" }],
  };
}

// HotelRoom markup for each room page, built from lib/rooms.js.
export function roomSchema(room, leadPhoto) {
  const url = `${SITE_URL}/rooms/${room.slug}`;
  const m = String(room.occupancy).match(/(\d+)(\+)?/);
  const guests = m ? Number(m[1]) : null;
  return {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    "@id": `${url}#room`,
    name: `${room.name} at ${HOTEL_NAME}`,
    description: room.blurb,
    url,
    ...(leadPhoto ? { image: `${SITE_URL}${leadPhoto.src}` } : {}),
    ...(guests
      ? { occupancy: { "@type": "QuantitativeValue", ...(m[2] ? { minValue: guests } : { value: guests }), unitText: "guests" } }
      : {}),
    amenityFeature: room.features.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    containedInPlace: { "@id": HOTEL_ID },
  };
}
