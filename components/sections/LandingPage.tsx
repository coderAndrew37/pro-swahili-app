// components/sections/LandingPage.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { RelatedLinks } from "@/components/Shared/RelatedLinks";
import { CTABand } from "@/components/sections/CTABand";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildWhatsAppUrl, SITE, TUTOR } from "@/lib/constants/site";

export interface LandingContent {
  path: string;
  breadcrumbLabel: string;
  serviceName: string;
  serviceDescription?: string;
  priceUsd?: number;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  ctaLabel: string;
  whatsappMessage: string;
  priceNote: string;
  pricingHref?: string;
  benefitsTitle: string;
  benefits: readonly { title: string; body: string }[];
  agendaTitle?: string;
  agenda?: readonly { label: string; detail: string }[];
  stepsTitle: string;
  steps: readonly { title: string; body: string }[];
  faq: readonly { id: string; question: string; answer: string }[];
  related: readonly { href: string; label: string; note?: string }[];
  closingTitle: string;
  closingText: string;
}

export const LandingPage = ({ content: c }: { content: LandingContent }) => {
  const pageUrl = `${SITE.url}${c.path}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: c.serviceName,
        description: c.serviceDescription ?? c.intro,
        url: pageUrl,
        provider: {
          "@type": "EducationalOrganization",
          "@id": `${SITE.url}/#organization`,
          name: SITE.name,
        },
        areaServed: "Worldwide",
        ...(c.priceUsd
          ? {
              offers: {
                "@type": "Offer",
                price: c.priceUsd,
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                url: `${SITE.url}${c.pricingHref ?? "/pricing"}`,
              },
            }
          : {}),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: c.faq.map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: { "@type": "Answer", text: q.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: c.breadcrumbLabel,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="bg-card border-b border-border">
        <div
          className={`container-x py-14 lg:py-20 ${
            c.image
              ? "grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center"
              : "text-center"
          }`}
        >
          <div>
            <p className="eyebrow mb-3">{c.eyebrow}</p>
            <h1 className={`h-display ${c.image ? "" : "max-w-3xl mx-auto"}`}>
              {c.title} <span className="text-accent">{c.accent}</span>
            </h1>
            <p
              className={`mt-5 text-muted text-lg leading-relaxed ${
                c.image ? "max-w-lg" : "max-w-2xl mx-auto"
              }`}
            >
              {c.intro}
            </p>
            <div
              className={`mt-8 flex flex-wrap items-center gap-4 ${
                c.image ? "justify-start" : "justify-center"
              }`}
            >
              <Button
                href={buildWhatsAppUrl(c.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {c.ctaLabel}
              </Button>
              <Link
                href={c.pricingHref ?? "/pricing"}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent underline underline-offset-4 transition-colors"
              >
                Compare rates
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted">{c.priceNote}</p>

            {/* Compact E-E-A-T strip */}
            <dl
              className={`mt-8 pt-6 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-3 text-left ${
                c.image ? "" : "max-w-3xl mx-auto"
              }`}
            >
              {TUTOR.credentials.map((cred) => (
                <div
                  key={cred.value}
                  className="rounded-xl bg-surface border border-border px-3.5 py-2.5"
                >
                  <dt className="font-sans font-extrabold text-sm text-ink">
                    {cred.value}
                  </dt>
                  <dd className="text-xs text-muted mt-0.5">{cred.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {c.image ? (
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden card">
              <Image
                src={c.image}
                alt={c.imageAlt ?? c.serviceName}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          ) : null}
        </div>
      </section>

      {/* BENEFITS */}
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
                  <Check className="w-3.5 h-3.5" />
                </span>
                {b.title}
              </h3>
              <p className="text-muted text-[15px] leading-relaxed">{b.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* OPTIONAL SESSION AGENDA */}
      {c.agenda && c.agenda.length > 0 ? (
        <Section tone="card">
          <SectionHeading
            align="center"
            title={c.agendaTitle ?? "What a typical session covers"}
            eyebrow="Curriculum"
          />
          <div className="grid sm:grid-cols-3 gap-4 mt-10">
            {c.agenda.map((item, idx) => (
              <div key={item.label} className="card p-6">
                <p className="text-xs font-mono text-accent mb-2">0{idx + 1}</p>
                <h3 className="h-card mb-2">{item.label}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {/* STEPS */}
      <Section tone={c.agenda && c.agenda.length > 0 ? undefined : "card"}>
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

      {/* FAQ */}
      <Section>
        <SectionHeading
          align="center"
          title="Questions people ask"
          eyebrow="FAQ"
        />
        <div className="max-w-2xl mx-auto mt-10">
          <Accordion items={c.faq} />
        </div>
      </Section>

      <RelatedLinks excludeHref={c.path} heading="More Swahili resources" />

      <CTABand
        title={c.closingTitle}
        subtitle={c.closingText}
        ctaLabel={c.ctaLabel}
      />
    </>
  );
};
