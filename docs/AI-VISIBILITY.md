# SEO, AEO and AI visibility: what is built in, and what only you can do

Last reviewed: December 2026

## Already built into the website
- **Clear entity:** one hotel name everywhere, and Hotel + WebSite structured data with the address, 27 rooms, check-in/out,
  24×7 front desk, and links to Tripadvisor and Instagram (`lib/schema.js`).
- **Answer-first FAQs** at `/faq` and `/dalhousie-khajjiar-faq`, built in `lib/faqData.js` and `lib/destinationFaqs.js`.
  Every answer starts with the direct answer and stays under about 60 words.
- **One source of facts** (`lib/facts.js`): FAQs, the Quick facts box and the AI files all read from it.
- **`/llms.txt` and `/llms-full.txt`:** plain-text summaries for AI assistants (key facts, rooms, every FAQ answer, journal index).
- **`/feed.xml`:** an RSS feed of the journal, so new posts are discovered fast.
- **`robots.txt`:** search and AI answer bots (Googlebot, Bingbot, ChatGPT search, Perplexity, Claude) are welcome;
  `/admin` and `/api` are hidden.
- **Sitemap** with real "last modified" dates. When you make a real content update, change `CONTENT_UPDATED` in `lib/facts.js`.
- **Per-page share previews, canonical links, breadcrumbs, article / room / list markup, a helpful 404 page and a web manifest.**
- **Live Google and Tripadvisor ratings and reviews** on the homepage (once the API keys are added).

## Things only you can do (these matter as much as the code)
1. **Google Business Profile:** same name, address and phone as the website; all facilities ticked; 30+ real photos;
   weekly posts; reply to every review; add the booking link.
2. **Bing Webmaster Tools** (free, bing.com/webmasters): verify the site, submit `/sitemap.xml`. Bing feeds Copilot and several
   AI assistants. Put the verification code in Vercel as `NEXT_PUBLIC_BING_VERIFICATION`.
3. **Google Search Console:** verify, submit the sitemap, and check "Pages" and "Performance" weekly.
4. **Tripadvisor:** claim the listing, merge the duplicate listings ("Nomad Hotel Luxe Vista", "Nomad Luxe Vista"), reply to reviews.
5. **OTA and directory profiles** (Booking.com, MakeMyTrip, Google, Tripadvisor): same star category, room count, check-in time,
   distance to Mall Road and hotel name as the website. AI assistants compare sources; contradictions make them hedge or skip you.
6. **Mentions on other sites:** Himachal Tourism listings, local tour operators, travel bloggers, wedding and event planners.
   AI assistants lean on pages that other trusted sites mention.
7. **Publish regularly:** one journal post a week, written answer-first, with your own photos and links to your rooms and FAQs.
   Write 6-8 weeks before each season (April for May-June, October for December-January).

## Test your AI visibility every month (about 10 minutes)
Ask each of these in ChatGPT, Gemini, Perplexity, Copilot and Google (AI Overviews) and note whether the hotel is named,
whether the facts are right, and which site is cited:
- Best hotels in Dalhousie with mountain view
- Hotels near Khajjiar
- Where to stay in Dalhousie for a group with bonfire
- Best family hotel in Dalhousie
- Hotel Luxe Vista Dalhousie By Snow Crest: rooms, rates, check-in time
- When does it snow in Dalhousie and where should I stay?

Write down the result in a sheet. If a fact is wrong, find where that wrong fact comes from (usually an old listing) and fix the source.

## Honest limits
Nobody can guarantee a place in an AI answer or a ranking. These steps make the hotel easy to find, easy to understand and
consistent, which is what search and answer engines reward.
