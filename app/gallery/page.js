import Link from "next/link";
import Photo from "@/components/Photo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactActions from "@/components/ContactActions";
import { photos, galleryGroups } from "@/lib/photos";
import { slot } from "@/lib/imageSlots";
import { getRoomBySlug } from "@/lib/rooms";
import { BOOKING_ENGINE_URL } from "@/lib/config";
import { withSocial } from "@/lib/seo";

export const metadata = withSocial({
  title: "Photo Gallery: Rooms, Views & Hotel",
  description:
    "Photos of Hotel Luxe Vista Dalhousie By Snow Crest in Banikhet: King Mountain View, King Room with Balcony, Family Suite, Duplex Room and mountain views.",
  alternates: { canonical: "/gallery" },
  openGraph: { images: [{ url: slot("shareImage").src, width: slot("shareImage").width, height: slot("shareImage").height, alt: slot("shareImage").alt }] },
});

export default function GalleryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Gallery", path: "/gallery" }]} />
          <p className="eyebrow">Gallery</p>
          <h1>Photos of Hotel Luxe Vista, room by room</h1>
          <p>Every photo here shows the actual hotel and its rooms in Banikhet, near Dalhousie.</p>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          {galleryGroups.map((group, gi) => {
            const room = group.room ? getRoomBySlug(group.room) : null;
            return (
              <div className="gallery-group" id={group.id} key={group.id}>
                <div className="gallery-group-head">
                  <h2>{group.title}</h2>
                  {room && (
                    <div className="inline-links">
                      <Link href={`/rooms/${room.slug}`} className="text-link">
                        Room details
                      </Link>
                      <a
                        href={BOOKING_ENGINE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                        data-track="gallery"
                        data-room={room.slug}
                      >
                        Check dates →
                      </a>
                    </div>
                  )}
                </div>
                <div className="gallery-grid">
                  {group.keys.map((key, i) => {
                    const photo = photos[key];
                    return (
                      <figure key={key}>
                        <div className="gallery-frame">
                          <Photo
                            photo={photo}
                            sizes="(min-width: 860px) 33vw, 50vw"
                            priority={gi === 0 && i < 2}
                          />
                        </div>
                        <figcaption>{photo.alt}</figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--night section--cta">
        <div className="container">
          <h2>
            Like what you see?
          </h2>
          <p>
            Check live availability, or send us your dates on WhatsApp.
          </p>
          <ContactActions dark center track="gallery_footer" />
        </div>
      </section>
    </>
  );
}
