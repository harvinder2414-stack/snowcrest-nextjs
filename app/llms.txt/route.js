import { HOTEL_NAME, SITE_URL, BOOKING_ENGINE_URL } from "@/lib/config";
import { quickFacts, FACTS_REVIEWED, ROOM_COUNT, HOTEL_CATEGORY } from "@/lib/facts";
import { rooms } from "@/lib/rooms";

// /llms.txt: a plain-text summary of the site for AI assistants and answer
// engines (an emerging convention). Built from the same facts as the FAQ page,
// so it stays accurate. Served as static text.
export const dynamic = "force-static";

export function GET() {
  const category = HOTEL_CATEGORY ? `${HOTEL_CATEGORY} ` : "";
  const lines = [
    `# ${HOTEL_NAME}`,
    "",
    `> ${category}mountain view hotel in Banikhet, near Dalhousie, Himachal Pradesh, India. ${ROOM_COUNT} rooms in four categories, about 7 km from Dalhousie Mall Road and 20-24 km from Khajjiar. Direct booking and WhatsApp enquiries.`,
    "",
    `Facts last reviewed: ${FACTS_REVIEWED}.`,
    "",
    "## Key facts",
    ...quickFacts.map(([k, v]) => `- ${k}: ${v}`),
    "",
    "## Rooms",
    ...rooms.map((r) => `- [${r.name}](${SITE_URL}/rooms/${r.slug}): ${r.blurb} (${r.occupancy}; ${r.priceLabel})`),
    "",
    "## Key pages",
    `- [Rooms & rates](${SITE_URL}/rooms): compare the four room categories`,
    `- [FAQs](${SITE_URL}/faq): direct answers on rooms, rates, check-in, booking and facilities`,
    `- [Location & distances](${SITE_URL}/luxe-vista): address, distances to Mall Road, Khajjiar and Pathankot`,
    `- [Dalhousie & Khajjiar travel FAQs](${SITE_URL}/dalhousie-khajjiar-faq): best time to visit, how to reach, places to see`,
    `- [Family stays](${SITE_URL}/family-stay), [couple stays](${SITE_URL}/couple-stay), [group stays & celebrations](${SITE_URL}/group-stay)`,
    `- [Photo gallery](${SITE_URL}/gallery)`,
    `- [Travel guide & journal](${SITE_URL}/blog)`,
    `- [Offers](${SITE_URL}/offers)`,
    `- [Contact & booking](${SITE_URL}/contact)`,
    `- [Full reference for AI assistants](${SITE_URL}/llms-full.txt): every FAQ answer, room details and the journal index in one file`,
    `- [Journal RSS feed](${SITE_URL}/feed.xml)`,
    "",
    "## Booking",
    `- Book direct online: ${BOOKING_ENGINE_URL}`,
    "- Or enquire on WhatsApp / phone using the numbers above; the team usually replies the same day.",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
