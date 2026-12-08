// The hotel FAQ hub (/faq). Every answer comes from facts already on the site
// (lib/rooms.js, lib/config.js, lib/facts.js, the journal posts) — never invent.
//
// How to write a good one (this is what search and AI answer engines quote):
//   1. Question = the words a traveller would actually type or say.
//   2. Answer = the direct answer FIRST, in one self-contained sentence that
//      names the hotel or "the hotel", then at most 1-2 sentences of detail.
//   3. Keep answers under ~60 words. Add `links` to the page with more detail.
// To add a question: copy an item, give it a unique `id`, done. To show it on the
// homepage, add its id to `homeFaqIds` at the bottom.

import { HOTEL_NAME } from "./config";
import { ROOM_COUNT, STARTING_RATE, HOTEL_CATEGORY } from "./facts";

const catPrefix = HOTEL_CATEGORY ? `a ${HOTEL_CATEGORY} ` : "a ";

export const faqCategories = [
  {
    id: "hotel-location",
    title: "The hotel & its location",
    intro: "Where the hotel is and how far it is from Dalhousie's main places.",
    items: [
      {
        id: "what-is",
        question: `What is ${HOTEL_NAME}?`,
        answer: `${HOTEL_NAME} is ${catPrefix}mountain view hotel in Banikhet, near Dalhousie, Himachal Pradesh. It has ${ROOM_COUNT} rooms in four categories, an in-house multi-cuisine restaurant and parking, about 7 km from Dalhousie Mall Road.`,
        links: [{ href: "/about", label: "About the hotel" }, { href: "/rooms", label: "See the rooms" }],
      },
      {
        id: "where",
        question: "Is the hotel in Dalhousie town or near it?",
        answer:
          "The hotel is near Dalhousie, in Banikhet, a hillside area about 7 km from Dalhousie Mall Road rather than inside the main town. It is close enough for a day in town and far enough from the centre to stay quiet at night.",
        links: [{ href: "/luxe-vista", label: "Location & distances" }],
      },
      {
        id: "mall-road",
        question: "How far is the hotel from Dalhousie Mall Road?",
        answer: "About 7 km, roughly a 20–25 minute drive depending on traffic and road conditions.",
      },
      {
        id: "khajjiar",
        question: "How far is Khajjiar from the hotel?",
        answer:
          "Khajjiar is roughly 20–24 km from the hotel in Banikhet, about 45 minutes to an hour by road. It is a common half-day trip for guests.",
        links: [{ href: "/blog/khajjiar-day-trip-guide", label: "Khajjiar day trip guide" }],
      },
      {
        id: "reach",
        question: "How do I reach the hotel from Pathankot?",
        answer:
          "Pathankot has the nearest railway station, and the drive from there is roughly 80 km, taking about 2.5 to 3 hours by road depending on traffic and conditions.",
        links: [{ href: "/blog/how-to-reach-dalhousie", label: "How to reach Dalhousie" }],
      },
      {
        id: "nearby",
        question: "What attractions are near the hotel?",
        answer:
          "Khajjiar, Dainkund Peak, Panchpula and Kalatop Wildlife Sanctuary are all within reach for a day trip, along with Dalhousie's own Mall Road, churches and viewpoints.",
        links: [{ href: "/blog/places-to-visit-in-dalhousie", label: "Places to visit in Dalhousie" }],
      },
    ],
  },
  {
    id: "rooms-rates",
    title: "Rooms & rates",
    intro: "Room types, views, what each room includes and what it costs.",
    items: [
      {
        id: "room-categories",
        question: "What room categories are available?",
        answer: `The hotel has ${ROOM_COUNT} rooms in four categories: King Mountain View, King Room with Balcony, Family Suite and Duplex Room. Every category has a mountain-facing window, in-room heating and a marble bathroom.`,
        links: [{ href: "/rooms", label: "Compare all rooms" }],
      },
      {
        id: "views-balconies",
        question: "Do the rooms have mountain views and private balconies?",
        answer:
          "Every room has a mountain-facing window. Private balconies come with the King Room with Balcony, Family Suite and Duplex Room categories; the King Mountain View room has no balcony.",
      },
      {
        id: "rates",
        question: "What are the starting room rates?",
        answer: `Rooms start from ${STARTING_RATE} a night for the King Mountain View category. Rates for the other categories are confirmed directly, since they vary by season.`,
        links: [{ href: "/offers", label: "Current offers" }],
      },
      {
        id: "couple-room",
        question: "Which room is best for a couple?",
        answer: `The King Room with Balcony suits couples best: a king bed, a private balcony and a mountain view. The King Mountain View room is the simpler option, with a king bed and a full mountain-facing window from ${STARTING_RATE} a night.`,
        links: [{ href: "/couple-stay", label: "Couple stays" }],
      },
      {
        id: "family-room",
        question: "Which room is best for a family or group?",
        answer:
          "The Family Suite (two double beds and a panoramic balcony) and the Duplex Room (a two-level room with multiple beds) both suit four or more guests and are booked as a single room.",
        links: [{ href: "/family-stay", label: "Family stays" }, { href: "/group-stay", label: "Group stays" }],
      },
    ],
  },
  {
    id: "booking-stay",
    title: "Booking & your stay",
    intro: "How to book, how to reach the team and what to expect on arrival.",
    items: [
      {
        id: "direct",
        question: "Can I check live availability and book directly?",
        answer:
          "Yes. Real-time availability and secure online booking are available on the hotel's own booking engine, or you can message the hotel on WhatsApp for the same rates.",
        links: [{ href: "/contact", label: "Book or send an enquiry" }],
      },
      {
        id: "why-direct",
        question: "Why book direct instead of through a travel site?",
        answer:
          "Booking direct means no third party in between: you see the hotel's current rates, availability comes live from the hotel's own calendar, and the hotel's team handles any request.",
      },
      {
        id: "whatsapp",
        question: "Can I book or enquire on WhatsApp?",
        answer:
          "Yes. Send your dates and number of guests on WhatsApp to +91 70185 12267 and the team will confirm the room and rate, usually the same day.",
      },
      {
        id: "contact",
        question: "How do I contact the hotel?",
        answer:
          "Call +91 93171 90212, WhatsApp +91 70185 12267 or email snowcresthotels@gmail.com. The front desk is open 24×7.",
        links: [{ href: "/contact", label: "Contact page" }],
      },
      {
        id: "checkin",
        question: "What are the check-in and check-out times?",
        answer:
          "Check-in is from 12:00 PM and check-out is by 11:00 AM. Early check-in or late check-out can be requested and is subject to availability.",
      },
      {
        id: "front-desk",
        question: "Is the front desk open 24 hours?",
        answer: "Yes, the hotel's front desk is open 24×7.",
      },
    ],
  },
  {
    id: "facilities",
    title: "Facilities",
    intro: "What the hotel has on site.",
    items: [
      {
        id: "facilities-all",
        question: "What facilities does the hotel offer?",
        answer:
          "The hotel has a multi-cuisine restaurant, parking, Wi-Fi, a lift, a 24×7 front desk and dedicated reservation support, plus bonfire and DJ & music arrangements for group celebrations.",
      },
      {
        id: "restaurant",
        question: "Does the hotel have a restaurant?",
        answer: "Yes. The hotel has an in-house multi-cuisine restaurant, so guests can dine without leaving the property.",
      },
      {
        id: "parking",
        question: "Is parking available at the hotel?",
        answer: "Yes, free parking is available on site for guests.",
      },
      {
        id: "wifi-lift",
        question: "Does the hotel have Wi-Fi and a lift?",
        answer: "Yes. Wi-Fi is available for guests and the hotel has a lift.",
      },
    ],
  },
  {
    id: "families-groups",
    title: "Families, couples & groups",
    intro: "Staying with family, a partner or a larger group.",
    items: [
      {
        id: "families",
        question: "Is the hotel suitable for families?",
        answer:
          "Yes. The Family Suite has two double beds and a panoramic balcony, built for a family or group of four or more sharing one room, and the Duplex Room splits across two floors.",
        links: [{ href: "/family-stay", label: "Family stays" }],
      },
      {
        id: "bonfire-dj",
        question: "Can you arrange a bonfire or DJ for a group celebration?",
        answer:
          "Yes. The hotel offers bonfire arrangements and DJ & music setups for group celebrations. Message your dates, group size and occasion on WhatsApp and the team will confirm what can be arranged.",
        links: [{ href: "/group-stay", label: "Group stays & celebrations" }],
      },
      {
        id: "big-groups",
        question: "Can a large group stay together?",
        answer: `With ${ROOM_COUNT} rooms, including Family Suites and Duplex Rooms for four or more guests, groups can usually be placed together, subject to availability. Share your dates and group size early.`,
      },
    ],
  },
];

export const allHotelFaqs = faqCategories.flatMap((c) => c.items);

// Questions shown on the homepage (full list lives on /faq).
export const homeFaqIds = ["what-is", "where", "rates", "direct", "checkin", "families"];
export const roomsFaqIds = ["room-categories", "views-balconies", "rates", "couple-room", "family-room"];
export const bookingFaqIds = ["direct", "whatsapp", "contact", "checkin"];

export function pickFaqs(ids) {
  return ids.map((id) => allHotelFaqs.find((f) => f.id === id)).filter(Boolean);
}
