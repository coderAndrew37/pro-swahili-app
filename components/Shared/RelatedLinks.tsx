import Link from "next/link";
import { RELATED_LEARNING_LINKS } from "@/lib/constants/routes";

type RelatedLinksProps = {
  excludeHref?: string;
  heading?: string;
};

export function RelatedLinks({
  excludeHref,
  heading = "Explore Swahili learning paths",
}: RelatedLinksProps) {
  const items = RELATED_LEARNING_LINKS.filter(
    (item) => item.href !== excludeHref,
  );

  return (
    <section
      aria-labelledby="related-links-heading"
      className="section border-t border-border"
    >
      <div className="container-x">
        <h2 id="related-links-heading" className="h-section text-2xl mb-6">
          {heading}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="card p-5 block hover:border-accent transition-colors"
            >
              <p className="font-semibold text-ink">{item.label}</p>
              <p className="text-sm text-muted mt-1">{item.note}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
