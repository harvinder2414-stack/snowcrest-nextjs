// Every real photograph on the site, with its true pixel size and a
// descriptive alt text. Pages pick photos from here by key, so alt text and
// dimensions stay consistent (dimensions stop layout shift; alt text helps
// image search and screen readers).
//
// File names are NOT changed: the existing URLs may already be indexed in
// Google Images. Alt text describes only what is visible in the photo.

export const photos = {
  exterior: { src: "/images/hotel-exterior.webp", width: 1360, height: 906, alt: "Hotel Luxe Vista Dalhousie By Snow Crest, a multi-storey hotel on a hillside in Banikhet near Dalhousie, with mountain ranges behind" },
  balconyView: { src: "/images/balcony-view.webp", width: 1000, height: 750, alt: "Mountain and valley view from a balcony at Hotel Luxe Vista, Banikhet" },
  valleyViews: { src: "/images/valley-views.webp", width: 1000, height: 667, alt: "Valley and mountain-range views around Hotel Luxe Vista in Banikhet, near Dalhousie" },
  lobby: { src: "/images/lobby.avif", width: 733, height: 550, alt: "Lobby at Hotel Luxe Vista with a chandelier, sofas and marble floor" },
  washroom: { src: "/images/washroom.avif", width: 825, height: 550, alt: "Marble bathroom with shower area at Hotel Luxe Vista" },

  kmv1: { src: "/images/king-mountain-view-1.avif", width: 825, height: 550, alt: "King Mountain View room with a king bed, padded headboard and marble floor" },
  kmv2: { src: "/images/king-mountain-view-2.avif", width: 825, height: 550, alt: "King bed facing a wide window with a view of snow-capped mountains, King Mountain View room" },
  kmv3: { src: "/images/king-mountain-view-3.avif", width: 825, height: 550, alt: "Large mountain-facing window beside the king bed in the King Mountain View room" },

  krb1: { src: "/images/king-room-balcony-1.avif", width: 825, height: 550, alt: "King Room with Balcony: king bed, sofa and glass doors to a private balcony with mountain views" },
  krb2: { src: "/images/king-room-balcony-2.avif", width: 825, height: 550, alt: "King Room with Balcony, bed facing glass doors that open onto the mountain-view balcony" },
  krb3: { src: "/images/king-room-balcony-3.avif", width: 825, height: 550, alt: "King Room with Balcony, bed and balcony doors looking out to the hills" },

  fs1: { src: "/images/family-suite-1.jpg", width: 825, height: 550, alt: "Family Suite with two double beds and an upholstered headboard" },
  fs2: { src: "/images/family-suite-2.jpg", width: 825, height: 550, alt: "Family Suite with two double beds and glass doors to the balcony" },
  fs3: { src: "/images/family-suite-3.jpg", width: 825, height: 550, alt: "Family Suite balcony doors opening onto a hillside view" },
  // NOTE: fs4-fs6 show a single double bed with a green sofa. Confirm with the
  // hotel that these are the Family Suite before using them as its lead photo.
  fs4: { src: "/images/family-suite-4.webp", width: 1920, height: 1440, alt: "Bedroom with a double bed, sofa and marble floor at Hotel Luxe Vista" },
  fs5: { src: "/images/family-suite-5.webp", width: 1440, height: 1920, alt: "Double bed with padded headboard at Hotel Luxe Vista" },
  fs6: { src: "/images/family-suite-6.webp", width: 1440, height: 1920, alt: "Bedroom and seating area with marble floor at Hotel Luxe Vista" },

  dx1: { src: "/images/duplex-room-1.jpg", width: 800, height: 533, alt: "Duplex Room with a wooden ceiling, king bed and seating by a large window" },
  dx2: { src: "/images/duplex-room-2.webp", width: 1440, height: 1920, alt: "Duplex Room seen from below, with the upper sleeping level under a wooden ceiling" },
  dx3: { src: "/images/duplex-room-3.webp", width: 1440, height: 1920, alt: "Staircase to the upper level of the Duplex Room, beside tall windows" },
  dx4: { src: "/images/duplex-room-4.webp", width: 1440, height: 1920, alt: "Duplex Room window and railing looking out onto trees" },
  dx5: { src: "/images/duplex-room-5.webp", width: 1440, height: 1920, alt: "Upper-level bed in the Duplex Room under a wooden ceiling" },
};

// Photo groups for the gallery page, strongest first.
export const galleryGroups = [
  { id: "views", title: "The hotel and the views", keys: ["exterior", "balconyView", "valleyViews", "lobby"] },
  { id: "king-mountain-view", title: "King Mountain View", room: "king-mountain-view", keys: ["kmv2", "kmv3", "kmv1"] },
  { id: "king-room-balcony", title: "King Room with Balcony", room: "king-room-balcony", keys: ["krb1", "krb2", "krb3"] },
  { id: "family-suite", title: "Family Suite", room: "family-suite", keys: ["fs1", "fs2", "fs3", "fs4", "fs5", "fs6"] },
  { id: "duplex-room", title: "Duplex Room", room: "duplex-room", keys: ["dx1", "dx2", "dx3", "dx4", "dx5"] },
  { id: "bathrooms", title: "Bathrooms", keys: ["washroom"] },
];
