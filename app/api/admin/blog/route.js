import { NextResponse } from "next/server";
import { buildPostMarkdown, isValidSlug } from "@/lib/postFormat";
import { adminConfig, isFullyConfigured, checkPassword, createRepoFile, NOT_CONFIGURED_MESSAGE } from "@/lib/adminGithub";

// Publishes a journal post by saving content/blog/<slug>.md to the GitHub
// repository. Vercel then rebuilds the site automatically.
//
// Needs three environment variables in Vercel (see README, "Adding blog posts"):
//   ADMIN_PASSWORD  - the password the team types into /admin/blog
//   GITHUB_TOKEN    - a fine-grained token with "Contents: Read and write" on this repo only
//   GITHUB_REPO     - "owner/repo", e.g. "hotelteam/snowcrest-nextjs"
// Optional: GITHUB_BRANCH (defaults to "main").

export const dynamic = "force-dynamic";

function reply(status, body) {
  return NextResponse.json(body, { status });
}

// Lets the admin page show which setup step is missing (never reveals values).
export async function GET() {
  const cfg = adminConfig();
  return reply(200, { ok: true, configured: isFullyConfigured(cfg) });
}

export async function POST(request) {
  const cfg = adminConfig();
  if (!isFullyConfigured(cfg)) {
    return reply(503, { ok: false, error: NOT_CONFIGURED_MESSAGE });
  }
  const auth = await checkPassword(request, cfg);
  if (auth === "blocked") {
    return reply(429, { ok: false, error: "Too many wrong attempts. Please wait 15 minutes and try again." });
  }
  if (auth !== "ok") {
    return reply(401, { ok: false, error: "Wrong password." });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return reply(400, { ok: false, error: "Invalid request." });
  }

  const title = String(body.title || "").trim();
  const slug = String(body.slug || "").trim();
  const date = String(body.date || "").trim();
  const excerpt = String(body.excerpt || "").trim();
  const content = String(body.content || "");

  if (title.length < 3 || title.length > 120) return reply(400, { ok: false, error: "Title must be 3-120 characters." });
  if (!isValidSlug(slug)) return reply(400, { ok: false, error: "Invalid web address (slug)." });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return reply(400, { ok: false, error: "Invalid date." });
  if (excerpt.length < 10 || excerpt.length > 300) return reply(400, { ok: false, error: "Summary must be 10-300 characters." });
  if (content.trim().length < 50 || content.length > 100000) return reply(400, { ok: false, error: "Post text is too short or too long." });

  try {
    const markdown = buildPostMarkdown({ title, date, excerpt, content });
    const result = await createRepoFile(
      cfg,
      `content/blog/${slug}.md`,
      Buffer.from(markdown, "utf8").toString("base64"),
      `Add journal post: ${title}`
    );
    if (!result.ok) {
      const error = result.status === 409 ? "A post with this web address already exists. Please change the slug." : result.error;
      return reply(result.status, { ok: false, error });
    }
    return reply(200, { ok: true, slug });
  } catch (err) {
    return reply(502, { ok: false, error: "Could not reach GitHub. Please try again." });
  }
}
