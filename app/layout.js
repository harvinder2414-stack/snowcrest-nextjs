import { Fraunces, Manrope } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBookBar from "@/components/StickyBookBar";
import MobileActionBar from "@/components/MobileActionBar";
import Analytics from "@/components/Analytics";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/config";
import { hotelSchema } from "@/lib/schema";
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
    default: "Hotel Luxe Vista by Snow Crest | Mountain View Hotel in Dalhousie",
    template: "%s | Hotel Luxe Vista by Snow Crest",
  },
  description:
    "Stay at Hotel Luxe Vista by Snow Crest, a mountain view hotel in Banikhet near Dalhousie. Enjoy comfortable rooms, private balconies, mountain views and easy access to Dalhousie and Khajjiar.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  // Google Search Console: set NEXT_PUBLIC_GSC_VERIFICATION to the code from
  // the "HTML tag" verification method (only needed if the domain is not
  // already verified by DNS).
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
  openGraph: {
    siteName: "Hotel Luxe Vista by Snow Crest",
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    title: "Hotel Luxe Vista by Snow Crest | Mountain View Hotel in Dalhousie",
    description:
      "Stay at Hotel Luxe Vista by Snow Crest, a mountain view hotel in Banikhet near Dalhousie. Enjoy comfortable rooms, private balconies, mountain views and easy access to Dalhousie and Khajjiar.",
    images: [{ url: "/images/hotel-exterior.webp", width: 1360, height: 908, alt: "Hotel Luxe Vista by Snow Crest, a hotel in Banikhet near Dalhousie" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Luxe Vista by Snow Crest | Mountain View Hotel in Dalhousie",
    description:
      "Stay at Hotel Luxe Vista by Snow Crest, a mountain view hotel in Banikhet near Dalhousie. Enjoy comfortable rooms, private balconies, mountain views and easy access to Dalhousie and Khajjiar.",
    images: ["/images/hotel-exterior.webp"],
  },
};

// Hotel structured data now lives in lib/schema.js (one entity, stable @id,
// shared with blog posts). Edit facts there or in lib/config.js.

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <head>
        <JsonLd data={hotelSchema} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <StickyBookBar />
        <MobileActionBar />
        <Analytics />
      </body>
    </html>
  );
}
