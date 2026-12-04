import Link from "next/link";
import RoomVisual from "@/components/RoomVisual";
import { BOOKING_ENGINE_URL } from "@/lib/config";

// One room, as a card: photo, name, view, guests, price, View Room + Book Now.
// Used on the homepage and the Rooms page, so both always look the same.
export default function RoomCard({ room, track = "rooms", priority = false }) {
  const href = `/rooms/${room.slug}`;
  return (
    <article className="room-card">
      <div className="room-art">
        <Link href={href} aria-label={`${room.name} room details`} className="room-art-link">
          <RoomVisual room={room} sizes="(min-width: 700px) 50vw, 100vw" priority={priority} />
        </Link>
      </div>
      <div className="room-info">
        <p className="tagline">{room.tagline}</p>
        <h3>
          <Link href={href} className="heading-link">
            {room.name}
          </Link>
        </h3>
        <div className="room-meta">
          <span>{room.view}</span>
          <span>{room.occupancy}</span>
        </div>
        <p className="room-price">{room.priceLabel}</p>
        <div className="room-actions">
          <Link href={href} className="btn btn--outline-ink">
            View Room
          </Link>
          <a
            href={BOOKING_ENGINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--copper"
            data-track={track}
            data-room={room.slug}
          >
            Book Now
          </a>
        </div>
      </div>
    </article>
  );
}
