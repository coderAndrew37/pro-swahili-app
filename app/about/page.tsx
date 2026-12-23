import { CTASection } from "@/components/sections/CTASection";
import { Testimonials } from "@/components/sections/Testimonials";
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
  title: "About Divinar Nyangarisa | TSC-Registered Kenyan Swahili Tutor",
  description:
    "Meet Divinar Nyangarisa — a TSC-registered Kenyan Swahili teacher, translator and transcriber with 10+ years of experience in British international schools.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Divinar Nyangarisa — Kenyan Swahili Tutor",
    description:
      "TSC-registered Kenyan teacher, translator and transcriber with 10+ years experience.",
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
    "Kenyan TSC-registered teacher with over 10 years of experience in teaching, translation, and administrative support in British international schools. Native Kiswahili speaker pursuing a Master of Arts in Swahili and Communication.",
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Bachelor of Education (Arts) — Kiswahili & Geography",
  },
  knowsLanguage: ["Swahili", "English"],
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
    eyebrow: "Roots & Education",
    headline: "Grown in Kenya.",
    accent: "Grounded in Kiswahili.",
    image: "/coach-poster.jpg",
    imageAlt: `${TUTOR.name}, native Kiswahili speaker from Kenya`,
    paragraphs: [
      "Divinar Nyang'arisa grew up in Kenya, where Kiswahili was not a subject to study but a language she lived in — at home, in the community, and eventually in the classroom.",
      "She holds a Bachelor of Education in Arts, majoring in Kiswahili and Geography, and is a registered teacher with Kenya's Teachers Service Commission (TSC). She is currently pursuing a Master of Arts in Swahili and Communication.",
    ],
  },
  {
    id: "philosophy",
    eyebrow: "Teaching Philosophy",
    headline: "Education that shapes",
    accent: "hearts, not just minds.",
    image: "/coach-poster.jpg",
    imageAlt: `${TUTOR.name} teaching a Swahili lesson with warmth and patience`,
    paragraphs: [
      "Divinar believes that good education shapes not only minds but hearts as well — and that learning a new language and its traditions naturally makes students more culturally appreciative.",
      "That belief is woven into every lesson: students do not just memorise vocabulary, they come away understanding the culture behind the words, in ways that carry into their daily and future lives.",
    ],
  },
  {
    id: "experience",
    eyebrow: "Professional Experience",
    headline: "Over a decade",
    accent: "in the classroom.",
    image: "/coach-poster.jpg",
    imageAlt: `${TUTOR.name} delivering an online lesson using modern teaching tools`,
    paragraphs: [
      "With over 10 years of experience in teaching, translation, social media marketing, and administrative support in British international schools, Divinar brings genuine professional depth to every session — not just casual tutoring.",
      "Her teaching makes full use of up-to-date presentation skills and online learning tools, including Zoom, Google Classroom, ClassDojo, and Google Meet — keeping lessons structured, engaging, and easy to follow from anywhere in the world.",
    ],
  },
  {
    id: "beyond",
    eyebrow: "Beyond the Classroom",
    headline: "A mother of five.",
    accent: "A voice for parents.",
    image: "/coach-poster.jpg",
    imageAlt: `${TUTOR.name}, mother and advocate for parenting and mental health awareness`,
    paragraphs: [
      "Outside of language teaching, Divinar is a mother of five girls — including a set of quadruplets. That experience shapes the patience and warmth she brings to every lesson, especially with younger students.",
      "She also writes and speaks publicly, both online and offline, on matters of parenting and mental health — sharing her own perspective with other parents navigating the same challenges.",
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
              A TSC-registered Kenyan teacher, translator and transcriber with
              over a decade of experience — and a native Kiswahili speaker who
              teaches the language as she lives it.
            </p>
            <div className="mt-8">
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
              >
                Book a free trial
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
          <p className="eyebrow text-accent mb-4">In her own words</p>
          <p className="font-sans font-semibold text-2xl lg:text-3xl leading-snug">
            &ldquo;As a native Kiswahili speaker, sharing my love for my
            language and culture has become my passion.&rdquo;
          </p>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────── */}
      <Testimonials />

      <CTASection />

      {/* ── Bottom links ─────────────────────────────── */}
      <Section className="bg-surface !py-10">
        <div className="flex flex-wrap gap-6 justify-center text-sm">
          {[
            { href: "/reviews", label: "Read student reviews" },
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
