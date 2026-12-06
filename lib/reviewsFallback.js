// Shown ONLY when the live Google / Tripadvisor feeds are not set up or are
// temporarily unavailable. Keep these numbers roughly in line with the real
// listings (last checked December 2026: Google 4.7 (141 reviews), Tripadvisor 4.9 (21 reviews)) and update them now and then.

export const fallbackReviews = {
  google: { rating: 4.7, total: 141 },
  tripadvisor: { rating: 4.9, total: 21 },
  // Quotes that were already published on the site (shortened, unedited words).
  quotes: [
    { source: "google", author: "Guest review", rating: 5, text: "Clean, tidy, and a beautiful view of snow-laden mountains — the food was excellent too." },
    { source: "tripadvisor", author: "Guest review", rating: 5, text: "Staff were courteous and helpful, and the location was genuinely peaceful." },
    { source: "google", author: "Guest review", rating: 5, text: "A memorable stay — we'd come back for the view alone." },
  ],
};
