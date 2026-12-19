import { NextResponse } from "next/server";
import { clientIp, hits, addHit } from "@/lib/rateLimit";

// Receives the booking-request form. The real request reaches the hotel through
// WhatsApp / email (the form opens both), so this endpoint only needs to
// acknowledge it safely. It is public, so it is locked down:
//   - small requests only, known fields only, every value trimmed and shortened
//   - a hidden "website" field catches simple spam bots
//   - at most 5 requests per minute per visitor
//   - the log line has NO name, phone or email (personal data stays out of logs)
//
// To email requests automatically later, add RESEND_API_KEY in Vercel and send the
// cleaned `fields` below with Resend. Escape any value before putting it in HTML.

const MAX_BODY_BYTES = 8000;
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 5;
const LIMITS = { name: 80, phone: 30, email: 120, checkin: 12, checkout: 12, guests: 12, roomType: 60, message: 1000 };

function clean(value, max) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, max);
}

export async function POST(request) {
  const key = `booking:${clientIp(request)}`;
  if (hits(key, WINDOW_MS) >= MAX_PER_WINDOW) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  addHit(key, WINDOW_MS);

  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request too large" }, { status: 413 });
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(data.website, 50)) {
    return NextResponse.json({ ok: true });
  }

  const fields = {};
  for (const [name, max] of Object.entries(LIMITS)) fields[name] = clean(data[name], max);

  if (!fields.name || !fields.phone) {
    return NextResponse.json({ ok: false, error: "Name and phone are required" }, { status: 400 });
  }

  // No personal details in the log.
  console.log("Booking request received", {
    checkin: fields.checkin,
    checkout: fields.checkout,
    guests: fields.guests,
    roomType: fields.roomType,
  });

  return NextResponse.json({ ok: true });
}
