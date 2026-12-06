// Content for the three "stay your way" pages: /family-stay, /couple-stay,
// /group-stay. Every claim here comes from the hotel's verified facts or from
// lib/rooms.js — do not add anything that is not true. To change a page, edit
// the text below; the layout is shared (components/StayPage.jsx).

export const stays = {
  family: {
    path: "/family-stay",
    crumb: "Family stay",
    metaTitle: "Family Hotel in Dalhousie",
    metaDescription:
      "Family stay at Hotel Luxe Vista Dalhousie By Snow Crest, Banikhet near Dalhousie: Family Suite and two-level Duplex Rooms, in-house multi-cuisine restaurant, parking, lift and Wi-Fi.",
    eyebrow: "For families",
    h1: "A family hotel stay in Dalhousie, with room for everyone",
    lead:
      "Travelling with children or parents? Luxe Vista gives a family space to spread out, without booking two rooms.",
    // Changed from family-suite-4.webp (shows a single double bed) to the
    // two-bed Family Suite photo, so the family page shows the family room.
    image: "stayFamily",
    imageAlt: "Family Suite at Hotel Luxe Vista Dalhousie By Snow Crest, near Dalhousie",
    introTitle: "Rooms built for 4 or more",
    intro: [
      "The Family Suite has two double beds and a panoramic balcony, booked as a single room for a family or group of four or more. The Duplex Room is split across two floors, so everyone gets a little separation while you stay together.",
      "Hotel Luxe Vista is in Banikhet, about 7 km from Dalhousie Mall Road. Khajjiar is roughly 20-24 km away, an easy half-day trip from the hotel.",
    ],
    highlightsTitle: "What helps a family stay",
    highlights: [
      { icon: "bed", title: "Family Suite", text: "Two double beds and a panoramic balcony in one room, for 4+ guests." },
      { icon: "bed", title: "Spacious Duplex Rooms", text: "A two-level layout with multiple beds across floors, for families and small groups." },
      { icon: "dining", title: "In-house restaurant", text: "A multi-cuisine restaurant on the property, so meals are easy." },
      { icon: "car", title: "Parking and a lift", text: "Parking on site and a lift in the hotel, convenient with luggage." },
      { icon: "wifi", title: "Wi-Fi", text: "Wi-Fi available for guests." },
      { icon: "heating", title: "Heated rooms", text: "In-room heating and marble bathrooms in every category." },
    ],
    roomSlugs: ["family-suite", "duplex-room"],
    faqs: [
      {
        question: "Which room is best for a family?",
        answer:
          "The Family Suite (two double beds and a panoramic balcony) and the Duplex Room (a two-level room with multiple beds) both suit four or more guests. Message us your group size and dates and we will suggest the better fit.",
      },
      {
        question: "Is there a restaurant at the hotel?",
        answer: "Yes, Luxe Vista has an in-house multi-cuisine restaurant.",
      },
      {
        question: "Is parking available?",
        answer: "Yes, free parking is available on site for guests.",
      },
      {
        question: "How far is Khajjiar from the hotel?",
        answer:
          "Roughly 20-24 km from Banikhet, about 45 minutes to an hour by road, a common half-day trip for guests staying at Luxe Vista.",
      },
    ],
    whatsappMessage:
      "Hi, I'm planning a family stay at Hotel Luxe Vista Dalhousie By Snow Crest. Dates: ___ . Guests (adults/children): ___ . Please share the best room and rate.",
    ctaTitle: "Planning a family trip to Dalhousie?",
  },

  couple: {
    path: "/couple-stay",
    crumb: "Couple stay",
    metaTitle: "Couple Stay in Dalhousie",
    metaDescription:
      "A couple stay at Hotel Luxe Vista Dalhousie By Snow Crest in Banikhet near Dalhousie: mountain-facing rooms, King Room with a private balcony, heated rooms and an in-house restaurant.",
    eyebrow: "For couples",
    h1: "A couple stay in Dalhousie, with the mountains outside your window",
    lead:
      "A quiet hillside location, a mountain-facing window in every room, and a private balcony if you want one.",
    image: "stayCouple",
    imageAlt: "Mountain view from a room at Hotel Luxe Vista, near Dalhousie",
    introTitle: "Start with the view",
    intro: [
      "Every room at Luxe Vista has a mountain-facing window. The King Room with Balcony adds a private balcony, so you can step outside for the same view without leaving the room. The King Mountain View room, from ₹2,300 a night, keeps it simple with a king bed and a full mountain-facing window (no balcony).",
      "The hotel is in Banikhet, a hillside area about 7 km from Dalhousie Mall Road: close enough for a day in town, away from the town centre at night.",
    ],
    highlightsTitle: "Why couples choose Luxe Vista",
    highlights: [
      { icon: "mountain", title: "Mountain view from every room", text: "A mountain-facing window in every category." },
      { icon: "bed", title: "King Room with Balcony", text: "A king bed and a private balcony with mountain views." },
      { icon: "heating", title: "Warm and comfortable", text: "In-room heating and marble bathrooms, for cold hill evenings." },
      { icon: "dining", title: "In-house restaurant", text: "A multi-cuisine restaurant on the property." },
      { icon: "car", title: "Parking and a lift", text: "Easy arrival by car, with parking on site." },
      { icon: "chat", title: "Dedicated reservation support", text: "A real person to help with room choice and dates." },
    ],
    roomSlugs: ["king-room-balcony", "king-mountain-view"],
    faqs: [
      {
        question: "Which room is best for a couple?",
        answer:
          "The King Room with Balcony has a private balcony with a mountain view. The King Mountain View room has a king bed and a full mountain-facing window, but no balcony, and starts from ₹2,300 a night.",
      },
      {
        question: "How far is the hotel from Dalhousie Mall Road?",
        answer: "About 7 km, roughly a 20-25 minute drive depending on traffic and road conditions.",
      },
      {
        question: "Is the room heated?",
        answer: "Yes, rooms have in-room heating and marble bathrooms.",
      },
    ],
    whatsappMessage:
      "Hi, I'm planning a couple stay at Hotel Luxe Vista Dalhousie By Snow Crest. Dates: ___ . Please share availability and rates for the King Room with Balcony.",
    ctaTitle: "Planning a getaway for two?",
  },

  group: {
    path: "/group-stay",
    crumb: "Group stay",
    metaTitle: "Group Stay in Dalhousie, Bonfire & DJ",
    metaDescription:
      "Group stay and celebrations at Hotel Luxe Vista Dalhousie By Snow Crest, Banikhet near Dalhousie: 27 rooms including duplex rooms, bonfire arrangements, DJ & music setups and an in-house restaurant.",
    eyebrow: "For friends & groups",
    h1: "Group stays and celebrations in Dalhousie",
    lead:
      "Birthdays, reunions or a trip with friends: 27 rooms, a multi-cuisine restaurant, and arrangements for a bonfire and DJ & music setups.",
    image: "stayGroup",
    imageAlt: "Hotel Luxe Vista Dalhousie By Snow Crest, a hotel for groups in Banikhet near Dalhousie",
    introTitle: "Stay together, celebrate together",
    intro: [
      "Luxe Vista has 27 rooms, including spacious Duplex Rooms and Family Suites for four or more guests. For group celebrations we offer bonfire arrangements and DJ & music setups.",
      "Message us your dates, group size and the occasion, and we will confirm availability and what can be arranged. Booking early is best for larger groups.",
    ],
    highlightsTitle: "What a group gets",
    highlights: [
      { icon: "fire", title: "Bonfire arrangements", text: "Bonfire set-ups for group celebrations." },
      { icon: "music", title: "DJ & music setups", text: "Music arrangements for birthdays, reunions and other celebrations." },
      { icon: "bed", title: "27 rooms, including duplex", text: "Spacious Duplex Rooms and Family Suites for groups of four or more." },
      { icon: "dining", title: "In-house restaurant", text: "A multi-cuisine restaurant, so the whole group can eat on the property." },
      { icon: "car", title: "Parking and a lift", text: "Space for vehicles, and a lift in the hotel." },
      { icon: "chat", title: "Dedicated reservation support", text: "One point of contact to plan rooms and arrangements." },
    ],
    roomSlugs: ["duplex-room", "family-suite"],
    faqs: [
      {
        question: "Can you arrange a bonfire for a group?",
        answer:
          "Yes, bonfire arrangements are available for group celebrations. Message us your dates and group size and we will confirm what can be arranged.",
      },
      {
        question: "Can you arrange a DJ or music setup?",
        answer:
          "Yes, we offer DJ & music setups for group celebrations. Share your dates, group size and occasion on WhatsApp and we will confirm the details.",
      },
      {
        question: "Which rooms suit a group?",
        answer:
          "The Duplex Room and the Family Suite both suit four or more guests. The hotel has 27 rooms across four categories, so larger groups can be placed together subject to availability.",
      },
      {
        question: "Is there a restaurant at the hotel?",
        answer: "Yes, Luxe Vista has an in-house multi-cuisine restaurant.",
      },
    ],
    whatsappMessage:
      "Hi, I'd like to enquire about a group stay at Hotel Luxe Vista Dalhousie By Snow Crest. Dates: ___ . Group size: ___ . Occasion: ___ . Please share rooms, rates and bonfire / DJ arrangements.",
    ctaTitle: "Planning a group trip or celebration?",
  },
};
