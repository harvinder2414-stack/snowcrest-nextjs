import Breadcrumbs from "@/components/Breadcrumbs";
import { HOTEL_NAME, HOTEL_EMAIL, HOTEL_PHONE_DISPLAY, HOTEL_FULL_ADDRESS } from "@/lib/config";
import { withSocial } from "@/lib/seo";

export const metadata = withSocial({
  title: "Privacy Policy",
  description: `How ${HOTEL_NAME} handles the personal information you share when you enquire, book or browse our website.`,
  alternates: { canonical: "/privacy-policy" },
});

const UPDATED = "December 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Privacy policy", path: "/privacy-policy" }]} />
          <h1>Privacy policy</h1>
          <p>How we handle the personal information you share with us. Last updated {UPDATED}.</p>
        </div>
      </section>

      <section className="section section--linen-soft">
        <div className="container">
          <div className="post-body">
            <h2>Who we are</h2>
            <p>
              This website is run by {HOTEL_NAME}, {HOTEL_FULL_ADDRESS}. You can reach us at {HOTEL_EMAIL} or{" "}
              {HOTEL_PHONE_DISPLAY}.
            </p>

            <h2>What we collect, and why</h2>
            <ul>
              <li>
                <strong>Enquiry and booking-request form:</strong> your name, phone number, email (optional), dates, number
                of guests, room choice and any message. We use it only to answer your enquiry and arrange your stay. The
                form prepares a WhatsApp message and an email for you to send; the details are also passed to our website
                server so the request can be acknowledged. We do not keep your name, phone number or email in our website
                logs.
              </li>
              <li>
                <strong>When you call, WhatsApp or email us:</strong> whatever you choose to share, used to reply and to
                manage your booking.
              </li>
              <li>
                <strong>Online booking:</strong> bookings made through our booking engine are handled by that provider,
                under its own privacy policy, so it can take and confirm your reservation.
              </li>
              <li>
                <strong>Website usage:</strong> we may use Google Analytics to count visits and to see how often the call,
                WhatsApp and booking buttons are used. It uses cookies and collects usage data such as pages viewed and
                device type, not your name or phone number.
              </li>
              <li>
                <strong>Technical logs:</strong> our hosting provider records technical information such as IP address and
                browser type to keep the site running and secure.
              </li>
            </ul>

            <h2>Content from other services</h2>
            <p>
              Our contact page shows a Google Map, and our homepage shows ratings and reviews from Google and Tripadvisor.
              These services may set their own cookies or collect data under their own privacy policies.
            </p>

            <h2>Who we share it with</h2>
            <p>
              Only the service providers needed to run the website and handle your request: our hosting provider, analytics,
              our booking engine, and WhatsApp or email providers. We do not sell your personal information.
            </p>

            <h2>How long we keep it</h2>
            <p>
              Only as long as needed to handle your enquiry or booking, and for any accounting or legal records we are
              required to keep.
            </p>

            <h2>Your choices</h2>
            <p>
              You can ask us what we hold about you, ask us to correct it or delete it, or ask us to stop contacting you,
              by writing to {HOTEL_EMAIL}. You can also block or delete cookies in your browser settings. We handle
              personal data in line with applicable Indian law.
            </p>

            <h2>Children</h2>
            <p>This website is meant for adults making travel plans. We do not knowingly collect information from children.</p>

            <h2>Changes</h2>
            <p>If we change this policy we will update the date at the top of this page.</p>
          </div>
        </div>
      </section>
    </>
  );
}
