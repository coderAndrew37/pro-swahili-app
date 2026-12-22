import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AltSection } from "@/components/ui/AltSection";
import { Check, WhatsApp } from "@/components/ui/Icons";
import { CTABand } from "@/components/sections/CTABand";
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  SITE,
  TUTOR,
} from "@/lib/constants/site";
import { AUDIENCES, AUDIENCE_COMPARISON } from "@/lib/constants/audiences";

export const metadata: Metadata = {
  title: "Who We Serve — Swahili for Diplomats, Families & Adults",
  description:
    "Live online Swahili lessons for diplomats posted to Kenya, foreign spouses, diaspora-born children reconnecting with their roots, and adult learners of all levels.",
  alternates: { canonical: "/who-we-serve" },
  openGraph: {
    title: "Swahili for Diplomats, Families & Adults — Divinar Nyangarisa",
    description:
      "Live 1-on-1 Swahili lessons for every audience and every level.",
    url: "/who-we-serve",
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Swahili Lessons by Divinar Nyangarisa",
  itemListElement: AUDIENCES.map((a, i) => ({
    "@type": "Service",
    position: i + 1,
    name: `Swahili Lessons for ${a.eyebrow}`,
    description: a.intro,
    provider: {
      "@type": "Person",
      "@id": `${SITE.url}/#tutor`,
      name: TUTOR.name,
    },
    offers: {
      "@type": "Offer",
      price: a.rate.replace(/[^\d]/g, ""),
      priceCurrency: "USD",
    },
    url: `${SITE.url}/who-we-serve#${a.id}`,
  })),
};

export default function WhoWeServePage() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* HERO */}
      <section className="bg-card border-b border-border">
        <div className="container-x py-16 lg:py-20 text-center">
          <p className="eyebrow mb-3">Who we serve</p>
          <h1 className="h-display max-w-3xl mx-auto">
            Swahili for everyone{" "}
            <span className="text-accent">who needs it to matter.</span>
          </h1>
          <p className="mt-5 text-muted text-lg max-w-xl mx-auto">
            Diplomats posted to Kenya, foreign spouses navigating a new home,
            diaspora-born children reconnecting with their roots, and adults
            learning for any reason — all at the level they&apos;re at.
          </p>

          {/* Audience jump links */}
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 justify-center text-sm font-sans font-semibold">
            {AUDIENCES.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="text-muted hover:text-accent transition-colors"
              >
                {a.eyebrow}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIENCES */}
      {AUDIENCES.map((a, i) => (
        <Section
          key={a.id}
          id={a.id}
          tone={i % 2 === 0 ? "surface" : "card"}
          className="scroll-mt-20"
        >
          <AltSection
            eyebrow={a.eyebrow}
            title={
              <>
                {a.headline}
                <br />
                <span className="text-accent">{a.accent}</span>
              </>
            }
            subtitle={a.intro}
            imageAlt={`${a.eyebrow} learning Swahili online with Divinar`}
            reversed={i % 2 === 1}
            badge={
              <span className="font-sans font-extrabold text-accent text-sm">
                {a.rate}
              </span>
            }
          >
            <ul className="mt-6 space-y-4">
              {a.points.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check />
                  </span>
                  <div>
                    <p className="font-sans font-semibold text-ink text-sm">
                      {p.title}
                    </p>
                    <p className="text-muted text-sm leading-relaxed mt-0.5">
                      {p.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="md"
              >
                <WhatsApp />
                Enquire about {a.eyebrow.toLowerCase()}
              </Button>
            </div>
          </AltSection>

          {/* FAQ */}
          <div className="mt-14 max-w-2xl">
            <p className="eyebrow mb-4">
              Questions about {a.eyebrow.toLowerCase()} lessons
            </p>
            <Accordion items={a.faq} />
          </div>
        </Section>
      ))}

      {/* COMPARISON TABLE */}
      <Section tone="surface">
        <SectionHeading
          align="center"
          eyebrow="At a glance"
          title="Which session is right for you?"
        />

        <div className="overflow-x-auto card mt-10">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="bg-surface border-b border-border">
                <th className="text-left font-sans font-bold text-ink px-6 py-4">
                  Audience
                </th>
                <th className="text-left font-sans font-bold text-ink px-6 py-4">
                  Rate
                </th>
                <th className="text-left font-sans font-bold text-ink px-6 py-4">
                  Age
                </th>
                <th className="text-left font-sans font-bold text-ink px-6 py-4">
                  Level
                </th>
                <th className="text-left font-sans font-bold text-ink px-6 py-4">
                  Focus
                </th>
              </tr>
            </thead>
            <tbody>
              {AUDIENCE_COMPARISON.map((row) => (
                <tr
                  key={row.audience}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-6 py-4 font-sans font-semibold text-ink">
                    {row.audience}
                  </td>
                  <td className="px-6 py-4 font-sans font-extrabold text-accent">
                    {row.rate}
                  </td>
                  <td className="px-6 py-4 text-muted">{row.age}</td>
                  <td className="px-6 py-4 text-muted">{row.level}</td>
                  <td className="px-6 py-4 text-muted">{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-muted text-sm mt-6">
          All sessions are live, one-on-one, on Google Meet. No subscriptions or
          contracts.
        </p>
      </Section>

      <CTABand
        title={
          <>
            Not sure which one <span className="text-white/90">is you?</span>
          </>
        }
        subtitle="Message Divinar on WhatsApp — she'll suggest the right starting point in one reply."
      />
    </>
  );
}
