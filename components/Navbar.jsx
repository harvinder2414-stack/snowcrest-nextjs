"use client";

import { useState } from "react";
import Link from "next/link";
import { BOOKING_ENGINE_URL, TEL_LINK, HOTEL_PHONE_DISPLAY, whatsappLink } from "@/lib/config";

// Header links, in the order a guest decides: rooms → photos → where it is →
// price → trip planning → contact. "About Us" stays in the mobile menu and
// footer so the desktop header doesn't wrap next to the Call/Book buttons.
const LINKS = [
  { href: "/rooms", label: "Rooms" },
  { href: "/gallery", label: "Gallery" },
  { href: "/luxe-vista", label: "Location" },
  { href: "/offers", label: "Offers" },
  { href: "/blog", label: "Travel Guide" },
  { href: "/contact", label: "Contact" },
];
const MOBILE_EXTRA = [{ href: "/about", label: "About Us" }];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="container">
        <Link href="/" className="nav-mark" aria-label="Hotel Luxe Vista Dalhousie By Snow Crest, home">
          Hotel Luxe Vista
          <span className="nav-mark-byline">Dalhousie By Snow Crest</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <a href={TEL_LINK} className="nav-call" data-track="navbar">
            Call {HOTEL_PHONE_DISPLAY}
          </a>
          <a
            href={BOOKING_ENGINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--copper nav-book-btn"
            data-track="navbar"
          >
            Book Direct
          </a>
          <button
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="nav-mobile" aria-label="Mobile">
          {[...LINKS, ...MOBILE_EXTRA].map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a href={TEL_LINK} data-track="mobile_menu">
            Call {HOTEL_PHONE_DISPLAY}
          </a>
          <a
            href={whatsappLink("Hi, I'd like to check availability at Hotel Luxe Vista Dalhousie By Snow Crest.")}
            target="_blank"
            rel="noopener noreferrer"
            data-track="mobile_menu"
          >
            WhatsApp us
          </a>
        </nav>
      )}
    </header>
  );
}
