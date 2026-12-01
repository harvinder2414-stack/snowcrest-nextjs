# Hotel Luxe Vista by Snow Crest — SEO, AEO & conversion plan

Growth model: **Google visibility → traffic → engagement → calls & WhatsApp → direct bookings.**

This file records what was changed in this pass, why, what still needs a
decision or a fact from the hotel, and how results are measured. Nothing on
the site was invented: every new sentence reuses facts already in
`lib/rooms.js`, `lib/faqs.js`, `lib/config.js`, `lib/stays.js` or the journal
posts.

---

## 1. What changed in this pass

### SEO (technical and on-page)

| Change | Where | Why |
|---|---|---|
| Hero photo is now a real `<img>` (next/image, `priority`) instead of a CSS background | `app/page.js`, `globals.css` | Browser finds it immediately, serves AVIF/WebP at the right size. It is the LCP element. Measured layout shift on the homepage: 0. |
| All photos served through `components/Photo.jsx` (next/image) | every page | Right-sized AVIF/WebP per device, width/height reserved (no CLS), lazy below the fold. Phones no longer download 1920px files. |
| One photo registry with descriptive alt text | `lib/photos.js` | Consistent alt text everywhere; describes only what is visible. File names and URLs unchanged (may already be in Google Images). |
| Strongest photo leads each room | `lib/rooms.js` | King Mountain View now leads with the snow-peak window shot (`king-mountain-view-2`). |
| Visible breadcrumbs + BreadcrumbList markup | all inner pages | Crawl path, breadcrumb display in results, clearer context for answer engines. |
| Heading fixes | `/rooms` (room names were H3 directly under H1, now H2), `/blog` (post titles now H2), room pages (new "In this room" H2) | Correct H1 → H2 → H3 hierarchy. |
| Homepage vs `/luxe-vista` intent split | see section 2 | Removes keyword cannibalisation. |
| New `/gallery` page, grouped by room, linked from nav, rooms, footer | `app/gallery/` | Engagement and image search; every group links to its room and to booking. |
| Internal linking | room pages → stay pages, gallery, location, FAQ; travel guides → "Where to stay" box (location, rooms, stays, gallery); FAQ page → distances; footer → every room | Moves visitors from content to rooms to booking, and passes link equity to money pages. |
| Navigation relabelled | header: Rooms, Gallery, Location, Offers, Travel Guide, Contact (About in mobile menu + footer) | Clear labels in the order a guest decides. URLs unchanged. |
| `max-image-preview: large`, Search Console verification via env | `app/layout.js`, `.env.example` | Large image previews in Search/Discover; GSC HTML-tag verification without code edits. |
| Skip link, visible keyboard focus | `layout.js`, `globals.css` | Accessibility baseline. |

No URL was removed or renamed. Sitemap gains `/gallery`.

### AEO (answer engines)

- **One hotel entity** (`lib/schema.js`): stable `@id`, name, alternate name, address, phone, email, 27 rooms, check-in 12:00 / check-out 11:00, amenities (restaurant, free parking, Wi-Fi, lift, heating, marble bathrooms, mountain-facing rooms, balconies in select rooms), map link, booking action. Blog posts reference the same entity as publisher.
- **`/luxe-vista` "At a glance"**: a definition list of the hotel's key facts (name, address, area, rooms, rates, times, facilities, phone, WhatsApp, how to book), plus a distances table and question-headed answers. The answers are pulled word-for-word from `lib/faqs.js`, so the site never gives two answers to one question.
- **Rooms comparison table** on `/rooms` answers "what room categories are available?" in one place.
- Coverage of the directive's questions:

