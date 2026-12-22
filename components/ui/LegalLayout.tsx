import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { ArrowRight } from "@/components/ui/Icons";
import { LegalProse, type LegalSection } from "@/components/ui/LegalProse";
import { CONTACT_EMAIL, SITE } from "@/lib/constants/site";

interface Props {
  title: string;
  description: string; // also used as the intro paragraph
  lastUpdated: string;
  sections: readonly LegalSection[];
  relatedLink: { href: string; label: string };
}

export const LegalLayout = ({
  title,
  description,
  lastUpdated,
  sections,
  relatedLink,
}: Props) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: `${SITE.url}${relatedLink.href === "/privacy-policy" ? "/terms-of-service" : "/privacy-policy"}`,
    description,
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    dateModified: lastUpdated,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="bg-card border-b border-border">
        <div className="container-x py-14 lg:py-16 max-w-5xl">
          <p className="eyebrow mb-3">Legal</p>
          <h1 className="h-display">{title}</h1>
          <p className="mt-3 text-muted text-sm">
            Last updated: <time dateTime={lastUpdated}>{lastUpdated}</time>
          </p>
        </div>
      </section>

      {/* BODY */}
      <Section>
        <div className="grid lg:grid-cols-[220px_1fr] gap-10 lg:gap-14 max-w-5xl">
          {/* TOC */}
          <nav
            className="hidden lg:block lg:sticky lg:top-24 self-start"
            aria-label="Table of contents"
          >
            <p className="font-sans font-bold text-xs uppercase tracking-wider text-muted mb-3">
              On this page
            </p>
            <ul className="space-y-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-muted hover:text-accent text-sm leading-snug transition-colors"
                  >
                    {s.number}. {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content */}
          <article className="space-y-10 max-w-2xl">
            <p className="text-muted text-lg leading-relaxed">{description}</p>

            {sections.map((s) => (
              <LegalProse key={s.id} section={s} />
            ))}

            {/* Contact block */}
            <section id="contact" className="scroll-mt-24">
              <h2 className="font-sans font-extrabold text-xl text-ink mb-4">
                Contact
              </h2>
              <p className="text-muted leading-relaxed mb-4">
                Questions about this policy? Contact Divinar directly:
              </p>
              <div className="card p-5">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-accent font-sans font-semibold hover:underline underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </section>

            {/* Related link */}
            <div className="pt-6 border-t border-border">
              <Link
                href={relatedLink.href}
                className="inline-flex items-center gap-2 text-muted hover:text-accent text-sm font-sans font-medium transition-colors"
              >
                {relatedLink.label}
                <ArrowRight />
              </Link>
            </div>
          </article>
        </div>
      </Section>
    </>
  );
};
