import type { Metadata } from "next";
import { RelatedLinks } from "@/components/Shared/RelatedLinks";
import { CTASection } from "@/components/sections/CTASection";
import { Pricing } from "@/components/sections/Pricing";
import { Accordion } from "@/components/ui/Accordion";
import { AltSection } from "@/components/ui/AltSection";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INCLUDED, PLANS, PRICING_FAQ } from "@/lib/constants/pricing";
import { ROUTES } from "@/lib/constants/routes";
import {
  buildWhatsAppUrl,
  SITE,
  TUTOR,
  WHATSAPP_MESSAGES,
} from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Online Swahili Lesson Prices: $20 Children, $30 Adults",
  description:
    "One-on-one online Swahili lessons with Divinar Nyangarisa cost $20 for children (6–18) and $30 for adults. Pay per session. Group lessons available.",
  alternates: { canonical: ROUTES.pricing },
  openGraph: {
    title: "Swahili Lesson Prices: $20 Children, $30 Adults",
    description:
      "Pay per lesson, with no subscription. Group lessons available.",
    url: ROUTES.pricing,
  },
};

const pricingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE.url}${ROUTES.pricing}#service`,
      name: "Online Swahili Lessons",
      provider: {
        "@type": "Person",
        name: TUTOR.name,
        jobTitle: TUTOR.jobTitle,
      },
      offers: PLANS.map((p) => {
        const numericPrice = Number(String(p.price).replace(/[^0-9.]/g, ""));
        return {
          "@type": "Offer",
          name: `${p.name} Swahili Lesson (${p.ageRange})`,
          ...(Number.isFinite(numericPrice) && numericPrice > 0
            ? { price: numericPrice, priceCurrency: "USD" }
            : {}),
          description: `Live one-on-one Swahili lesson for ${p.ageRange.toLowerCase()}.`,
          availability: "https://schema.org/InStock",
          url: `${SITE.url}${ROUTES.pricing}`,
        };
      }),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE.url}${ROUTES.pricing}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Pricing",
          item: `${SITE.url}${ROUTES.pricing}`,
        },
      ],
    },
  ],
};

export default function PricingPage() {
  const kidsWhatsAppUrl = buildWhatsAppUrl(
    `${WHATSAPP_MESSAGES.general} (Children — $20 / session)`,
  );
  const adultsWhatsAppUrl = buildWhatsAppUrl(
    `${WHATSAPP_MESSAGES.general} (Adults — $30 / session)`,
  );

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
      <Pricing />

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
          imageAlt="Divinar Nyangarisa leading an online Swahili lesson for children"
        >
          <p className="mt-4 text-muted leading-relaxed">
            Whether your child is growing up abroad or living in Kenya, they can
            start here, with no Swahili or with some already.
          </p>
          <div className="mt-6">
            <Button
              href={kidsWhatsAppUrl}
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
              href={adultsWhatsAppUrl}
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

      <RelatedLinks excludeHref={ROUTES.pricing} />
      <CTASection />
    </>
  );
}
