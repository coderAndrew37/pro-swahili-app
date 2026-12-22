// components/sections/LandingPage.tsx
import { CTABand } from "@/components/sections/CTABand";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Check, WhatsApp } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildWhatsAppUrl, SITE, TUTOR } from "@/lib/constants/site";
import Link from "next/link";

export interface LandingContent {
  path: string;
  serviceName: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  ctaLabel: string;
  whatsappMessage: string;
  priceNote: string;
  benefitsTitle: string;
  benefits: readonly { title: string; body: string }[];
  stepsTitle: string;
  steps: readonly { title: string; body: string }[];
  faq: readonly { id: string; question: string; answer: string }[];
  related: readonly { href: string; label: string }[];
  closingTitle: string;
  closingText: string;
}

export const LandingPage = ({ content: c }: { content: LandingContent }) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: c.serviceName,
        url: `${SITE.url}${c.path}`,
        provider: {
          "@type": "Person",
          "@id": `${SITE.url}/#tutor`,
          name: TUTOR.name,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faq.map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: { "@type": "Answer", text: q.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-card border-b border-border">
        <div className="container-x py-16 lg:py-20 text-center">
          <p className="eyebrow mb-3">{c.eyebrow}</p>
          <h1 className="h-display max-w-3xl mx-auto">
            {c.title} <span className="text-accent">{c.accent}</span>
          </h1>
          <p className="mt-5 text-muted text-lg max-w-xl mx-auto">{c.intro}</p>
          <div className="mt-8 flex justify-center">
            <Button
              href={buildWhatsAppUrl(c.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              <WhatsApp />
              {c.ctaLabel}
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted">{c.priceNote}</p>
        </div>
      </section>

      <Section>
        <SectionHeading
          align="center"
          title={c.benefitsTitle}
          eyebrow="What you get"
        />
        <div className="grid sm:grid-cols-2 gap-4 mt-10">
          {c.benefits.map((b) => (
            <article key={b.title} className="card p-6">
              <h3 className="h-card mb-2 flex items-center gap-2.5">
                <span
                  className="w-5 h-5 rounded-full bg-accent-soft text-accent flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <Check />
                </span>
                {b.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">{b.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading
          align="center"
          title={c.stepsTitle}
          eyebrow="How it works"
        />
        <ol className="grid sm:grid-cols-3 gap-4 mt-10">
          {c.steps.map((s, i) => (
            <li key={s.title} className="card p-6">
              <p className="text-accent font-sans font-extrabold text-2xl mb-3">
                {i + 1}
              </p>
              <h3 className="h-card mb-2">{s.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading
          align="center"
          title="Questions people ask"
          eyebrow="FAQ"
        />
        <div className="max-w-2xl mx-auto mt-10">
          <Accordion items={c.faq} />
        </div>
        <nav
          aria-label="Related pages"
          className="mt-10 flex flex-wrap gap-5 justify-center"
        >
          {c.related.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="text-sm font-sans font-semibold text-accent hover:underline underline-offset-4"
            >
              {r.label}
            </Link>
          ))}
        </nav>
      </Section>

      <CTABand
        title={c.closingTitle}
        subtitle={c.closingText}
        ctaLabel={c.ctaLabel}
      />
    </>
  );
};
