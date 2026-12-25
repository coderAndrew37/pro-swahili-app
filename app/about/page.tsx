import { CTASection } from "@/components/sections/CTASection";
import { AltSection } from "@/components/ui/AltSection";
import { Button } from "@/components/ui/Button";
import { ChevronLeft } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import {
  buildWhatsAppUrl,
  SITE,
  TUTOR,
  WHATSAPP_MESSAGES,
} from "@/lib/constants/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Divinar Nyangarisa, Kenyan Kiswahili Tutor",
  description:
    "Meet Divinar Nyangarisa: a native Kenyan Kiswahili tutor with a Master's in Swahili, teaching with The Language Garage in New York and affiliated with Howard University.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Divinar Nyangarisa — Kenyan Swahili Tutor",
    description:
      "Native Kenyan Kiswahili teacher, translator and transcriber with 10+ years of experience.",
    url: "/about",
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.url}/#tutor`,
  name: TUTOR.name,
  jobTitle: TUTOR.jobTitle,
  description:
    "Native Kiswahili speaker and TSC-registered Kenyan teacher with a Master of Arts in Swahili and Communication. Full-time virtual tutor with The Language Garage, New York, and affiliated with Howard University.",
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Bachelor of Education (Arts) — Kiswahili & Geography",
  },
  knowsLanguage: ["Swahili", "English"],
  worksFor: { "@type": "Organization", name: "The Language Garage" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Howard University" },
  url: `${SITE.url}/about`,
};

const CREDENTIAL_PILLS = [
  { value: "TSC", label: "Registered teacher" },
  { value: "10+ yrs", label: "Teaching & translation" },
  { value: "B.Ed Arts", label: "Kiswahili & Geography" },
  { value: "MA", label: "Swahili & Communication" },
] as const;

const BIO_SECTIONS = [
  {
    id: "background",
    eyebrow: "Roots and education",
    headline: "Grown in Kenya.",
    accent: "Grounded in Kiswahili.",
    image: "/coach-poster.jpg",
    imageAlt: `${TUTOR.name}, roots and education`,
    paragraphs: [
      "I grew up in Kenya, where Kiswahili was the language I lived in at home and in my community long before I taught it.",
      "I hold a Bachelor of Education (Arts) in Kiswahili and Geography and a Master's in Swahili and Communication, and I'm registered with Kenya's Teachers Service Commission (TSC).",
    ],
  },
  {
    id: "experience",
    eyebrow: "Where I teach",
    headline: "From Nairobi",
    accent: "to New York and Washington.",
    image: "/coach-poster.jpg",
    imageAlt: `${TUTOR.name}, where i teach`,
    paragraphs: [
      "I'm a full-time virtual Kiswahili tutor with The Language Garage, a language school in New York. I'm also affiliated with Howard University, Washington DC, teaching Kiswahili and Kenyan culture on its three-month programme in Kenya.",
      "Behind that is over 10 years in teaching, translation and administrative support, including wide experience in international schools in Kenya.",
    ],
  },
  {
    id: "philosophy",
    eyebrow: "How I teach",
    headline: "Lessons that fit",
    accent: "the person learning.",
    image: "/coach-poster.jpg",
    imageAlt: `${TUTOR.name}, how i teach`,
    paragraphs: [
      "Your lessons are one-on-one, interactive and planned around you, at beginner, intermediate or advanced level.",
      "I believe a new language shapes the heart as well as the mind, so you learn the culture behind the words too.",
    ],
  },
  {
    id: "beyond",
    eyebrow: "Beyond the classroom",
    headline: "A mother of five.",
    accent: "A voice for parents.",
    image: "/coach-poster.jpg",
    imageAlt: `${TUTOR.name}, beyond the classroom`,
    paragraphs: [
      "I'm a mother of five girls, including a set of quadruplets. That has taught me a lot about patience, especially with younger learners.",
      "I also write and speak, online and in person, about parenting and mental health.",
    ],
  },
] as const;

export default function AboutPage() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      {/* ── Hero ─────────────────────────────────────── */}
      <Section className="pt-16 lg:pt-24">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
          <div>
            <p className="eyebrow mb-4">About Divinar</p>
            <h1 className="h-display">
              Meet your <span className="text-accent">Swahili tutor.</span>
            </h1>
            <p className="mt-5 text-muted text-lg leading-relaxed max-w-lg">
              I&apos;m Divinar Nyangarisa, a full-time virtual Kiswahili tutor
              from Kenya. I teach the language I grew up speaking, and the
              culture that comes with it.
            </p>
            <div className="mt-8">
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
              >
                Book a discovery call
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
            <Image
              src="/coach-poster.jpg"
              alt={`${TUTOR.name}, Kenyan Swahili tutor`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* ── Credentials ──────────────────────────────── */}
      <Section className="bg-card">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CREDENTIAL_PILLS.map((item) => (
            <div key={item.label} className="card p-6 text-center">
              <p className="text-accent font-sans font-extrabold text-2xl leading-none mb-1.5">
                {item.value}
              </p>
              <p className="text-muted text-xs">{item.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Bio sections ─────────────────────────────── */}
      <Section>
        <div className="space-y-20 lg:space-y-28">
          {BIO_SECTIONS.map((s, i) => (
            <div key={s.id} id={s.id} className="scroll-mt-20">
              <AltSection
                eyebrow={s.eyebrow}
                title={
                  <>
                    {s.headline}
                    <br />
                    <span className="text-accent">{s.accent}</span>
                  </>
                }
                image={s.image}
                imageAlt={s.imageAlt}
                reversed={i % 2 === 1}
              >
                <div className="mt-5 space-y-4 text-muted text-lg leading-relaxed">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </AltSection>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Quote band ───────────────────────────────── */}
      <section className="bg-ink text-surface">
        <div className="container-x py-20 lg:py-24 text-center max-w-3xl mx-auto">
          <p className="eyebrow text-accent mb-4">In my words</p>
          <p className="font-sans font-semibold text-2xl lg:text-3xl leading-snug">
            &ldquo;As a native Kiswahili speaker, sharing my love for my
            language and culture has become my passion.&rdquo;
          </p>
        </div>
      </section>

      <CTASection />

      {/* ── Bottom links ─────────────────────────────── */}
      <Section className="bg-surface !py-10">
        <div className="flex flex-wrap gap-6 justify-center text-sm">
          {[
            { href: "/how-it-works", label: "How lessons work" },
            { href: "/pricing", label: "See pricing" },
            { href: "/", label: "Back to homepage" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex items-center gap-2 text-muted hover:text-accent font-medium transition-colors"
            >
              <ChevronLeft />
              {l.label}
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
