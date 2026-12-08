import { quickFacts, FACTS_REVIEWED } from "@/lib/facts";

// "Quick facts" panel: the hotel's key facts as plain label/value pairs.
// Built from lib/facts.js, so it never disagrees with FAQs or llms.txt.
export default function FactBox({ title = "Quick facts" }) {
  return (
    <aside className="fact-box" aria-label={title}>
      <h2>{title}</h2>
      <dl className="facts">
        {quickFacts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="fact-box-note">Last reviewed {FACTS_REVIEWED}.</p>
    </aside>
  );
}
