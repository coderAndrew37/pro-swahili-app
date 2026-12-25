import { Classroom } from "@/components/sections/Classroom";
import { CTASection } from "@/components/sections/CTASection";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { WhySwahili } from "@/components/sections/WhySwahili";
import { WhyUs } from "@/components/sections/Whyus";
import { RelatedLinks } from "@/components/Shared/RelatedLinks";
import { FAQ_ITEMS } from "@/constants/gameData";
import { PLANS } from "@/lib/constants/pricing";
import {
  CONTACT_EMAIL,
  SITE,
  TUTOR,
  WHATSAPP_PHONE,
} from "@/lib/constants/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  // Homepage overrides the root title — more specific
  title: { absolute: "International Online Swahili Tutor for Foreigners" },
  description:
    "Learn Swahili online, one-on-one, with native Kenyan tutor Divinar Nyangarisa. For foreigners, diplomats and families abroad. From $30. Book a discovery call.",

  alternates: { canonical: "/" },
  openGraph: {
    title: "International Online Swahili Tutor for Foreigners",
    description:
      "Live one-on-one Swahili lessons with a native Kenyan tutor, beginner to advanced.",
    url: "/",
    images: ["/og-image.jpg"],
  },
};

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, "").trim();

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/logo.png`,
      description: SITE.description,
      email: CONTACT_EMAIL,
      telephone: WHATSAPP_PHONE,

      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: CONTACT_EMAIL,
        telephone: WHATSAPP_PHONE,
        availableLanguage: ["English", "Swahili"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE.url}/#tutor`,
      name: TUTOR.name,
      jobTitle: TUTOR.jobTitle,
      knowsLanguage: ["en", "sw"],
      knowsAbout: [
        "Swahili language",
        "Swahili grammar",
        "Swahili pronunciation",
        "East African culture",
      ],
      hasCredential: TUTOR.credentials.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: `${c.value} — ${c.label}`,
      })),
      worksFor: [
        { "@id": `${SITE.url}/#organization` },
        { "@type": "Organization", name: "The Language Garage" },
      ],
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Howard University",
      },
      image: `${SITE.url}/coach-poster.jpg`,
    },
    {
      "@type": "Course",
      "@id": `${SITE.url}/#course`,
      name: "Online Swahili Lessons for Foreigners",
      description:
        "Live one-on-one Swahili lessons with a native Kenyan teacher on Google Meet, covering vocabulary, grammar, pronunciation and Kenyan culture.",
      provider: { "@id": `${SITE.url}/#organization` },
      educationalLevel: "Beginner to Advanced",
      inLanguage: "en",
      availableLanguage: {
        "@type": "Language",
        name: "Swahili",
        alternateName: "Kiswahili",
      },
      courseMode: ["online", "synchronous"],
      teaches: [
        "Swahili vocabulary",
        "Swahili pronunciation",
        "Swahili grammar",
        "East African cultural context",
        "Conversational fluency",
      ],
      hasCourseInstance: PLANS.map((p) => {
        const numericPrice = Number(String(p.price).replace(/[^0-9.]/g, ""));
        return {
          "@type": "CourseInstance",
          name: `${p.name} Swahili Lessons`,
          courseMode: "online",
          instructor: { "@id": `${SITE.url}/#tutor` },

          ...(Number.isFinite(numericPrice) && numericPrice > 0
            ? {
                offers: {
                  "@type": "Offer",
                  price: numericPrice,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                  url: `${SITE.url}/#pricing`,
                },
              }
            : {}),
        };
      }),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: stripHtml(item.question),
        acceptedAnswer: {
          "@type": "Answer",
          text: stripHtml(item.answer),
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE.url}/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <Hero />
        <WhyUs />
        <Classroom />
        <Pricing />
        <WhySwahili />
        <FAQ />
        <RelatedLinks excludeHref="/" />
        <CTASection />
      </main>
    </>
  );
}