| Question | Answered on |
|---|---|
| Where is the hotel located? | Homepage FAQ, `/luxe-vista` |
| How far from Dalhousie Mall Road? | Homepage FAQ, `/luxe-vista` distances, FAQ page |
| Suitable for families? | Homepage FAQ, `/family-stay` |
| Room categories? | Homepage FAQ, `/rooms` table |
| Mountain-view rooms? / Private balconies? | Homepage FAQ, room pages (**see fact check 1**) |
| How to reach Khajjiar? | `/luxe-vista` distances, FAQ page, Khajjiar guide |
| Facilities? | Homepage FAQ, `/luxe-vista` facts |
| How to book directly? | Homepage FAQ, `/luxe-vista` facts, every CTA |

### Structured data decisions

| Type | Where | Decision |
|---|---|---|
| Hotel | sitewide | Kept and strengthened (above). |
| BreadcrumbList | inner pages | Added. |
| BlogPosting | journal posts | Kept; added `dateModified`, `url`, publisher → hotel entity. |
| FAQPage | homepage (15 Q&As) and `/dalhousie-khajjiar-faq` (14) | **Removed from the three stay pages**, and two hotel-distance questions excluded from the FAQ page's markup. Google's guideline is to mark up a repeated Q&A only once per site, and those pages repeated homepage questions. Google also stopped showing FAQ rich results in May 2026, so this markup brings no Google feature; it is kept only where it is valid and unique, for other engines. The visible Q&A stays on every page. |
| AggregateRating (inside Hotel) | sitewide | Kept, flagged: Google does not show stars for a business's own rating markup. Keep it identical to Google Maps or remove it. |
| Not added | — | HotelRoom / Offer / Review markup: no Google feature for them on a hotel's own site, and room prices are not fixed. Not added "for the sake of schema". |

### Conversion

- **Room-level booking**: every room (homepage rows, `/rooms`, room page, gallery) now has a direct "Check dates" link to the booking engine. On room pages the primary button is "Check dates & book direct" (booking engine); "Send an enquiry" (form) is secondary; WhatsApp and Call sit underneath without a second competing Book button.
- **Room-aware tracking**: room buttons send `room_slug`, so GA4 shows which room drives calls, WhatsApp and booking-engine visits.
- `/rooms` ends with "Not sure which room fits?" → WhatsApp / Call / Book.
- `/luxe-vista`, `/gallery`, `/about` now end with the Book / WhatsApp / Call set. The About CTA previously said "Message us on WhatsApp" but linked to `/contact`; fixed.
- `/family-stay` now leads with the two-bed Family Suite photo (it previously used `family-suite-4.webp`, which shows a single double bed).
- Unchanged and verified: header Book Direct, hero CTAs, desktop sticky Book bar, mobile bottom bar (Call / WhatsApp / Book Direct; the desktop sticky bar is hidden on phones, so there is one booking button on mobile), closing CTA, `tel:` and `wa.me` links, booking engine URL.

### Measurement fix

- **Bug fixed**: the journal's "Share on WhatsApp" button (`wa.me/?text=…`) was counted as `whatsapp_click`, inflating enquiries. Only links to the hotel's own WhatsApp number count now.

---

## 2. Homepage vs `/luxe-vista` (cannibalisation)

Both pages targeted "mountain view hotel in Dalhousie" in title and H1.

| | Intent it now owns | Title | H1 |
|---|---|---|---|
| `/` (unchanged) | Brand + broad: "hotels in Dalhousie", "best hotels in Dalhousie", "mountain view hotel in Dalhousie" | Hotel Luxe Vista by Snow Crest \| Mountain View Hotel in Dalhousie | Hotel Luxe Vista by Snow Crest — Mountain View Hotel in Dalhousie |
| `/luxe-vista` before | (same as homepage) | Mountain View Hotel in Dalhousie \| Hotel Luxe Vista by Snow Crest | Luxe Vista — a mountain view hotel in Dalhousie |
| `/luxe-vista` now | Location: "hotels in Banikhet", "hotels near Khajjiar", distances, how to get here | Hotel in Banikhet near Dalhousie & Khajjiar \| Luxe Vista | Luxe Vista: a hotel in Banikhet, near Dalhousie and Khajjiar |

