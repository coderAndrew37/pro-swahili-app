import { CTABand } from "@/components/sections/CTABand";
import { Accordion } from "@/components/ui/Accordion";
import { AltSection } from "@/components/ui/AltSection";
import { Button } from "@/components/ui/Button";
import { Check, WhatsApp } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  SITE,
  WHATSAPP_MESSAGES,
} from "@/lib/constants/site";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "How Swahili Lessons Work | Online 1-on-1 Sessions with Divinar",
  description:
    "How online Swahili lessons with Divinar Nyangarisa work: scheduling, Google Meet format, pricing, and payment — everything you need before booking.",
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    title: "How Swahili Lessons Work — Divinar Nyangarisa",
    description:
      "Scheduling, session format, and pricing — everything you need before booking.",
    url: "/how-it-works",
  },
};

const STEPS = [
  {
    n: "01",
    title: "Message Divinar on WhatsApp",
    body: "Reach out and share a little about yourself or your child — your current Swahili level, goals, and the days and times that work for you.",
    extra:
      "You'll get a real reply from Divinar, not a booking bot. She'll ask a few questions so the first session is already tailored to you.",
    accent:
      "Message first, schedule second — no upfront payment to just ask a question.",
  },
  {
    n: "02",
    title: "Agree a schedule",
    body: "Divinar confirms a day and time that works across your timezone. Evening and weekend slots are available for international clients.",
    extra:
      "She teaches students in Kenya, across Africa, in Europe, and North America — scheduling across timezones is something she does every day.",
    accent:
      "Flexible slots — including evenings and weekends for diaspora and international clients.",
  },
  {
    n: "03",
    title: "Join on Google Meet",
    body: "At the agreed time, click the Google Meet link Divinar sends you. No app downloads, no account setup — just click and join.",
    extra:
      "Lessons are fully live and one-on-one. Divinar adapts in real time to what you find easy and what needs more work — the way a good tutor always does.",
    accent: "No software to install. Works on any laptop, tablet, or phone.",
  },
  {
    n: "04",
    title: "Practice between lessons",
    body: "Between sessions, Divinar is reachable on WhatsApp for quick vocabulary questions, pronunciation checks, or to schedule your next lesson.",
    extra:
      "Real fluency comes from practice outside the classroom too. Divinar gives you things to practise between sessions and follows up on them next time.",
    accent: "WhatsApp support between sessions — not just during the lesson.",
  },
] as const;

const FORMAT_FAQ = [
  {
    id: "f1",
    question: "Is it one-on-one or group lessons?",
    answer:
      "One-on-one only — just you (or your child) and Divinar. No classrooms, no waiting for others to catch up.",
  },
  {
    id: "f2",
    question: "What platform do classes happen on?",
    answer:
      "Google Meet. Divinar sends a link before each session. No installation, no paid subscription, no new accounts required on your end.",
  },
  {
    id: "f3",
    question: "How long is each session?",
    answer:
      "Message Divinar on WhatsApp to confirm the standard session length and whether shorter or longer sessions can be arranged for your situation.",
  },
  {
    id: "f4",
    question: "What ages and levels do you teach?",
    answer:
      "Children aged 6–18 and adults of any age, from absolute beginners through to advanced learners. Divinar teaches diplomats, foreign spouses relocating to Kenya, and diaspora-born children reconnecting with their African roots.",
  },
  {
    id: "f5",
    question: "Do I need any materials or textbooks?",
    answer:
      "Ask Divinar directly — she will let you know what, if anything, is useful to have before your first session.",
  },
  {
    id: "f6",
    question: "What if I miss a session?",
    answer:
      "Message Divinar on WhatsApp as early as possible. She will advise on rescheduling based on her current availability.",
  },
] as const;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE.url}/how-it-works#faq`,
  mainEntity: FORMAT_FAQ.map((q) => ({
    "@type": "Question",
    name: q.question,
    acceptedAnswer: { "@type": "Answer", text: q.answer },
  })),
};

