/** @type {import('next').NextConfig} */

const isProd = process.env.NODE_ENV === "production";

// Content-Security-Policy: tells the browser which sites this page may load
// things from, so injected scripts or stray third-party content are blocked.
// Everything the site really uses is listed: its own files, Google Analytics,
// the Google Maps embed on /contact and Tripadvisor's rating graphics.
// If you add a new third-party widget, add its address here.
const csp = [
  "default-src 'self'",
  // 'unsafe-inline' is needed for Next.js's own small inline scripts and the SEO JSON-LD blocks.
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://*.tripadvisor.com https://*.tacdn.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://letsbook.me https://wa.me",
  "frame-ancestors 'none'",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Always use https for a year (the site is https-only).
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  // Nobody may put this site inside a frame (stops click-jacking).
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig = {
  // Don't advertise the framework in the "X-Powered-By" header.
  poweredByHeader: false,
  // Serve photos as AVIF first, WebP as fallback, resized per device.
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};
module.exports = nextConfig;
