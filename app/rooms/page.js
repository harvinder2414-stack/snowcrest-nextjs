import Link from "next/link";
import RoomVisual from "@/components/RoomVisual";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactActions from "@/components/ContactActions";
import { rooms } from "@/lib/rooms";
import { BOOKING_ENGINE_URL } from "@/lib/config";

export const metadata = {
  title: "Hotel Rooms in Dalhousie | Mountain View Rooms",
  description: "Mountain view rooms in Dalhousie at Hotel Luxe Vista by Snow Crest, Banikhet — 27 hotel rooms across four categories, starting from ₹2,300 a night.",
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Rooms", path: "/rooms" }]} />
          <p className="eyebrow">Stay</p>
          <h1>Hotel rooms in Dalhousie, with the mountains where you&apos;d want them</h1>
          <p>
            27 mountain view rooms across four categories at our hotel in
            Banikhet, near Dalhousie, starting from ₹2,300 a night. Every
            room is verified in person and every photo shows the actual
            room.
          </p>
        </div>
      </section>

      {/* At-a-glance comparison: answers "what room categories are available?" */}
      <section className="section section--linen" style={{ paddingBottom: "1rem" }}>
        <div className="container">
          <h2 style={{ fontSize: "1.6rem", marginBottom: "1rem" }}>Compare the four room categories</h2>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Room</th>
                  <th scope="col">View</th>
                  <th scope="col">Guests</th>
                  <th scope="col">Rate</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room.slug}>
                    <th scope="row">
                      <Link href={`/rooms/${room.slug}`} className="heading-link">{room.name}</Link>
                    </th>
                    <td data-label="View">{room.view}</td>
                    <td data-label="Guests">{room.occupancy}</td>
                    <td data-label="Rate">{room.priceLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          {rooms.map((room, i) => (
            <div key={room.slug} className={`room-row ${i % 2 === 1 ? "room-row--reverse" : ""}`} id={room.slug}>
              <div className="room-art">
                <Link href={`/rooms/${room.slug}`} aria-label={`${room.name} room details`} className="room-art-link">
                  <RoomVisual room={room} tone={["dusk", "copper", "spruce", "dawn"][i % 4]} seed={i + 10} priority={i === 0} />
                </Link>
              </div>
              <div className="room-info">
                <p className="tagline">{room.tagline}</p>
                <h2 style={{ fontSize: "clamp(1.5rem, 2.6vw, 2rem)" }}>
                  <Link href={`/rooms/${room.slug}`} className="heading-link">{room.name}</Link>
                </h2>
                <div className="room-meta">
                  <span>{room.view}</span>
                  <span>{room.occupancy}</span>
                </div>
                <p>{room.blurb}</p>
                <p className="room-price" style={{ marginTop: "1rem" }}>{room.priceLabel}</p>
                <div className="room-actions">
                  <a
                    href={BOOKING_ENGINE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--copper"
                    data-track="rooms_list"
                    data-room={room.slug}
                  >
                    Check dates
                  </a>
                  <Link href={`/rooms/${room.slug}`} className="text-link">
                    Room details &amp; photos →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--night" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)", maxWidth: "32rem", margin: "0 auto 1rem" }}>
            Not sure which room fits?
          </h2>
          <p style={{ color: "var(--mist-soft)", maxWidth: "30rem", margin: "0 auto" }}>
            Tell us your dates and who is travelling, and we&apos;ll suggest the right room.
          </p>
          <ContactActions
            dark
            center
            track="rooms_footer"
            message="Hi, which room at Hotel Luxe Vista by Snow Crest would suit us? Dates: ___ . Guests: ___ ."
          />
        </div>
      </section>
    </>
  );
}
