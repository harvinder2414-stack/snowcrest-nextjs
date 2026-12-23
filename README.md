# Luxe Vista by Snow Crest — Next.js Site

Rebuilt on the App Router using the property's real content: real location
(Banikhet, Dalhousie), real room categories, real WhatsApp/phone/email and
real property photos (see "Photos" below).

SEO, answer-engine and conversion decisions, the measurement plan and the
list of facts still to confirm are in `docs/SEO-CONVERSION-PLAN.md`.

## Local development

```bash
npm install
npm run dev
```

## Production build (test before deploying)

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Import the repo in Vercel (vercel.com/new)
3. Vercel auto-detects Next.js — no config needed
4. Deploy

## Site structure

- `app/page.js` — homepage
- `app/luxe-vista/` — location page (Banikhet, distances, key facts)
- `app/gallery/` — photo gallery, grouped by room
- `app/rooms/` — room listing + one dynamic page per category (`app/rooms/[slug]`)
- `app/offers/` — current offers (message on WhatsApp for the latest rate)
- `app/about/` — about Snow Crest / Luxe Vista
- `app/blog/` — journal, reads from `content/blog/*.md`
- `app/contact/` — booking form
- `app/api/booking/` — receives booking form submissions
- `lib/rooms.js` — all room data (name, price label, features, photos) lives in one file
- `lib/posts.js` — markdown loader for the journal (gray-matter + marked)
- `components/ScenicArt.jsx` / `components/DuplexArt.jsx` — illustrated placeholders used until a room has real photos
- `components/RoomVisual.jsx` — picks a room's real photo if one exists, otherwise the right placeholder illustration
- `components/RidgeDivider.jsx` — the gold skyline divider used between sections

## Adding blog posts (two ways)

### Way 1 (easiest): the team page at /admin/blog

Open `https://www.snowcresthotels.com/admin/blog`, type the password, write
the title, summary and text, and press **Publish**. The post is saved to
GitHub and Vercel rebuilds the site; it is live in 1-2 minutes. There is also
a **Preview** button and a **Download .md file** button.

One-time setup (about 10 minutes):

1. GitHub -> your profile photo -> Settings -> Developer settings ->
   Personal access tokens -> **Fine-grained tokens** -> Generate new token.
   Repository access: **Only select repositories**, pick this repo.
   Permissions -> Repository permissions -> **Contents: Read and write**.
   Copy the token.
2. Vercel -> your project -> Settings -> Environment Variables. Add:
   - `ADMIN_PASSWORD` = a long password only the team knows
   - `GITHUB_TOKEN` = the token from step 1
   - `GITHUB_REPO` = `yourname/your-repo-name`
   - `GITHUB_BRANCH` = `main` (only if your branch has a different name)
3. Vercel -> Deployments -> Redeploy, so the new variables are picked up.

Keep the token and password private. Never put them in the code.

The page is at `/admin/blog` (there is also a small "Team login" link at the
very bottom of the website). If a setup step is missing, the page itself tells
you which Vercel variable to add.

**Photos in a post:** type the description, click **Add a photo to the post**
and choose a JPG/PNG/WebP photo. It is shrunk automatically, saved to
`public/blog/` on GitHub and inserted into the text where your cursor was.
Add the photos first, then press **Publish**.

### Way 2: add the file by hand


On GitHub, add a file at `content/blog/your-post-slug.md` with this format:

```
---
title: "Your Post Title"
date: "2026-09-01"
excerpt: "One or two sentence summary shown on the journal listing page."
---

Your post content here, in Markdown.
```

Commit and redeploy — the post appears automatically at `/blog/your-post-slug`
and on the homepage's journal teaser (most recent 3 posts).

## Editing room data

