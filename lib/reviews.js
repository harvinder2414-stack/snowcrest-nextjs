// Live guest reviews from Google and Tripadvisor, fetched on the SERVER with
// their official APIs (API keys never reach the browser).
//
// Needs, in Vercel -> Settings -> Environment Variables:
//   GOOGLE_PLACES_API_KEY    key with "Places API (New)" enabled
//   GOOGLE_PLACE_ID          the hotel's Google Place ID
//   TRIPADVISOR_API_KEY      key from the Tripadvisor Content API
//   TRIPADVISOR_LOCATION_ID  optional (the hotel's ID is built in)
// A source whose variables are missing, or whose API fails, simply falls back
// to lib/reviewsFallback.js — the page never breaks.
//
// Reviews refresh about once an hour (REVALIDATE_SECONDS). Do not edit review
// text; show it as returned and keep the link to the original.
//
// Import this file only from server components / route handlers.

import { SITE_URL, TRIPADVISOR_LOCATION_ID, TRIPADVISOR_URL } from "./config";
import { fallbackReviews } from "./reviewsFallback";

export const REVALIDATE_SECONDS = 3600;
const TIMEOUT_MS = 6000;

const GOOGLE_FALLBACK_URL =
  "https://www.google.com/maps/search/?api=1&query=Hotel%20Luxe%20Vista%20by%20Snow%20Crest%20Banikhet%20Dalhousie";

function clean(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function toNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

async function getJson(url, headers) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers,
      signal: controller.signal,
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ---------- Google (Places API, New) ----------
export async function fetchGoogle() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null;

  const data = await getJson(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`,
    {
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
    }
  );
  if (!data) return null;

  const rating = toNumber(data.rating);
  const total = toNumber(data.userRatingCount);
  if (rating === null || total === null) return null;

  return {
    source: "google",
    rating,
    total,
    url: data.googleMapsUri || GOOGLE_FALLBACK_URL,
    reviews: (data.reviews || []).map((r) => ({
      source: "google",
      author: clean(r.authorAttribution && r.authorAttribution.displayName) || "Google user",
      authorUrl: (r.authorAttribution && r.authorAttribution.uri) || null,
      rating: toNumber(r.rating),
      text: clean(r.text && r.text.text),
      when: clean(r.relativePublishTimeDescription),
      date: r.publishTime || null,
      url: (r.authorAttribution && r.authorAttribution.uri) || data.googleMapsUri || GOOGLE_FALLBACK_URL,
    })),
  };
}

// ---------- Tripadvisor (Content API) ----------
export async function fetchTripadvisor() {
  const key = process.env.TRIPADVISOR_API_KEY;
  if (!key) return null;

  const base = `https://api.content.tripadvisor.com/api/v1/location/${encodeURIComponent(TRIPADVISOR_LOCATION_ID)}`;
  // Referer lets a domain-restricted key work from the server.
  const headers = { accept: "application/json", Referer: SITE_URL };

  const [details, reviews] = await Promise.all([
    getJson(`${base}/details?key=${encodeURIComponent(key)}&language=en`, headers),
    getJson(`${base}/reviews?key=${encodeURIComponent(key)}&language=en&limit=5`, headers),
  ]);
  if (!details) return null;

  const rating = toNumber(details.rating);
  const total = toNumber(details.num_reviews);
  if (rating === null || total === null) return null;

  return {
    source: "tripadvisor",
    rating,
    total,
    url: details.web_url || TRIPADVISOR_URL,
    ratingImage: details.rating_image_url || null,
    reviews: ((reviews && reviews.data) || []).map((r) => ({
      source: "tripadvisor",
      author: clean(r.user && r.user.username) || "Tripadvisor traveller",
      authorUrl: null,
      rating: toNumber(r.rating),
      ratingImage: r.rating_image_url || null,
      title: clean(r.title),
      text: clean(r.text),
      when: clean(r.travel_date || r.published_date),
      date: r.published_date || null,
      url: r.url || details.web_url || TRIPADVISOR_URL,
    })),
  };
}

// Picks up to `count` reviews to feature: real text only, best rating first,
// then newest, and no more than two from one source.
export function pickFeatured(reviews, count = 3) {
  const usable = reviews
    .filter((r) => r.text && r.text.length >= 30 && r.rating !== null)
    .sort((a, b) => b.rating - a.rating || String(b.date || "").localeCompare(String(a.date || "")));
  const out = [];
  const perSource = {};
  for (const r of usable) {
    if ((perSource[r.source] || 0) >= 2) continue;
    out.push(r);
    perSource[r.source] = (perSource[r.source] || 0) + 1;
    if (out.length === count) break;
  }
  return out;
}

// Everything the homepage needs, with fallbacks already applied.
export async function getReviews() {
  const [google, tripadvisor] = await Promise.all([fetchGoogle(), fetchTripadvisor()]);

  const liveReviews = [...(google ? google.reviews : []), ...(tripadvisor ? tripadvisor.reviews : [])];
  const featured = pickFeatured(liveReviews, 3);

  return {
    google: google || {
      source: "google",
      rating: fallbackReviews.google.rating,
      total: fallbackReviews.google.total,
      url: GOOGLE_FALLBACK_URL,
      live: false,
    },
    tripadvisor: tripadvisor || {
      source: "tripadvisor",
      rating: fallbackReviews.tripadvisor.rating,
      total: fallbackReviews.tripadvisor.total,
      url: TRIPADVISOR_URL,
      ratingImage: null,
      live: false,
    },
    featured: featured.length > 0 ? featured : fallbackReviews.quotes.map((q) => ({ ...q, url: q.source === "google" ? GOOGLE_FALLBACK_URL : TRIPADVISOR_URL, fallback: true })),
    anyLive: Boolean(google || tripadvisor),
  };
}