All existing `/luxe-vista` body copy is kept (it still mentions mountain views and Khajjiar). Its nav label is now "Location". To revert, restore the old `metadata` and H1 in `app/luxe-vista/page.js` (the old title is noted in a comment there).

Other pages already have distinct intents: `/rooms` (rooms in Dalhousie), room pages (room type), `/family-stay` / `/couple-stay` / `/group-stay` (traveller type), `/offers` (deals), `/contact` (booking), journal (travel planning). `/about` ("About Us — Hotel in Dalhousie, Himachal Pradesh") overlaps lightly; low priority.

---

## 3. Facts to confirm with the hotel (not changed on the site)

These are inconsistencies or gaps in the existing content. Each needs a yes/no from the hotel before anyone edits copy.

1. **Duplex Room balcony.** `lib/faqs.js` says private balconies come with the King Room with Balcony, Family Suite *and Duplex Room*. The Duplex entry in `lib/rooms.js` lists no balcony ("Mountain view across two floors"). One Duplex photo shows a railing. Confirm, then align both files.
2. **"Balconies from most" rooms** (`/luxe-vista` copy). Only true if most of the 27 rooms are balcony categories. How many rooms are in each category?
3. **Family Suite photos 4–6** (`family-suite-4/5/6.webp`) show a single double bed with a green sofa, unlike photos 1–3 (two beds). Are they the Family Suite? If not, move them to the right room in `lib/rooms.js` (alt text is already neutral).
4. **Ratings.** Hotel markup and homepage: Google 4.5 (93 reviews); homepage: Tripadvisor 4.9 (20). Check both against the live profiles and update together.
5. **Testimonials** on the homepage are shown in quotation marks. Confirm they are verbatim; if paraphrased, drop the quote marks.
6. **"Best available direct rates"** (homepage). Only safe if the booking engine is never more expensive than the OTAs.
7. **Map pin.** `geo` uses Banikhet village coordinates. Replace with the exact pin from the Google Business Profile.
8. **Phone numbers.** Calls go to +91 93171 90212, WhatsApp to +91 70185 12267. The Google Business Profile should show the same calling number as the site and schema.
9. **Hero booking bar date pre-fill.** It sends `checkin`, `checkout`, `adults` to letsbook.me as best-effort parameters. Test whether the engine reads them; if not, the guest just picks dates again (nothing breaks).
10. **Offers page** has no current offers listed. Add real, dated offers when there are any; until then it relies on WhatsApp.

---

## 4. Measurement plan

### What is tracked on the site

| Business outcome | Measurement | Source |
|---|---|---|
| Organic visibility | Impressions, clicks, average position by query and page | Google Search Console |
| Traffic | Organic sessions, landing pages | GA4 (Session default channel group = Organic Search) |
| Engagement | Engaged sessions; `room_view` by `room_slug` | GA4 |
| Calls | `phone_click` | GA4 key event |
| WhatsApp | `whatsapp_click` | GA4 key event |
| Booking intent | `booking_engine_click` (+ `booking_cta_click` for on-site steps) | GA4 key event / event |
| Sales | Confirmed direct bookings | **Not measurable from this site alone** (see below) |
| Revenue | Direct booking revenue | **Not measurable from this site alone** (see below) |

A `booking_engine_click` is someone *leaving for* the booking engine. It is not a booking and must never be reported as one. A `phone_click` or `whatsapp_click` is an attempt to contact, not a confirmed enquiry.

### GA4 setup (once)

