// ONE source for the plain facts that FAQs, llms.txt and the quick-facts box
// all repeat. Change a fact here and every place that quotes it updates.
import {
  HOTEL_NAME,
  HOTEL_FULL_ADDRESS,
  HOTEL_PHONE_DISPLAY,
  HOTEL_WHATSAPP_DISPLAY,
  HOTEL_EMAIL,
} from "./config";

export const ROOM_COUNT = 27;
export const STARTING_RATE = "₹2,300";
// Official category. If the hotel's classification is ever different, change it
// here (or set to "" to drop it everywhere the site mentions it).
export const HOTEL_CATEGORY = "4-star";
export const FACTS_REVIEWED = "December 2026";
// Used as "last modified" for the main pages in the sitemap. Change it when you
// make a real content update, so search engines know to re-visit.
export const CONTENT_UPDATED = "2026-12-19";

export const quickFacts = [
  ["Hotel", HOTEL_NAME],
  ["Type", `${HOTEL_CATEGORY} mountain view hotel`.trim()],
  ["Address", HOTEL_FULL_ADDRESS],
  ["Rooms", `${ROOM_COUNT} rooms in four categories`],
  ["Rates", `From ${STARTING_RATE} a night (King Mountain View)`],
  ["Check-in / check-out", "From 12:00 PM / by 11:00 AM"],
  ["Distance", "About 7 km from Dalhousie Mall Road; 20–24 km from Khajjiar"],
  ["Facilities", "Multi-cuisine restaurant, parking, Wi-Fi, lift, 24×7 front desk"],
  ["Call", HOTEL_PHONE_DISPLAY],
  ["WhatsApp", HOTEL_WHATSAPP_DISPLAY],
  ["Email", HOTEL_EMAIL],
];
