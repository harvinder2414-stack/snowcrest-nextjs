import Link from "next/link";
import { notFound } from "next/navigation";
import RoomVisual from "@/components/RoomVisual";
import Photo from "@/components/Photo";
import ContactActions from "@/components/ContactActions";
import Breadcrumbs from "@/components/Breadcrumbs";
import RoomViewTracker from "@/components/RoomViewTracker";
import { rooms, getRoomBySlug, getRoomPhotos, stayLabels } from "@/lib/rooms";
import { BOOKING_ENGINE_URL } from "@/lib/config";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export function generateMetadata({ params }) {
  const room = getRoomBySlug(params.slug);
  if (!room) return {};
  const [lead] = getRoomPhotos(room);
  return {
    title: room.h1,
    description: room.blurb,
    alternates: { canonical: `/rooms/${room.slug}` },
    openGraph: lead
      ? { images: [{ url: lead.src, width: lead.width, height: lead.height, alt: lead.alt }] }
      : undefined,
  };
}

export default function RoomDetailPage({ params }) {
  const room = getRoomBySlug(params.slug);
  if (!room) notFound();

  const roomPhotos = getRoomPhotos(room);
  const morePhotos = roomPhotos.slice(1);
  const otherRooms = rooms.filter((r) => r.slug !== room.slug).slice(0, 3);

  return (
    <>
      <RoomViewTracker slug={room.slug} name={room.name} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Rooms", path: "/rooms" }, { name: room.name, path: `/rooms/${room.slug}` }]} />
          <p className="eyebrow">{room.tagline}</p>
          <h1>{room.h1}</h1>
          <p>{room.blurb}</p>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          <div className="split split--top">
            <div className="split-media">
              <div className="room-gallery-lead">
                <RoomVisual room={room} tone="dusk" seed={room.slug.length + 5} priority sizes="(min-width: 860px) 50vw, 100vw" />
              </div>
              {morePhotos.length > 0 && (
                <div className="room-gallery-grid">
                  {morePhotos.map((photo) => (
                    <figure key={photo.src}>
                      <Photo photo={photo} sizes="(min-width: 860px) 17vw, 33vw" />
                    </figure>
                  ))}
                </div>
              )}
              <p style={{ marginTop: "0.75rem" }}>
                <Link href={`/gallery#${room.slug}`} className="text-link">
                  See all {room.name} photos →
                </Link>
              </p>
            </div>
            <div className="split-copy">
              <div className="room-meta" style={{ marginBottom: "1.25rem" }}>
                <span>{room.view}</span>
                <span>{room.occupancy}</span>
              </div>
              <p className="room-price">{room.priceLabel}</p>

              <h2 style={{ fontSize: "1.3rem", marginTop: "1.5rem" }}>In this room</h2>
              <ul className="feature-list">
                {room.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              {/* Primary action: live availability on the booking engine. */}
              <div className="room-actions" style={{ marginTop: "2rem" }}>
                <a
                  href={BOOKING_ENGINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--copper"
                  data-track="room_page_primary"
                  data-room={room.slug}
                >
                  Check dates &amp; book direct
                </a>
                <Link
                  href={`/contact?room=${room.slug}`}
                  className="text-link"
                  data-track="room_page"
                  data-room={room.slug}
                >
                  Send an enquiry →
                </Link>
              </div>
              <p style={{ marginTop: "1.25rem", fontSize: "0.95rem", color: "var(--ink-soft)" }}>
                Questions about this room? Call or WhatsApp and talk to the hotel directly.
              </p>
              <ContactActions
                track="room_page"
                room={room.slug}
                showBook={false}
                message={`Hi, I'd like to check availability for the ${room.name} at Hotel Luxe Vista by Snow Crest. Dates: ___ .`}
              />

              {room.stays && room.stays.length > 0 && (
                <p style={{ marginTop: "1.5rem", fontSize: "0.95rem" }}>
                  Good for:{" "}
                  {room.stays.map((s, i) => (
                    <span key={s}>
                      {i > 0 && ", "}
                      <Link href={`/${s}`} className="text-link">
                        {stayLabels[s]}
                      </Link>
                    </span>
                  ))}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--linen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Compare rooms</p>
            <h2 style={{ fontSize: "1.6rem" }}>Other rooms at Luxe Vista</h2>
          </div>
          <div className="related-rooms">
            {otherRooms.map((r) => (
              <Link key={r.slug} href={`/rooms/${r.slug}`} className="related-room">
                <div className="related-room-art">
                  <RoomVisual room={r} tone="copper" seed={r.slug.length + 20} sizes="(min-width: 860px) 30vw, 100vw" />
                </div>
                <div>
                  <h3>{r.name}</h3>
                  <span className="room-price">{r.priceLabel}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="inline-links">
            <Link href="/rooms" className="text-link">All rooms &amp; rates →</Link>
            <Link href="/luxe-vista" className="text-link">Location &amp; getting here →</Link>
            <Link href="/#faq" className="text-link">Hotel FAQs →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
