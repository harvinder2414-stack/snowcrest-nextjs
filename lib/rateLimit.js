// A very small in-memory rate limiter. It slows down guessing and spam.
// Note: serverless functions may run on several instances, so this is a
// speed-bump, not a hard wall. Strong passwords and 2-step login on GitHub and
// Vercel remain the real protection.

const store = new Map();
const MAX_KEYS = 2000;

export function clientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  return (forwarded.split(",")[0] || request.headers.get("x-real-ip") || "unknown").trim() || "unknown";
}

// How many hits this key has had inside the window.
export function hits(key, windowMs) {
  const entry = store.get(key);
  if (!entry) return 0;
  if (Date.now() - entry.start > windowMs) {
    store.delete(key);
    return 0;
  }
  return entry.count;
}

export function addHit(key, windowMs) {
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || now - entry.start > windowMs) {
    store.set(key, { start: now, count: 1 });
  } else {
    entry.count += 1;
  }
  if (store.size > MAX_KEYS) {
    for (const [k, v] of store) {
      if (now - v.start > 60 * 60 * 1000) store.delete(k);
    }
  }
}

export function clearHits(key) {
  store.delete(key);
}
