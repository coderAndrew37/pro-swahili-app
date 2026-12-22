import { CTABand } from "@/components/sections/CTABand";
import { Accordion } from "@/components/ui/Accordion";
import { AltSection } from "@/components/ui/AltSection";
import { Button } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INCLUDED, PLANS, PRICING_FAQ } from "@/lib/constants/pricing";
import {
  buildWhatsAppUrl,
  SITE,
  WHATSAPP_MESSAGES,
} from "@/lib/constants/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Swahili Lesson Pricing — $20 for Children, $30 for Adults",
  description:
    "Swahili lesson pricing with Divinar Nyangarisa: $20 per session for children (6–18), $30 for adults. No subscriptions, no contracts. Pay per session.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Swahili Lesson Pricing — $20 Children, $30 Adults",
    description: "Clear rates. No subscriptions. Pay per session.",
    url: "/pricing",
  },
};

const pricingJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Online Swahili Lessons",
  provider: {
    "@type": "Person",
    name: "Divinar Nyangarisa",
    jobTitle: "Swahili Tutor, Translator and Transcriber",
  },
  offers: PLANS.map((p) => ({
    "@type": "Offer",
    name: `${p.name} Swahili Lesson (${p.ageRange})`,
    price: p.price.replace("$", ""),
    priceCurrency: "USD",
    description: `Live 1-on-1 Swahili lesson for ${p.ageRange.toLowerCase()}.`,
    availability: "https://schema.org/InStock",
    url: `${SITE.url}/pricing`,
  })),
};

export default function PricingPage() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }}
      />

      {/* HERO */}
      <section className="bg-card border-b border-border">
        <div className="container-x py-16 lg:py-20 text-center">
          <p className="eyebrow mb-3">Pricing</p>
          <h1 className="h-display max-w-2xl mx-auto">
            Clear, honest <span className="text-accent">pricing.</span>
          </h1>
          <p className="mt-5 text-muted text-lg max-w-xl mx-auto">
            Two flat rates. No subscriptions, no contracts, no free trial that
            turns into a sales call. Pay per session, and every session —
            including the first — is a full, focused lesson.
          </p>
        </div>
      </section>

      {/* RATE CARDS */}
      <Section>
        <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {PLANS.map((p) => (
            <div
              key={p.id}
              className={`card p-7 ${p.isFeatured ? "border-accent" : ""}`}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-sans font-extrabold text-lg text-ink">
                  {p.name}
                </h3>
                <span className="text-muted text-sm">{p.ageRange}</span>
              </div>
              <p className="mt-4 mb-6">
                <span className="font-sans font-extrabold text-4xl text-ink">
                  {p.price}
                </span>
                <span className="text-muted text-sm ml-2">USD {p.unit}</span>
              </p>
              <ul className="space-y-2.5 mb-7">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-muted"
                  >
                    <span className="w-4 h-4 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant={p.isFeatured ? "primary" : "secondary"}
                size="lg"
                fullWidth
              >
                Enrol now
              </Button>
            </div>
          ))}
        </div>
      </Section>

      {/* CHILDREN */}
      <Section id="children" tone="card">
        <AltSection
          eyebrow="Children — ages 6 to 18"
          title={
            <>
              $20 per session.
              <br />
              <span className="text-accent">
                A patient, child-first approach.
              </span>
            </>
          }
          subtitle="Lessons move at a child's pace — short focused activities, plenty of encouragement, and a child-friendly teaching style that adapts to age and attention span."
          imageAlt="Child attending an online Swahili lesson"
        >
          <p className="mt-4 text-muted leading-relaxed">
            This rate covers diaspora-born children reconnecting with their
            roots, children living in Kenya, and any learner between the ages of
            6 and 18 — at any starting level, from zero Swahili to
            conversational.
          </p>
          <div className="mt-6">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              Enquire about children&apos;s lessons
            </Button>
          </div>
        </AltSection>
      </Section>

      {/* ADULTS */}
      <Section id="adults">
        <AltSection
          eyebrow="Adults — 18 and over"
          title={
            <>
              $30 per session.
              <br />
              <span className="text-accent">Practical from day one.</span>
            </>
          }
          subtitle="Adult sessions are conversational and practical — built around the Swahili you actually need, whether that's daily life in Kenya, formal engagements, or travel."
          imageAlt="Adult learner attending a Swahili lesson by video call"
          reversed
        >
          <p className="mt-4 text-muted leading-relaxed">
            This rate applies to diplomats and embassy staff posted to Kenya,
            foreign spouses settling in, and general adult learners of any level
            — fully flexible to your purpose for learning.
          </p>
          <div className="mt-6">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              Enquire about adult lessons
            </Button>
          </div>
        </AltSection>
      </Section>

      {/* INCLUDED */}
      <Section tone="card">
        <SectionHeading
          align="center"
          eyebrow="What's included"
          title="Every session, every time."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {INCLUDED.map((item) => (
            <div key={item.title} className="card p-6">
              <p className="font-sans font-bold text-ink mb-2">{item.title}</p>
              <p className="text-muted text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <SectionHeading
          align="center"
          eyebrow="Pricing FAQ"
          title="Questions about the rates?"
          subtitle="The most common pricing questions, answered directly. For anything specific to your situation, message Divinar."
        />
        <div className="max-w-2xl mx-auto mt-10">
          <Accordion items={PRICING_FAQ} />
        </div>
      </Section>

      <CTABand
        title={
          <>
            Ready to book{" "}
            <span className="text-white/90">your first lesson?</span>
          </>
        }
        subtitle="Message Divinar on WhatsApp — she'll confirm current payment terms and a time that fits your timezone."
      />
    </>
  );
}