1. Check for existing tracking first: the site loads GA4 only from `NEXT_PUBLIC_GA_ID` or GTM from `NEXT_PUBLIC_GTM_ID` (GTM wins if both are set). Make sure the same GA4 property is not also added inside GTM *and* via `NEXT_PUBLIC_GA_ID`, and that no other plugin/tag adds it. One source only.
2. Admin → Data streams → Enhanced measurement: keep **Page changes based on browser history events** on (the site navigates without full page reloads).
3. Admin → Events: after each event appears once, mark `phone_click`, `whatsapp_click`, `booking_engine_click` as **Key events**. Leave `booking_cta_click` and `room_view` as normal events.
4. Admin → Custom definitions → create event-scoped dimensions `link_location` and `room_slug`.
5. If using GTM: Custom Event triggers with the exact event names above, each sending a GA4 event with `link_location`, `link_url`, `room_slug` as parameters.
6. Search Console: verify the domain (DNS, or `NEXT_PUBLIC_GSC_VERIFICATION`), submit `/sitemap.xml`, and link Search Console to GA4 (Admin → Product links).

Suggested monthly report (one page): GSC clicks and impressions for the target themes; organic sessions; top organic landing pages; `room_view` by room; calls, WhatsApp and booking-engine clicks, each split by `link_location`; confirmed direct bookings and revenue from the hotel's own records (below).

### Confirmed bookings and revenue: what is needed

The booking happens on `letsbook.me` (Yanolja Cloud / eZee), not on this site, so this site cannot see whether a booking was completed. Options, best first:

1. **Ask Yanolja/eZee support** whether the letsbook.me booking engine can (a) load the hotel's GA4 Measurement ID and (b) send a GA4 `purchase` event with booking value on the confirmation page. If yes: add `snowcresthotels.com` and `letsbook.me` to GA4 cross-domain measurement (Admin → Data streams → Configure tag settings → Configure your domains) so the visit is not split in two, and mark `purchase` as a key event.
2. If the engine can't, **reconcile monthly** from the hotel's PMS/booking-engine report: count of bookings and revenue where the source is the direct booking engine, plus WhatsApp/phone bookings logged by reservations staff. Report these next to the site's intent events, clearly labelled as hotel records.
3. For WhatsApp and phone: ask reservations staff to note "how did you find us?" for direct bookings, so organic search's share can be estimated.

Until one of these is in place, report "booking-engine visits", never "bookings" or "revenue".

---

## 5. Next steps, by expected business impact

1. **Google Business Profile** (largest lever for "hotels in Dalhousie" / "hotels in Banikhet" map results): correct category (Hotel), the same name, address and calling number as the site, the exact pin, the strongest room photos, a website link tagged with UTM (`?utm_source=google&utm_medium=organic&utm_campaign=gbp`) so GBP traffic is separable in GA4, and replies to reviews.
2. **Confirm the facts in section 3**, then fix the copy in one pass.
3. **Booking-engine tracking** (section 4, option 1).
4. **Higher-resolution photos**: the hero (`hotel-exterior.webp`) is 1360 px wide and is upscaled on large screens; a 2400 px original would look sharper. Also missing: the restaurant, a balcony view from each balcony room type, a landscape Duplex shot.
5. **Content the directive lists that does not exist yet**: a 2–3 day Dalhousie itinerary and a "hotels near Khajjiar"–intent guide, written only from verified facts, each linking to `/luxe-vista` and the rooms.
6. Real, dated offers on `/offers`.

---

## 6. How this was checked

- `next build` passes (30 pages). Fonts could not be fetched in the build sandbox, so the check ran with fonts stubbed; Vercel fetches them normally.
- Every page's JSON-LD parses; no image without `alt`.
- Homepage: LCP element is the hero `<img>`; cumulative layout shift 0 in a local Chromium run.
- In a browser test on a room page, the events fired as expected: `room_view`, `booking_engine_click`, `phone_click`, `whatsapp_click`, `booking_cta_click`, each with `link_location` and `room_slug`. The journal's share button fires nothing.
- Still to run after deploy: Google Rich Results Test on `/`, a room page and a blog post; PageSpeed Insights (mobile) on `/` and a room page; GA4 DebugView with a real phone tapping Call and WhatsApp.
