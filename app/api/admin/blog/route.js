import { NextResponse } from "next/server";
import crypto from "crypto";
import { buildPostMarkdown, isValidSlug } from "@/lib/postFormat";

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

// Compares two strings without leaking how many characters matched.
function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export async function POST(request) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;
  const branch = process.env.GITHUB_BRANCH || "main";

  if (!adminPassword || !token || !repo || !/^[\w.-]+\/[\w.-]+$/.test(repo)) {
    return reply(503, {
      ok: false,
      error:
        "Publishing is not set up yet. Add ADMIN_PASSWORD, GITHUB_TOKEN and GITHUB_REPO in Vercel (steps are in the README), or use 'Download .md file' and upload it to GitHub by hand.",
    });
  }

  const supplied = request.headers.get("x-admin-password") || "";
  if (!safeEqual(supplied, adminPassword)) {
    // small delay makes password guessing slow
    await new Promise((resolve) => setTimeout(resolve, 1200));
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

  const filePath = `content/blog/${slug}.md`;
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "luxe-vista-blog-admin",
  };

  try {
    // Never overwrite an existing post by accident.
    const existing = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers, cache: "no-store" });
    if (existing.status === 200) {
      return reply(409, { ok: false, error: "A post with this web address already exists. Please change the slug." });
    }
    if (existing.status !== 404) {
      return reply(502, { ok: false, error: `Could not check GitHub (status ${existing.status}). Check GITHUB_TOKEN, GITHUB_REPO and GITHUB_BRANCH.` });
    }

    const markdown = buildPostMarkdown({ title, date, excerpt, content });
    const saved = await fetch(apiUrl, {
      method: "PUT",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `Add journal post: ${title}`,
        content: Buffer.from(markdown, "utf8").toString("base64"),
        branch,
      }),
    });

    if (!saved.ok) {
      let detail = "";
      try {
        const data = await saved.json();
        detail = data && data.message ? ` (${data.message})` : "";
      } catch {
        // ignore
      }
      return reply(502, { ok: false, error: `GitHub did not accept the post${detail}. Check that the token has "Contents: Read and write" access.` });
    }

    return reply(200, { ok: true, slug });
  } catch (err) {
    return reply(502, { ok: false, error: "Could not reach GitHub. Please try again." });
  }
}
