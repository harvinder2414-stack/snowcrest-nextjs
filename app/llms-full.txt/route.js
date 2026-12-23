import { HOTEL_NAME, SITE_URL } from "@/lib/config";
import { quickFacts, FACTS_REVIEWED } from "@/lib/facts";
import { faqCategories } from "@/lib/faqData";
import { dalhousieFaqs, khajjiarFaqs } from "@/lib/destinationFaqs";
import { rooms } from "@/lib/rooms";
import { getAllPosts } from "@/lib/posts";

// /llms-full.txt: the longer companion to /llms.txt. It puts the hotel's facts,
// rooms, every FAQ answer and the journal index in ONE plain-text file, so an AI
// assistant can read the whole site's key content in a single request.
// Built from the same data as the pages, so it never drifts.
export const dynamic = "force-static";

export function GET() {
  const L = [];
  L.push(`# ${HOTEL_NAME}: full reference`, "", `Facts last reviewed: ${FACTS_REVIEWED}. Website: ${SITE_URL}`, "");

  L.push("## Key facts");
  quickFacts.forEach(([k, v]) => L.push(`- ${k}: ${v}`));
  L.push("");

  L.push("## Rooms");
  rooms.forEach((r) => {
    L.push(`### ${r.name}`, `${r.blurb}`, `- Guests: ${r.occupancy}`, `- View: ${r.view}`, `- Rate: ${r.priceLabel}`, `- Features: ${r.features.join("; ")}`, `- Page: ${SITE_URL}/rooms/${r.slug}`, "");
  });

  L.push("## Hotel FAQs");
  faqCategories.forEach((c) => {
    L.push(`### ${c.title}`);
    c.items.forEach((f) => L.push(`Q: ${f.question}`, `A: ${f.answer}`, ""));
  });

  L.push("## Dalhousie and Khajjiar travel FAQs");
  [...dalhousieFaqs, ...khajjiarFaqs].forEach((f) => L.push(`Q: ${f.question}`, `A: ${f.answer}`, ""));

  L.push("## Travel journal");
  getAllPosts().forEach((p) => L.push(`- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`));
  L.push("", "## Contact and booking", `- Contact page: ${SITE_URL}/contact`, `- FAQ page: ${SITE_URL}/faq`, "");

  return new Response(L.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
