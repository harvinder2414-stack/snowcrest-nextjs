"use client";

import { useEffect } from "react";
import Script from "next/script";
import { trackEvent } from "@/lib/track";
import { HOTEL_WHATSAPP } from "@/lib/config";

// Set ONE of these in Vercel -> Settings -> Environment Variables:
//   NEXT_PUBLIC_GA_ID   = your GA4 Measurement ID (looks like G-XXXXXXXXXX)  <- simplest
//   NEXT_PUBLIC_GTM_ID  = your Google Tag Manager ID (looks like GTM-XXXXXXX)
// If both are set, GTM is used and GA_ID is ignored (prevents double counting).
const RAW_GA = process.env.NEXT_PUBLIC_GA_ID || "";
const RAW_GTM = process.env.NEXT_PUBLIC_GTM_ID || "";
const ID_PATTERN = /^[A-Za-z0-9-]+$/;
const GTM_ID = ID_PATTERN.test(RAW_GTM) ? RAW_GTM : "";
const GA_ID = !GTM_ID && ID_PATTERN.test(RAW_GA) ? RAW_GA : "";

export default function Analytics() {
  // One listener for the whole site: any call, WhatsApp or booking-engine
  // link is tracked automatically, so new buttons need no extra code.
  useEffect(() => {
    function onClick(e) {
      const target = e.target;
      const link = target && target.closest ? target.closest("a[href]") : null;
      if (!link) return;

      const href = link.getAttribute("href") || "";
      let name = null;
      if (href.startsWith("tel:")) {
        name = "phone_click";
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
        // A "share this article" link is not an enquiry to the hotel.
        if (!href.includes(HOTEL_WHATSAPP)) return;
        name = "whatsapp_click";
      } else if (href.includes("letsbook.me")) {
        name = "booking_engine_click";
      } else if (href.startsWith("/contact") || link.getAttribute("data-cta") === "booking") {
        // An on-site step towards booking (e.g. "Send an enquiry" on a room
        // page). Outbound booking-engine clicks are counted separately above.
        name = "booking_cta_click";
      }
      if (!name) return;

      const params = {
        // query string removed on purpose, so no pre-filled text is sent
        link_url: href.split("?")[0].slice(0, 120),
        link_location: link.getAttribute("data-track") || "page",
      };
      const room = link.getAttribute("data-room");
      if (room) params.room_slug = room;
      trackEvent(name, params);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}
      {GTM_ID && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
    </>
  );
}
