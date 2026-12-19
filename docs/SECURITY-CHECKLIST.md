# Security checklist — Hotel Luxe Vista Dalhousie By Snow Crest

Last reviewed: December 2026

## 1. Upgrade Next.js (most important)
The site runs **Next.js 14.2.35**. Next.js 14 is no longer supported (end of life since 26 Oct 2025),
and security fixes published in 2026 are only available for Next.js 15 and 16. Move to **Next.js 16**
(Active LTS) — Next.js 15 stops getting security fixes on 31 Jan 2027.

The code is already prepared (page `params` are awaited, which works on 14, 15 and 16). Do the upgrade on a branch:

1. `git checkout -b nextjs-upgrade`
2. `npx @next/codemod@latest upgrade` (or `npm install next@latest react@latest react-dom@latest`)
3. `npm run build` and fix anything it reports. Next.js 16 needs Node 20.9 or newer.
4. `package.json`: remove the `"lint"` script (`next lint` no longer exists in Next.js 16).
5. Push the branch, open the Vercel Preview link, and test: homepage, rooms, a blog post, the booking bar,
   the contact form, `/admin/blog`, `/faq`, and the Google Analytics events (GA4 -> Realtime).
6. Merge only after everything works. Commit the updated `package-lock.json` too.

In Vercel -> Settings -> General, keep **Node.js Version** on a current supported release (22 or newer).

## 2. Protect the accounts (this is where most small-business sites get hacked)
Turn on 2-step verification on: GitHub, Vercel, Google (Business Profile, Search Console, Analytics, Cloud),
the domain registrar, the booking-engine login and the hotel email. Use a different long password for each.
Remove people who no longer work with you from every one of these.

## 3. Secrets
- Never put keys or passwords in the code. They live only in Vercel -> Environment Variables.
- `ADMIN_PASSWORD`: 16+ characters, not used anywhere else.
- `GITHUB_TOKEN`: fine-grained, this repository only, "Contents: Read and write". Set an expiry and renew it.
- `GOOGLE_PLACES_API_KEY`: restrict it to "Places API (New)" only and set a billing budget alert.
- If a key is ever shared by mistake, delete it and create a new one.

## 4. What the site already does
- Security headers on every page (Content-Security-Policy, HSTS, X-Frame-Options, nosniff, Referrer-Policy,
  Permissions-Policy, COOP) — see `next.config.js`. If you add a new third-party widget, add its address to the CSP.
- The team blog page locks out an address after 5 wrong passwords for 15 minutes, compares passwords safely,
  accepts only real JPG/PNG/WebP photos, and never overwrites an existing post.
- The booking-request endpoint accepts small requests only, trims every field, blocks simple spam bots,
  allows 5 requests a minute per visitor, and keeps names, phone numbers and emails out of the logs.
- `/admin` and `/api` are hidden from search engines. `/.well-known/security.txt` tells researchers how to report a problem.
- A privacy policy is at `/privacy-policy`. Have it checked against how you actually handle guest data.

## 5. Known limits
- Blog posts are trusted content (only people with the admin password and GitHub access can add them), so post HTML is not
  filtered. Keep the admin password and GitHub access private.
- The CSP allows inline scripts (`'unsafe-inline'`), which Next.js needs unless you add per-request nonces.
- The in-memory lockout is a speed bump on serverless hosting, not a hard wall.

## 6. Check the live site yourself (free)
- https://securityheaders.com — enter the site address; aim for an A.
- https://www.ssllabs.com/ssltest/ — certificate and HTTPS setup.
- https://observatory.mozilla.org — overall web-security score.
- Google Search Console -> Security issues: should say "No issues detected".
- Email: ask your domain/email provider to set up SPF, DKIM and DMARC so nobody can send mail pretending to be you.
