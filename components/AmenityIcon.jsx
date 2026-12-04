// A tiny set of hand-drawn line icons used in "amenity" blocks across the
// site (Home's "Why choose us", Luxe Vista's "What to expect", About's "In
// practice"). One shared component keeps the visual language consistent —
// add a new `case` here rather than inlining a one-off SVG somewhere.

const ICONS = {
  heating: (
    <path d="M8 4c0 3-3 3-3 6s3 3 3 6-3 3-3 6M14 4c0 3-3 3-3 6s3 3 3 6-3 3-3 6M20 4c0 3-3 3-3 6s3 3 3 6-3 3-3 6" />
  ),
  person: (
    <>
      <circle cx="14" cy="9" r="4" />
      <path d="M5 25c0-5 4-9 9-9s9 4 9 9" />
    </>
  ),
  mountain: (
    <path d="M3 22 L10 10 L14 16 L18 6 L25 22 Z" />
  ),
  receipt: (
    <>
      <path d="M7 3h14v22l-3-2-3 2-3-2-3 2-3-2-2 2V3z" />
      <path d="M10 9h8M10 13h8M10 17h5" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="8" width="22" height="15" rx="2" />
      <circle cx="14" cy="15.5" r="4.5" />
      <path d="M10 8l2-3h4l2 3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="22" height="19" rx="2" />
      <path d="M3 11h22M9 3v4M19 3v4" />
    </>
  ),
  chat: (
    <path d="M4 6h20v13H11l-5 5v-5H4z" />
  ),
  bed: (
    <>
      <path d="M3 22V7M3 17h22v5M25 17v-3a3 3 0 0 0-3-3H12v6" />
      <circle cx="7.5" cy="13" r="2" />
    </>
  ),
  dining: (
    <path d="M9 3v8M6 3v5a3 3 0 0 0 6 0V3M9 11v14M20 3c-3 2-3 7-3 9h3v13" />
  ),
  car: (
    <>
      <path d="M4 18l2-6a2 2 0 0 1 2-1.5h12a2 2 0 0 1 2 1.5l2 6v5h-3v-2H7v2H4z" />
      <circle cx="9" cy="17" r="1" />
      <circle cx="19" cy="17" r="1" />
    </>
  ),
  wifi: (
    <>
      <path d="M3 11a16 16 0 0 1 22 0M7 15a10 10 0 0 1 14 0M11 19a4 4 0 0 1 6 0" />
      <circle cx="14" cy="23" r="1" />
    </>
  ),
  fire: (
    <path d="M14 3c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 4 4 1-3 1-6 0-9z" />
  ),
  music: (
    <>
      <path d="M10 22V7l12-3v15" />
      <circle cx="7.5" cy="22" r="2.5" />
      <circle cx="19.5" cy="19" r="2.5" />
    </>
  ),
  balcony: (
    <path d="M4 11h20M4 11v11M9.5 11v11M14 11v11M18.5 11v11M24 11v11M3 22h22M7 11V7h14v4" />
  ),
  lift: (
    <>
      <rect x="6" y="4" width="16" height="20" rx="1.5" />
      <path d="M14 4v20M10.5 11l-1.5-2-1.5 2M17.5 17l1.5 2 1.5-2" />
    </>
  ),
  clock: (
    <>
      <circle cx="14" cy="14" r="9" />
      <path d="M14 8.5V14l3.5 2" />
    </>
  ),
  badge: (
    <>
      <circle cx="14" cy="12" r="8" />
      <path d="M10 22l-2 5 6-3 6 3-2-5" />
    </>
  ),
};

export default function AmenityIcon({ name }) {
  return (
    <svg
      className="amenity-icon"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {ICONS[name] || ICONS.badge}
    </svg>
  );
}
