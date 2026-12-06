import { photos } from "./photos";

// HOW TO CHANGE A ROOM'S MAIN PHOTO
// Each room has a `photos` list below. The FIRST code in that list is the main
// photo (shown on the homepage, /rooms, the room page and the stay pages).
// To change it, move the code you want to the front, e.g. for the Family Suite:
//   photos: ["fs2", "fs1", "fs3", ...]
// The codes (fs1, kmv2, dx1 ...) and what each photo looks like are in
// docs/ROOM-PHOTO-CODES.jpg. All codes are defined in lib/photos.js.

// Real room categories at Hotel Luxe Vista Dalhousie By Snow Crest, Banikhet, Dalhousie.
// Sourced from the property's own site — update copy/pricing here any time
// rates change; every page on the site reads from this one file.

export const rooms = [
  {
    slug: "king-mountain-view",
    name: "King Mountain View",
    h1: "King Mountain View Room in Dalhousie",
    tagline: "No balcony, just an uninterrupted ridge view",
    view: "Full mountain-facing window",
    occupancy: "2 guests",
    priceLabel: "From ₹2,300 / night",
    blurb:
      "A king bed facing a full mountain-facing window — no balcony, just an uninterrupted ridge view.",
    features: [
      "King bed",
      "Full mountain-facing window",
      "In-room heating",
      "Marble bathroom",
    ],
    // Keys from lib/photos.js, strongest first (the first one is the lead photo).
    photos: ["kmv2", "kmv3", "kmv1", "washroom"],
    stays: ["couple-stay"],
  },
  {
    slug: "king-room-balcony",
    name: "King Room with Balcony",
    h1: "King Room with Private Balcony in Dalhousie",
    tagline: "Step outside without leaving the room",
    view: "Private balcony, mountain view",
    occupancy: "2 guests",
    priceLabel: "Contact for current rate",
    blurb:
      "The King Mountain View room's layout, with a private balcony added — step outside for the same view without leaving the room.",
    features: [
      "King bed",
      "Private balcony",
      "In-room heating",
      "Marble bathroom",
    ],
    photos: ["krb1", "krb2", "krb3", "washroom"],
    stays: ["couple-stay"],
  },
  {
    slug: "family-suite",
    name: "Family Suite",
    h1: "Family Suite Near Dalhousie",
    tagline: "Space for a family or group, booked as a single room",
    view: "Panoramic balcony",
    occupancy: "4+ guests",
    priceLabel: "Contact for current rate",
    blurb:
      "Two double beds and a panoramic balcony — space for a family or group, booked as a single room.",
    features: [
      "Two double beds",
      "Panoramic balcony",
      "In-room heating",
      "Marble bathroom",
    ],
    photos: ["fs4", "fs2", "fs1", "fs3", "fs5", "fs6", "washroom"],
    stays: ["family-stay", "group-stay"],
  },
  {
    slug: "duplex-room",
    name: "Duplex Room",
    h1: "Duplex Room in Dalhousie",
    tagline: "A two-level room for groups who want a little separation",
    view: "Mountain view across two floors",
    occupancy: "4+ guests",
    priceLabel: "Contact for current rate",
    blurb:
      "Split across two floors, so a group or family gets separate sleeping areas without booking two rooms.",
    features: [
      "Two-level layout",
      "Multiple beds across floors",
      "In-room heating",
      "Marble bathroom",
    ],
    photos: ["dx2", "dx1", "dx3", "dx4", "dx5", "washroom"],
    stays: ["family-stay", "group-stay"],
  },
];

export function getRoomBySlug(slug) {
  return rooms.find((room) => room.slug === slug);
}

// The room's photos as full objects ({ src, width, height, alt }).
export function getRoomPhotos(room) {
  return (room.photos || []).map((key) => photos[key]).filter(Boolean);
}

// Labels for the "stay your way" pages a room is suggested on.
export const stayLabels = {
  "family-stay": "Family stays",
  "couple-stay": "Couple stays",
  "group-stay": "Group stays & celebrations",
};
