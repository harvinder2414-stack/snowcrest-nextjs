import ContactActions from "@/components/ContactActions";

// Dark closing band with the three actions: Book, WhatsApp, Call.
export default function CtaBand({ eyebrow, title, text, message, track = "cta_band" }) {
  return (
    <section className="section section--night section--cta">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        <ContactActions dark center track={track} message={message} />
      </div>
    </section>
  );
}
