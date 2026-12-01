import { faqs } from "@/lib/faqs";

// items: optional custom list (used on the family / couple / group pages).
export default function FAQAccordion({ items = faqs }) {
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <details key={item.question} className="faq-item" {...(i === 0 ? { open: true } : {})}>
          <summary>
            <span>{item.question}</span>
            <span className="faq-icon" aria-hidden="true">
              +
            </span>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
