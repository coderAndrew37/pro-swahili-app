import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ChevronLeft } from "@/components/ui/Icons";
import { Testimonials } from "@/components/sections/Testimonials";
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  PHONE_KE,
  PHONE_US,
  CONTACT_EMAIL,
  SITE,
  TUTOR,
} from "@/lib/constants/site";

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

interface BioSectionProps {
  id: string;
  eyebrow: string;
  headline: string;
  accent: string;
  paragraphs: ReadonlyArray<string>;
  imageAlt: string;
  reversed?: boolean;
}

const BioSection = ({
  id,
  eyebrow,
  headline,
  accent,
  paragraphs,
  imageAlt,
  reversed,
}: BioSectionProps) => (
  <section id={id} className="scroll-mt-20">
    <div
      className={`grid lg:grid-cols-2 gap-10 lg:gap-14 items-center ${reversed ? "lg:[direction:rtl]" : ""}`}
    >
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden lg:[direction:ltr]">
        <Image
          src="/coach-poster.jpg"
          alt={imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="lg:[direction:ltr]">
        <p className="eyebrow mb-2">{eyebrow}</p>
        <h2 className="h-section">
          {headline}
          <br />
          <span className="text-accent">{accent}</span>
        </h2>
        <div className="mt-5 space-y-4 text-muted text-lg leading-relaxed">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  </section>
);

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
          <BioSection
            id="background"
            eyebrow="Roots & Education"
            headline="Grown in Kenya."
            accent="Grounded in Kiswahili."
            imageAlt={`${TUTOR.name}, native Kiswahili speaker from Kenya`}
            paragraphs={[
              "Divinar Nyang'arisa grew up in Kenya, where Kiswahili was not a subject to study but a language she lived in — at home, in the community, and eventually in the classroom.",
              "She holds a Bachelor of Education in Arts, majoring in Kiswahili and Geography, and is a registered teacher with Kenya's Teachers Service Commission (TSC). She is currently pursuing a Master of Arts in Swahili and Communication.",
            ]}
          />

          <BioSection
            id="philosophy"
            eyebrow="Teaching Philosophy"
            headline="Education that shapes"
            accent="hearts, not just minds."
            imageAlt={`${TUTOR.name} teaching a Swahili lesson with warmth and patience`}
            reversed
            paragraphs={[
              "Divinar believes that good education shapes not only minds but hearts as well — and that learning a new language and its traditions naturally makes students more culturally appreciative.",
              "That belief is woven into every lesson: students do not just memorise vocabulary, they come away understanding the culture behind the words, in ways that carry into their daily and future lives.",
            ]}
          />

          <BioSection
            id="experience"
            eyebrow="Professional Experience"
            headline="Over a decade"
            accent="in the classroom."
            imageAlt={`${TUTOR.name} delivering an online lesson using modern teaching tools`}
            paragraphs={[
              "With over 10 years of experience in teaching, translation, social media marketing, and administrative support in British international schools, Divinar brings genuine professional depth to every session — not just casual tutoring.",
              "Her teaching makes full use of up-to-date presentation skills and online learning tools, including Zoom, Google Classroom, ClassDojo, and Google Meet — keeping lessons structured, engaging, and easy to follow from anywhere in the world.",
            ]}
          />

          <BioSection
            id="beyond"
            eyebrow="Beyond the Classroom"
            headline="A mother of five."
            accent="A voice for parents."
            imageAlt={`${TUTOR.name}, mother and advocate for parenting and mental health awareness`}
            reversed
            paragraphs={[
              "Outside of language teaching, Divinar is a mother of five girls — including a set of quadruplets. That experience shapes the patience and warmth she brings to every lesson, especially with younger students.",
              "She also writes and speaks publicly, both online and offline, on matters of parenting and mental health — sharing her own perspective with other parents navigating the same challenges.",
            ]}
          />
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

      {/* ── CTA — full-bleed accent band, same as homepage ── */}
      <section className="bg-accent text-white">
        <div className="container-x py-20 lg:py-24 text-center">
          <h2 className="h-section text-white max-w-2xl mx-auto">
            Learn Swahili from someone who lives it.
          </h2>
          <p className="mt-3 text-white/85 max-w-md mx-auto">
            Message Divinar on WhatsApp to book your first session — taught by
            her, personally, every time.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="bg-white text-accent hover:bg-white/90"
            >
              Chat on WhatsApp
            </Button>
            <Button
              href="/pricing"
              variant="ghost"
              size="lg"
              className="text-white hover:bg-white/10"
            >
              See pricing
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm text-white/75">
            <a
              href={`tel:${PHONE_KE.replace(/\s/g, "")}`}
              className="hover:text-white underline underline-offset-4"
            >
              {PHONE_KE}
            </a>
            <a
              href={`tel:${PHONE_US.replace(/\D/g, "")}`}
              className="hover:text-white underline underline-offset-4"
            >
              {PHONE_US}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-white underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>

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
