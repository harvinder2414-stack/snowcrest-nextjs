// Next.js serves this at /robots.txt automatically. SITE_URL is in lib/config.js.
import { SITE_URL } from "@/lib/config";

const HIDDEN = ["/api/", "/admin/"];

// The hotel WANTS to be found and quoted by search engines and AI assistants,
// so they are listed by name and welcome. (If you ever want to opt out of AI
// training only, remove the training bots at the bottom of this list.)
const SEARCH_AND_ANSWER_BOTS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // ChatGPT browsing on a user's request
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "DuckAssistBot",
];
const AI_TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: HIDDEN },
      { userAgent: SEARCH_AND_ANSWER_BOTS, allow: "/", disallow: HIDDEN },
      { userAgent: AI_TRAINING_BOTS, allow: "/", disallow: HIDDEN },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
