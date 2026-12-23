import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AltSection } from "@/components/ui/AltSection";
import { WhatsApp } from "@/components/ui/Icons";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTABand } from "@/components/sections/CTABand";
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  CONTACT_EMAIL,
  SITE,
  TUTOR,
} from "@/lib/constants/site";
import { TESTIMONIALS } from "@/constants/gameData";

export const metadata: Metadata = {
  title: "Student Reviews — Swahili Lessons with Divinar Nyangarisa",
  description:
    "Read reviews from students of Divinar Nyangarisa, a TSC-registered Kenyan Swahili tutor with 10+ years of teaching and translation experience.",
  alternates: { canonical: "/reviews" },
  openGraph: {
    title: "Student Reviews — Divinar Nyangarisa",
    description:
      "What students actually say about learning Swahili with Divinar.",
    url: "/reviews",
  },
};

/* Aggregate rating — sourced from TESTIMONIALS, not hardcoded */
const avgRating =
  TESTIMONIALS.reduce((sum, t) => sum + t.rating, 0) / TESTIMONIALS.length;

const reviewJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.url}/#tutor`,
  name: TUTOR.name,
  jobTitle: TUTOR.jobTitle,
  url: `${SITE.url}/reviews`,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: avgRating.toFixed(1),
    reviewCount: TESTIMONIALS.length,
    bestRating: 5,
    worstRating: 1,
  },
  review: TESTIMONIALS.filter((t) => t.type === "text").map((t) => ({
    "@type": "Review",
    author: { "@type": "Person", name: t.name },
    reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 },
    reviewBody: t.quote,
  })),
};

const TRUST_POINTS = [
  {
    title: "TSC registered",
    body: "Divinar is a registered teacher with Kenya's Teachers Service Commission, with a Bachelor of Education (Arts) in Kiswahili and Geography.",
  },
  {
    title: "10+ years in classrooms",
    body: "Over a decade teaching, translating, and supporting students in British international schools — not just online tutoring.",
  },
  {
    title: "One tutor, every lesson",
    body: "Every review here is from a student or parent who worked directly with Divinar — there is no roster of other tutors.",
  },
] as const;

export default function ReviewsPage() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewJsonLd) }}
      />

      {/* HERO */}
      <section className="bg-card border-b border-border">
        <div className="container-x py-16 lg:py-20 text-center">
          <p className="eyebrow mb-3">Reviews</p>
          <h1 className="h-display max-w-2xl mx-auto">
            What students <span className="text-accent">actually say.</span>
          </h1>
          <p className="mt-5 text-muted text-lg max-w-xl mx-auto">
            Diplomats, parents, foreign spouses, and adult learners share what
            it&apos;s actually like to learn Swahili with Divinar.
          </p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* TRUST STRIP */}
      <Section tone="card">
        <SectionHeading
          align="center"
          eyebrow="Why these reviews are real"
          title="Credentials behind every lesson."
        />
        <div className="grid sm:grid-cols-3 gap-6 mt-10">
          {TRUST_POINTS.map((p) => (
            <div key={p.title}>
              <p className="font-sans font-bold text-ink mb-2">{p.title}</p>
              <p className="text-muted text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* MEET DIVINAR */}
      <Section>
        <AltSection
          eyebrow="Your tutor"
          title="Meet Divinar."
          subtitle="Divinar Nyang'arisa is a Kenyan TSC-registered teacher with over 10 years of experience in teaching, translation, and administrative support in British international schools."
          imageAlt={`${TUTOR.name}, TSC-registered Kenyan Swahili tutor`}
          image={"/home-hero.jpg"}
        >
          <div className="mt-4 space-y-4 text-muted leading-relaxed">
            <p>
              She is currently pursuing a Master of Arts in Swahili and
              Communication, and holds a Bachelor of Education in Arts
              (Kiswahili &amp; Geography).
            </p>
            <p>
              She grew up in Kenya and believes that good education shapes not
              only minds but hearts — that learning different languages and
              traditions makes students more culturally appreciative, in ways
              that carry into their daily and future lives.
            </p>
            <p>
              Her teaching draws on up-to-date presentation skills across online
              learning tools including Zoom, Google Classroom, ClassDojo, and
              Google Meet. As a native Kiswahili speaker, sharing her love for
              her language and culture is her passion.
            </p>
            <p>
              Outside of language teaching, Divinar is a mother of five girls —
              including a set of quadruplets — and writes and speaks publicly on
              parenting and mental health.
            </p>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              <WhatsApp />
              Message Divinar
            </Button>
            <Button
              href={`mailto:${CONTACT_EMAIL}`}
              variant="secondary"
              size="lg"
            >
              Email
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <Link
              href="/about"
              className="hover:text-accent transition-colors underline underline-offset-4"
            >
              Full bio →
            </Link>
            <Link
              href="/pricing"
              className="hover:text-accent transition-colors underline underline-offset-4"
            >
              See pricing →
            </Link>
            <Link
              href="/how-it-works"
              className="hover:text-accent transition-colors underline underline-offset-4"
            >
              How lessons work →
            </Link>
          </div>
        </AltSection>
      </Section>

      <CTABand
        title={
          <>
            Ready to write{" "}
            <span className="text-white/90">your own review?</span>
          </>
        }
        subtitle="Book your first 1-on-1 lesson with Divinar today."
      />
    </>
  );
}
