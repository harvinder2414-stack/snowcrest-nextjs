import Link from "next/link";
import { faqs } from "@/lib/faqs";

// items: [{ question, answer, links?: [{ href, label }] }]
// openFirst: show the first answer expanded (good for the first thing people read).
// Answers are always in the page HTML (even when collapsed), so search engines
// and AI answer engines can read every one.
export default function FAQAccordion({ items = faqs, openFirst = false }) {
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <details className="faq-item" key={item.question} open={openFirst && i === 0 ? true : undefined}>
          <summary>
            <h3>{item.question}</h3>
            <span className="faq-icon" aria-hidden="true">+</span>
          </summary>
          <p>{item.answer}</p>
          {item.links && item.links.length > 0 && (
            <p className="faq-links">
              {item.links.map((l) => (
                <Link key={l.href} href={l.href} className="text-link">{l.label} →</Link>
              ))}
            </p>
          )}
        </details>
      ))}
    </div>
  );
}
