import Link from "next/link";
import RoomCard from "@/components/RoomCard";
import JsonLd from "@/components/JsonLd";
import { collectionSchema } from "@/lib/schema";
import FAQAccordion from "@/components/FAQAccordion";
import { pickFaqs, roomsFaqIds } from "@/lib/faqData";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactActions from "@/components/ContactActions";
import { rooms } from "@/lib/rooms";
import { withSocial } from "@/lib/seo";

export const metadata = withSocial({
  title: "Hotel Rooms in Dalhousie",
  description: "Mountain view rooms in Dalhousie at Hotel Luxe Vista Dalhousie By Snow Crest, Banikhet — 27 hotel rooms across four categories, starting from ₹2,300 a night.",
  alternates: { canonical: "/rooms" },
});

export default function RoomsPage() {
  return (
    <>
      <JsonLd
        data={collectionSchema({
          name: "Rooms at Hotel Luxe Vista Dalhousie By Snow Crest",
          description: "The four room categories at the hotel.",
          path: "/rooms",
          items: rooms.map((r) => ({ name: r.name, path: `/rooms/${r.slug}` })),
        })}
      />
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
      <section className="section section--linen section--flush-bottom">
        <div className="container">
          <h2>Compare the four room categories</h2>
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
          <div className="room-grid">
            {rooms.map((room, i) => (
              <div key={room.slug} id={room.slug}>
                <RoomCard room={room} track="rooms_list" priority={i < 2} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--linen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Room questions</p>
            <h2>Choosing a room</h2>
          </div>
          <FAQAccordion items={pickFaqs(roomsFaqIds)} />
          <p className="section-cta-left">
            <Link href="/faq" className="text-link">All hotel FAQs →</Link>
          </p>
        </div>
      </section>

      <section className="section section--night section--cta">
        <div className="container">
          <h2>
            Not sure which room fits?
          </h2>
          <p>
            Tell us your dates and who is travelling, and we&apos;ll suggest the right room.
          </p>
          <ContactActions
            dark
            center
            track="rooms_footer"
            message="Hi, which room at Hotel Luxe Vista Dalhousie By Snow Crest would suit us? Dates: ___ . Guests: ___ ."
          />
        </div>
      </section>
    </>
  );
}
