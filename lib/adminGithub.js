import crypto from "crypto";
import { clientIp, hits, addHit, clearHits } from "./rateLimit";

const MAX_FAILURES = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

// Shared helpers for the team blog page (/admin/blog): password check and
// GitHub access. Server-side only (used by the API routes).

export function adminConfig() {
  const password = process.env.ADMIN_PASSWORD || "";
  const token = process.env.GITHUB_TOKEN || "";
  const repo = process.env.GITHUB_REPO || "";
  const branch = process.env.GITHUB_BRANCH || "main";
  return {
    password,
    token,
    repo,
    branch,
    hasPassword: Boolean(password),
    hasToken: Boolean(token),
    hasRepo: /^[\w.-]+\/[\w.-]+$/.test(repo),
  };
}

export function isFullyConfigured(cfg) {
  return cfg.hasPassword && cfg.hasToken && cfg.hasRepo;
}

// Compares two strings without leaking how many characters matched.
function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

// Returns "ok", "wrong" or "blocked" (too many wrong tries from this address).
export async function checkPassword(request, cfg) {
  const key = `admin:${clientIp(request)}`;
  if (hits(key, LOCKOUT_MS) >= MAX_FAILURES) return "blocked";

  const supplied = request.headers.get("x-admin-password") || "";
  if (safeEqual(supplied, cfg.password)) {
    clearHits(key);
    return "ok";
  }
  addHit(key, LOCKOUT_MS);
  // small delay makes password guessing slow
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return "wrong";
}

export function githubHeaders(cfg) {
  return {
    Authorization: `Bearer ${cfg.token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "luxe-vista-blog-admin",
  };
}

export const NOT_CONFIGURED_MESSAGE =
  "Publishing is not set up yet. Add ADMIN_PASSWORD, GITHUB_TOKEN and GITHUB_REPO in Vercel (steps are in the README), then redeploy. Until then you can use 'Download .md file' and upload it to GitHub by hand.";

// Saves one file into the repository (creates it; never overwrites).
// Returns { ok: true } or { ok: false, status, error }.
export async function createRepoFile(cfg, filePath, base64Content, message) {
  const apiUrl = `https://api.github.com/repos/${cfg.repo}/contents/${filePath}`;
  const headers = githubHeaders(cfg);

  const existing = await fetch(`${apiUrl}?ref=${encodeURIComponent(cfg.branch)}`, { headers, cache: "no-store" });
  if (existing.status === 200) {
    return { ok: false, status: 409, error: "A file with this name already exists. Please change the name." };
  }
  if (existing.status !== 404) {
    return {
      ok: false,
      status: 502,
      error: `Could not check GitHub (status ${existing.status}). Check GITHUB_TOKEN, GITHUB_REPO and GITHUB_BRANCH.`,
    };
  }

  const saved = await fetch(apiUrl, {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ message, content: base64Content, branch: cfg.branch }),
  });
  if (!saved.ok) {
    let detail = "";
    try {
      const data = await saved.json();
      detail = data && data.message ? ` (${data.message})` : "";
    } catch {
      // ignore
    }
    return {
      ok: false,
      status: 502,
      error: `GitHub did not accept the file${detail}. Check that the token has "Contents: Read and write" access to this repository.`,
    };
  }
  return { ok: true };
}