export default function HowItWorksPage() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* HERO */}
      <section className="bg-card border-b border-border">
        <div className="container-x py-16 lg:py-20 text-center">
          <p className="eyebrow mb-3">How it works</p>
          <h1 className="h-display max-w-3xl mx-auto">
            Everything you need to know{" "}
            <span className="text-accent">before your first lesson.</span>
          </h1>
          <p className="mt-5 text-muted text-lg max-w-xl mx-auto">
            How sessions are conducted, what they cost, and how payment works —
            clearly laid out, no surprises.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            {[
              { label: "The process", href: "#process" },
              { label: "Lesson format", href: "#format" },
              { label: "Pricing", href: "#pricing" },
            ].map((a) => (
              <a
                key={a.href}
                href={a.href}
                className="text-sm font-sans font-semibold text-muted hover:text-accent transition-colors"
              >
                {a.label} ↓
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS INTRO */}
      <Section id="process">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <SectionHeading
            eyebrow="The process"
            title={
              <>
                From first message
                <br />
                <span className="text-accent">to first lesson.</span>
              </>
            }
            subtitle="Four steps. No complicated forms, no waiting weeks for a slot, no booking system to navigate. Just a WhatsApp message and a scheduled time."
          />
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "$20", label: "Children / session" },
              { value: "$30", label: "Adults / session" },
              { value: "1-on-1", label: "Every lesson" },
              { value: "Google Meet", label: "Platform used" },
            ].map((s) => (
              <div key={s.label} className="card p-6 text-center">
                <p className="text-accent font-sans font-extrabold text-2xl leading-none mb-1.5">
                  {s.value}
                </p>
                <p className="text-muted text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* STEPS */}
      <Section tone="card">
        <div className="space-y-20 lg:space-y-28">
          {STEPS.map((s, i) => (
            <AltSection
              key={s.n}
              eyebrow={`Step ${s.n}`}
              title={s.title}
              subtitle={s.body}
              imageAlt={`Swahili lesson step ${s.n} — ${s.title}`}
              reversed={i % 2 === 1}
              badge={
                <span className="font-sans font-extrabold text-accent text-2xl leading-none">
                  {s.n}
                </span>
              }
            >
              <p className="mt-4 text-muted leading-relaxed">{s.extra}</p>
              <div className="mt-6 flex items-start gap-3 bg-accent-soft rounded-xl px-4 py-3">
                <span className="w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check />
                </span>
                <p className="text-ink text-sm font-medium leading-relaxed">
                  {s.accent}
                </p>
              </div>
            </AltSection>
          ))}
        </div>
      </Section>

      {/* FORMAT */}
      <Section id="format">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 items-start">
          <div className="lg:sticky lg:top-24">
            <SectionHeading
              eyebrow="Lesson format"
              title={
                <>
                  One-on-one.
                  <br />
                  Live.
                  <br />
                  <span className="text-accent">On Google Meet.</span>
                </>
              }
              subtitle="No classroom, no group, no pre-recorded videos. Every lesson is a live conversation between you and Divinar."
            />
            <div className="mt-6 relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/coach-poster.jpg"
                alt="A live one-on-one Swahili lesson on Google Meet"
                className="w-full h-full object-cover"
                fill
              />
            </div>
          </div>
          <div>
            <Accordion items={FORMAT_FAQ} />
          </div>
        </div>
      </Section>

      {/* PRICING */}
      <Section id="pricing" tone="card">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-start">
          <div>
            <SectionHeading
              eyebrow="Pricing & payment"
              title={
                <>
                  Clear rates.
                  <br />
                  <span className="text-accent">No surprises.</span>
                </>
              }
              subtitle="Two rates. No subscriptions, no long-term contracts. Pay per session, for as long as it works for you."
            />

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="card p-6">
                <p className="font-sans font-extrabold text-ink">Children</p>
                <p className="text-muted text-sm mb-4">Ages 6 – 18</p>
                <p className="font-sans font-extrabold text-4xl text-ink">
                  $20
                </p>
                <p className="text-muted text-sm">per session</p>
              </div>
              <div className="card p-6 border-accent">
                <p className="font-sans font-extrabold text-ink">Adults</p>
                <p className="text-muted text-sm mb-4">18+ years</p>
                <p className="font-sans font-extrabold text-4xl text-ink">
                  $30
                </p>
                <p className="text-muted text-sm">per session</p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-muted text-sm mb-3">
                Have a pricing question?
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="md"
                >
                  <WhatsApp />
                  WhatsApp Divinar
                </Button>
                <Button
                  href={`mailto:${CONTACT_EMAIL}`}
                  variant="secondary"
                  size="md"
                >
                  Email
                </Button>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <p className="font-sans font-bold text-ink mb-4">
              Common pricing questions
            </p>
            <Accordion
              items={[
                {
                  id: "p1",
                  question: "How much does a lesson cost?",
                  answer:
                    "Children (6–18): $20 per session. Adults (18+): $30 per session. Rates are in USD regardless of location.",
                },
                {
                  id: "p2",
                  question: "Is there a free trial lesson?",
                  answer:
                    "No. Every session — including the first — is a paid lesson at the standard rate, so your first lesson is a full class, not a sales call.",
                },
                {
                  id: "p3",
                  question: "Is payment upfront or after?",
                  answer:
                    "Message Divinar on WhatsApp to confirm current payment terms before booking.",
                },
                {
                  id: "p4",
                  question: "What payment methods are accepted?",
                  answer:
                    "Message Divinar on WhatsApp to confirm accepted payment methods for your country and currency.",
                },
                {
                  id: "p5",
                  question: "Can I book multiple sessions in advance?",
                  answer:
                    "Message Divinar on WhatsApp to ask about booking a block of sessions ahead.",
                },
                {
                  id: "p6",
                  question: "Do you offer translation separately?",
                  answer: `Yes — Divinar is also a Swahili translator and transcriber. Email ${CONTACT_EMAIL} to discuss a project.`,
                },
              ]}
            />
          </div>
        </div>
      </Section>

      <CTABand
        title={
          <>
            Ready to book{" "}
            <span className="text-white/90">your first lesson?</span>
          </>
        }
        subtitle="Message Divinar on WhatsApp — she'll reply personally and confirm a time that fits your timezone."
      />
    </>
  );
}
