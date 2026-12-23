import { Fraunces, Manrope } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import Analytics from "@/components/Analytics";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/config";
import { hotelSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// SITE_URL now lives in lib/config.js (one place for the whole site).
// Update it there the day the site moves to a different domain.

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hotel Luxe Vista Dalhousie By Snow Crest | Mountain View Hotel",
    template: "%s | Hotel Luxe Vista Dalhousie",
  },
  description:
    "Hotel Luxe Vista Dalhousie By Snow Crest: a mountain view hotel in Banikhet near Dalhousie. 27 rooms from ₹2,300, private balconies and easy access to Khajjiar.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  // New posts reach readers and crawlers through the journal feed.
  alternates: { types: { "application/rss+xml": [{ url: "/feed.xml", title: "Hotel Luxe Vista travel journal" }] } },
  // Google Search Console: set NEXT_PUBLIC_GSC_VERIFICATION to the code from
  // the "HTML tag" verification method (only needed if the domain is not
  // already verified by DNS).
  // Bing Webmaster Tools (set NEXT_PUBLIC_BING_VERIFICATION) also covers Copilot and
  // other Bing-powered answer engines.
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION || process.env.NEXT_PUBLIC_BING_VERIFICATION
    ? {
        verification: {
          ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : {}),
          ...(process.env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } } : {}),
        },
      }
    : {}),
  openGraph: {
    siteName: "Hotel Luxe Vista Dalhousie By Snow Crest",
    type: "website",
    locale: "en_IN",
    // No url/title/description here on purpose: every page inherits this block,
    // so setting them here would make all pages share the homepage's preview.
    // Without them, WhatsApp/Facebook fall back to each page's own <title>
    // and description.
    images: [{ url: "/images/hotel-exterior.webp", width: 1360, height: 908, alt: "Hotel Luxe Vista Dalhousie By Snow Crest, a hotel in Banikhet near Dalhousie" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/hotel-exterior.webp"],
  },
};

// Hotel structured data now lives in lib/schema.js (one entity, stable @id,
// shared with blog posts). Edit facts there or in lib/config.js.

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable}`}>
      <head>
        <JsonLd data={hotelSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
        <Analytics />
      </body>
    </html>
  );
}
