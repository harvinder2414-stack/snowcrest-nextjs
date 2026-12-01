"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/track";

// Fires one `room_view` event when a room detail page is opened, so GA4 can
// report which rooms people look at before they call, WhatsApp or book.
export default function RoomViewTracker({ slug, name }) {
  useEffect(() => {
    trackEvent("room_view", { room_slug: slug, room_name: name });
  }, [slug, name]);
  return null;
}
