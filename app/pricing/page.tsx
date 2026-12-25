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
  title: "Online Swahili Lesson Prices: From $30",
  description:
    "Online Swahili lessons cost $30 per 50-minute one-on-one lesson for learners under 18 and $40 for adults. No subscription. Book a discovery call.",
  alternates: { canonical: ROUTES.pricing },
  openGraph: {
    title: "Online Swahili Lesson Prices: $30 Under 18, $40 Adults",
    description:
      "Live one-on-one lessons with a native Kenyan tutor. Pay per lesson, no subscription.",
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
          description: `50-minute live one-on-one Swahili lesson, ${p.ageRange.toLowerCase()}.`,
          availability: "https://schema.org/InStock",
          url: `${SITE.url}${ROUTES.pricing}`,
        };
      }),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}${ROUTES.pricing}#faq`,
      mainEntity: PRICING_FAQ.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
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
    `${WHATSAPP_MESSAGES.general} (Under 18: $30 per lesson)`,
  );
  const adultsWhatsAppUrl = buildWhatsAppUrl(
    `${WHATSAPP_MESSAGES.general} (Adults: $40 per lesson)`,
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
            Online Swahili lesson <span className="text-accent">prices.</span>
          </h1>
          <p className="mt-5 text-muted text-lg max-w-xl mx-auto">
            A 50-minute one-on-one lesson is $30 if you&apos;re under 18 and $40
            if you&apos;re an adult. You pay per lesson, with no subscription.
          </p>
        </div>
      </section>

      {/* RATE CARDS */}
      <Pricing />

      {/* CHILDREN */}
      <Section id="children" tone="card">
        <AltSection
          eyebrow="Under 18: ages 6 to 17"
          title={
            <>
              $30 per lesson.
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
            Raising your child abroad? Lessons help them stay connected to their
            roots, whether they start with no Swahili or some already. For
            learners with ADHD, I offer two 30-minute sessions spaced apart.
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
              $40 per lesson.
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
            Are you a diplomat, a foreign spouse, working in Kenya or planning a
            visit? We shape each lesson around the conversations you need.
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
