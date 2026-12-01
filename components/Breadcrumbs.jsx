import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

// Visible breadcrumb trail + matching BreadcrumbList structured data.
// items: [{ name, path }] — the last item is the current page (not linked).
// Home is added automatically.
export default function Breadcrumbs({ items, dark = true }) {
  const trail = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <nav aria-label="Breadcrumb" className={`breadcrumbs ${dark ? "breadcrumbs--dark" : ""}`}>
        <ol>
          {trail.map((item, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={item.path}>
                {last ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <Link href={item.path}>{item.name}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
