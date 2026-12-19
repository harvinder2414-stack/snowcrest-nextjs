import { NextResponse } from "next/server";
import { slugify } from "@/lib/postFormat";
import { adminConfig, isFullyConfigured, checkPassword, createRepoFile, NOT_CONFIGURED_MESSAGE } from "@/lib/adminGithub";

// Saves a photo for a journal post to public/blog/ in the GitHub repository.
// The admin page shrinks photos in the browser first, so files stay small.

export const dynamic = "force-dynamic";

function reply(status, body) {
  return NextResponse.json(body, { status });
}

// Only real photos: JPEG, PNG or WebP (checked by file signature, not by name).
function detectType(buffer) {
  if (buffer.length > 12 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return "jpg";
  if (buffer.length > 12 && buffer.slice(0, 8).toString("hex") === "89504e470d0a1a0a") return "png";
  if (buffer.length > 12 && buffer.slice(0, 4).toString("ascii") === "RIFF" && buffer.slice(8, 12).toString("ascii") === "WEBP") return "webp";
  return null;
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

  const data = String(body.data || "");
  // base64 text limit: about 3 MB of image (Vercel allows ~4.5 MB per request)
  if (!data || data.length > 4000000) {
    return reply(400, { ok: false, error: "Photo is too large. Please choose a smaller photo." });
  }
  const buffer = Buffer.from(data, "base64");
  const type = detectType(buffer);
  if (!type) {
    return reply(400, { ok: false, error: "Only JPG, PNG or WebP photos are allowed." });
  }

  const base = slugify(String(body.name || "photo").replace(/\.[a-z0-9]+$/i, "")) || "photo";
  const fileName = `${base.slice(0, 50)}-${Date.now().toString(36)}.${type}`;

  try {
    const result = await createRepoFile(cfg, `public/blog/${fileName}`, buffer.toString("base64"), `Add journal photo: ${fileName}`);
    if (!result.ok) return reply(result.status, { ok: false, error: result.error });
    return reply(200, { ok: true, url: `/blog/${fileName}` });
  } catch (err) {
    return reply(502, { ok: false, error: "Could not reach GitHub. Please try again." });
  }
}