Open `lib/rooms.js` and edit the `rooms` array directly — every page (home,
rooms listing, room detail, the contact form's room dropdown) reads from
this one file. Prices are stored as a display string (`priceLabel`, e.g.
`"From ₹2,300 / night"`) rather than a number, since not every category has
a fixed public rate — edit this string per room whenever rates change.

## Photos

All real photos are listed once in `lib/photos.js` with their pixel size and
alt text. Rooms point at them by key in `lib/rooms.js` (`photos: ["kmv2", ...]`,
first key = the room's lead photo). Pages render them with
`components/Photo.jsx` (next/image: right-sized AVIF/WebP, no layout shift).

To add a photo: put the file in `public/images/` with a descriptive name
(e.g. `family-suite-balcony-view.webp`), add an entry to `lib/photos.js` with
its width, height and an alt text that describes only what is visible, then
use its key in a room or in `galleryGroups`. Don't rename existing files:
their URLs may already be indexed in Google Images.

## Booking requests

The Contact page form (`components/ContactForm.jsx`) validates name + phone,
then sends the request via:

- **WhatsApp** — opens a `wa.me` link with the request pre-filled, addressed
  to +91 70185 12267. Update `HOTEL_WHATSAPP` at the top of
  `components/ContactForm.jsx` if this number ever changes (country code,
  digits only, no `+` or spaces).
- **Email** — opens a `mailto:` link addressed to `snowcresthotels@gmail.com`
  (the `HOTEL_EMAIL` constant in the same file).
- **API** — also POSTs to `/api/booking`, which currently just logs to the
  Vercel function logs. To receive these as real emails automatically, sign
  up for a free [Resend.com](https://resend.com) account, add `RESEND_API_KEY`
  as a Vercel environment variable, and uncomment the fetch call in
  `app/api/booking/route.js`.

## Design notes

Colors, fonts, and spacing all live as CSS custom properties at the top of
`app/globals.css` — change the values in `:root` to retheme the whole site.

## Tracking calls, WhatsApp and bookings (Google Analytics)

Full measurement plan, GA4 setup and what is still needed for confirmed
bookings and revenue: **`docs/SEO-CONVERSION-PLAN.md`**.

| Event | When it fires | GA4 |
|---|---|---|
| `phone_click` | someone taps a `tel:` call link | Key event |
| `whatsapp_click` | someone taps a WhatsApp link to the hotel, or sends the WhatsApp booking form | Key event |
| `booking_engine_click` | someone leaves for the letsbook.me booking engine (booking intent, **not** a booking) | Key event |
| `booking_cta_click` | an on-site booking step, e.g. "Send an enquiry" | Engagement |
| `room_view` | a room detail page is opened | Engagement |

Every event carries `link_location` (which button) and, on room buttons,
`room_slug`. New buttons are tracked automatically as long as they are normal
links (`tel:`, `wa.me/<hotel number>`, the letsbook.me URL, or `/contact`).
Add `data-track="where"` and `data-room="slug"` to label them.

## Family, couple and group pages

`/family-stay`, `/couple-stay` and `/group-stay` share one layout
(`components/StayPage.jsx`). Edit their text in `lib/stays.js`. Only add
facts that are true: the pages repeat whatever is written there.

## Contact details

Everything lives in `lib/config.js`: calling number, WhatsApp number,
address, postal code, site URL, booking-engine link. Change it there once.

## Changing a room's main photo

Open `lib/rooms.js`. In each room, the **first** code in its `photos` list is
the main photo (homepage, /rooms, the room page and the stay pages). Move the
code you want to the front. `docs/ROOM-PHOTO-CODES.jpg` shows every photo with
its code. To add a new photo: put the file in `public/images/`, add one line to
`lib/photos.js` (same format as the others), then use its code in `lib/rooms.js`.

## Design system and changing the look

`app/globals.css` is one organised stylesheet. Section 1 ("Design tokens") holds
every colour, font and spacing value: change them there and the whole site
follows (`--gold` buttons/accents, `--charcoal` dark sections, `--ivory` page
background, `--section` section spacing).

Reusable pieces: `RoomCard` (rooms), `PostCard` (journal), `CtaBand` (dark
closing section), `ContactActions` (Book / WhatsApp / Call buttons).

## Photos: where each one is used

- `lib/photos.js` lists every photo (file, size, alt text).
- `lib/imageSlots.js` says which photo each page section uses (homepage hero,
  intro, location, offers, about, family/couple/group pages).
- `lib/rooms.js` chooses each room's photos (first code = main photo).

To swap a photo: change the key in `imageSlots.js` or `rooms.js`. To add a new
one: put the file in `public/images/`, add one line in `photos.js`, then use its key.

## Live reviews (Google + Tripadvisor)

The homepage shows ratings, review counts and a few featured reviews fetched
live from the official Google Places API and Tripadvisor Content API (about
hourly). Without keys it shows fixed fallback ratings from
`lib/reviewsFallback.js`, so nothing ever breaks.

One-time setup (add in Vercel -> Settings -> Environment Variables, then redeploy):

1. **Google:** Google Cloud Console -> create a project -> enable
   **Places API (New)** -> Credentials -> create an API key and restrict it to
   Places API (New). Find the hotel's **Place ID** with Google's "Place ID Finder".
   Set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID`.
2. **Tripadvisor:** register at tripadvisor.com/developers for a Content API
   key. Set `TRIPADVISOR_API_KEY`. The hotel's location ID (33925711) is built in.

Rules to follow: never edit review text, keep the "View on Google / Tripadvisor"
links, and keep Tripadvisor's own rating graphic where its rating is shown.
Check each platform's current terms and pricing before going live.

## SEO and AEO (search + AI answer engines)

- **FAQs live in `lib/faqData.js`.** Write each answer direct-first (one clear
  sentence), under about 60 words, in the words a traveller would use. The
  `/faq` page groups them by topic and holds the site's FAQ markup; the
  homepage, Rooms and Contact pages show a few of the same questions.
  Add `id`s to `homeFaqIds`, `roomsFaqIds` or `bookingFaqIds` to show a question on those pages.
- **Each question is marked up (FAQPage) on only one page** across the site. Don't copy hotel questions into other FAQ lists with markup.
- **Facts in one place:** `lib/facts.js` (rooms, starting rate, category, quick facts). The FAQ page, the "Quick facts" box and `/llms.txt` all read from it. Update `FACTS_REVIEWED` when you re-check them.
- **`/llms.txt`** is a plain-text summary for AI assistants; it is built automatically from the same facts.
- **Per-page share tags:** wrap each page's metadata in `withSocial()` (`lib/seo.js`).
- **Room pages** carry HotelRoom structured data (from `lib/rooms.js`).
- Facts to keep truthful: the "4-star" category (`HOTEL_CATEGORY` in `lib/facts.js`), room count, rates, check-in/out times.

## Security

See `docs/SECURITY-CHECKLIST.md`: upgrading Next.js (the version in use is no longer supported), securing the accounts,
how secrets are handled, what the site already protects against, and how to test the live site.

## SEO, AEO and AI visibility

What is built in and what you still need to do outside the website (Google Business Profile, Bing Webmaster Tools,
Tripadvisor, listings, mentions on other sites, and a monthly AI-visibility check) is in `docs/AI-VISIBILITY.md`.
Optional Vercel variable: `NEXT_PUBLIC_BING_VERIFICATION` (Bing Webmaster Tools code).
