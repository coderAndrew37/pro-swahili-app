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
  title: "Online Swahili Lesson Prices: $20 Children, $30 Adults",
  description:
    "One-on-one online Swahili lessons with Divinar Nyangarisa cost $20 for children (6–18) and $30 for adults. Pay per session. Group lessons available.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Swahili Lesson Prices: $20 Children, $30 Adults",
    description:
      "Pay per lesson, with no subscription. Group lessons available.",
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
    description: `Live one-on-one Swahili lesson for ${p.ageRange.toLowerCase()}.`,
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
            Pay for the lessons <span className="text-accent">you take.</span>
          </h1>
          <p className="mt-5 text-muted text-lg max-w-xl mx-auto">
            One-on-one lessons are $20 for children and $30 for adults. No
            subscription or contract. Prefer to learn in a group? Ask me for
            group rates.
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
                Book a discovery call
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
                Patient lessons your child can enjoy.
              </span>
            </>
          }
          subtitle="Your child learns through short activities and plenty of encouragement, matched to their age and attention span."
          image="/div-potrait-3.jpg"
          imageAlt="Child attending an online Swahili lesson"
        >
          <p className="mt-4 text-muted leading-relaxed">
            Whether your child is growing up abroad or living in Kenya, they can
            start here, with no Swahili or with some already.
          </p>
          <div className="mt-6">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              Ask about lessons for your child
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
              <span className="text-accent">
                Swahili you can use right away.
              </span>
            </>
          }
          subtitle="Practise the Swahili your own life calls for, whether that's home in Kenya, official events or a trip."
          image="/home-hero.jpg"
          imageAlt="Adult learner attending a Swahili lesson by video call"
          reversed
        >
          <p className="mt-4 text-muted leading-relaxed">
            Diplomat, foreign spouse or learning for yourself, you pay the same
            adult rate and we shape lessons around your goal.
          </p>
          <div className="mt-6">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              Ask about lessons for you
            </Button>
          </div>
        </AltSection>
      </Section>

      {/* INCLUDED */}
      <Section tone="card">
        <SectionHeading
          align="center"
          eyebrow="What's included"
          title="What you get with your lessons."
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
          title="Questions before you pay?"
          subtitle="Here are the answers people usually need. If yours is missing, send me a message."
        />
        <div className="max-w-2xl mx-auto mt-10">
          <Accordion items={PRICING_FAQ} />
        </div>
      </Section>

      <CTABand
        title={
          <>
            Ready to book{" "}
            <span className="text-white/90">your discovery call?</span>
          </>
        }
        subtitle="Message me on WhatsApp and we'll find a time that fits your timezone."
      />
    </>
  );
}
