// Adds the social-sharing (Open Graph / Twitter) tags to a page's metadata so
// every page shares with ITS OWN title, description and link — not the homepage's.
// Usage:  export const metadata = withSocial({ title, description, alternates: { canonical: "/x" } });
import { HOTEL_NAME } from "./config";

const BRAND_SUFFIX = "Hotel Luxe Vista Dalhousie";
const DEFAULT_IMAGE = {
  url: "/images/hotel-exterior.webp",
  width: 1360,
  height: 908,
  alt: `${HOTEL_NAME}, a hotel in Banikhet near Dalhousie`,
};

export function withSocial(meta) {
  const raw = typeof meta.title === "string" ? meta.title : meta.title && meta.title.absolute;
  const title = raw
    ? typeof meta.title === "string"
      ? `${raw} | ${BRAND_SUFFIX}`
      : raw
    : undefined;
  const url = meta.alternates && meta.alternates.canonical;
  const own = meta.openGraph || {};
  const images = own.images && own.images.length ? own.images : [DEFAULT_IMAGE];

  return {
    ...meta,
    openGraph: {
      type: "website",
      siteName: HOTEL_NAME,
      locale: "en_IN",
      ...(title ? { title } : {}),
      ...(meta.description ? { description: meta.description } : {}),
      ...(url ? { url } : {}),
      ...own,
      images,
    },
    twitter: {
      card: "summary_large_image",
      ...(title ? { title } : {}),
      ...(meta.description ? { description: meta.description } : {}),
      images: images.map((i) => i.url),
    },
  };
}
