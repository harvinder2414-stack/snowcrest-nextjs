import Link from "next/link";
import Photo from "@/components/Photo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactActions from "@/components/ContactActions";
import { photos, galleryGroups } from "@/lib/photos";
import { getRoomBySlug } from "@/lib/rooms";
import { BOOKING_ENGINE_URL } from "@/lib/config";

export const metadata = {
  title: "Photo Gallery: Rooms, Views & Hotel",
  description:
    "Real photos of Hotel Luxe Vista by Snow Crest in Banikhet, near Dalhousie: the King Mountain View room, King Room with Balcony, Family Suite, Duplex Room and the mountain views.",
  alternates: { canonical: "/gallery" },
  openGraph: { images: [{ url: photos.kmv2.src, width: photos.kmv2.width, height: photos.kmv2.height, alt: photos.kmv2.alt }] },
};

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
                    <div className="inline-links" style={{ marginTop: 0 }}>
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

      <section className="section section--night" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)", maxWidth: "32rem", margin: "0 auto 1rem" }}>
            Like what you see?
          </h2>
          <p style={{ color: "var(--mist-soft)", maxWidth: "30rem", margin: "0 auto" }}>
            Check live availability, or send us your dates on WhatsApp.
          </p>
          <ContactActions dark center track="gallery_footer" />
        </div>
      </section>
    </>
  );
}
