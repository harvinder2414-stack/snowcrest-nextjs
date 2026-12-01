import Photo from "./Photo";
import ScenicArt from "./ScenicArt";
import DuplexArt from "./DuplexArt";
import { getRoomPhotos } from "@/lib/rooms";

// Shows a room's lead photo (the first key in its `photos` list in
// lib/rooms.js). Falls back to an illustration only if a room has no photos.
export default function RoomVisual({ room, tone = "dusk", seed = 1, sizes, priority = false }) {
  const [lead] = getRoomPhotos(room);
  if (lead) {
    return <Photo photo={lead} sizes={sizes} priority={priority} />;
  }
  if (room.slug === "duplex-room") {
    return <DuplexArt />;
  }
  return <ScenicArt tone={tone} seed={seed} />;
}
