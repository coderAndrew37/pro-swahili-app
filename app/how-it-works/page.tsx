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
  title: "How Online Swahili Lessons Work | One-on-One & Group",
  description:
    "See how one-on-one and group online Swahili lessons work: book a time, join on Google Meet and practise between lessons. One-on-one: $20 children, $30 adults.",
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    title: "How Swahili Lessons Work — Divinar Nyangarisa",
    description:
      "Your times, your level, your goals. See how lessons work and what they cost.",
    url: "/how-it-works",
  },
};

const STEPS = [
  {
    n: "01",
    title: "Tell me about you",
    body: "Message me on WhatsApp. Tell me who's learning, how much Swahili you know, what you want it for and when you're free.",
    extra:
      "You'll hear from me, not a booking bot. We'll set up a discovery call so your first lesson starts where you are.",
    accent: "Have a question first? Just ask. You pay nothing to message me.",
    image: "/how-it-works-1.jpeg",
    imageAlt: "Person messaging on WhatsApp to book a Swahili lesson",
  },
  {
    n: "02",
    title: "Choose your time",
    body: "You tell me what suits you, and we agree a day and time in your timezone.",
    extra:
      "Whether you're in Kenya, elsewhere in Africa, Europe or North America, you don't have to work out the time difference alone.",
    accent: "Busy during the week? Take an evening or weekend slot.",
    image: "/why-us-home.jpeg",
    imageAlt: "Calendar showing a scheduled Swahili lesson time",
  },
  {
    n: "03",
    title: "Join on Google Meet",
    body: "When it's time, click the Google Meet link I send you and you're in.",
    extra:
      "Learn one-on-one for a lesson built around you, or join a group and practise with others.",
    accent: "Learn from your laptop, tablet or phone.",
    image: "/how-it-works-3.jpeg",
    imageAlt: "Student attending a live Swahili lesson on Google Meet",
  },
  {
    n: "04",
    title: "Keep it going between lessons",
    body: "Stuck on a word or unsure how to say it? Send me a WhatsApp message.",
    extra: "You leave with something to practise, and we go over it next time.",
    accent: "You're not on your own until the next lesson.",
    image: "/how-it-works-4.jpg",
    imageAlt: "Student practising Swahili vocabulary notes between lessons",
  },
] as const;

const FORMAT_FAQ = [
  {
    id: "f1",
    question: "Can I learn one-on-one or in a group?",
    answer:
      "Both. Choose private lessons or a group call, and message me to ask which suits you.",
  },
  {
    id: "f2",
    question: "What do I need to join a lesson?",
    answer:
      "A phone, tablet or laptop with an internet connection. I send you a Google Meet link before each lesson.",
  },
  {
    id: "f3",
    question: "How long is each lesson?",
    answer:
      "Message me on WhatsApp and I'll confirm the standard length and whether a shorter or longer lesson can work for you.",
  },
  {
    id: "f4",
    question: "Is it right for my age and level?",
    answer:
      "Yes, if you're 6 or older. I teach beginners to advanced learners, including diplomats, foreign spouses moving to Kenya and diaspora-born children reconnecting with their roots.",
  },
  {
    id: "f5",
    question: "Do I need any materials or textbooks?",
    answer:
      "Ask me before your first lesson and I'll tell you what, if anything, will help.",
  },
  {
    id: "f6",
    question: "What if I miss a session?",
    answer:
      "Message me on WhatsApp as early as you can, and we'll look for another time.",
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
            Know what to expect{" "}
            <span className="text-accent">before your first lesson.</span>
          </h1>
          <p className="mt-5 text-muted text-lg max-w-xl mx-auto">
            See how you book, what happens in a lesson and what you&apos;ll pay.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            {[
              { label: "How you start", href: "#process" },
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
            eyebrow="How you start"
            title={
              <>
                From first message
                <br />
                <span className="text-accent">to first lesson.</span>
              </>
            }
            subtitle="Four simple steps, and the first is a WhatsApp message. No forms or booking system to figure out."
          />
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "$20", label: "Children / session" },
              { value: "$30", label: "Adults / session" },
              { value: "1-on-1", label: "Or in a group" },
              { value: "Google Meet", label: "Join from anywhere" },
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
              image={s.image} // ← new line
              imageAlt={s.imageAlt} // ← renamed from the template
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
                  One-on-one or group.
                  <br />
                  Live.
                  <br />
                  <span className="text-accent">On Google Meet.</span>
                </>
              }
              subtitle="No pre-recorded videos. You talk, I listen and help you say it better."
            />
            <div className="mt-6 relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/coach-poster.jpg"
                alt="A live online Swahili lesson on Google Meet"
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
              subtitle="These are one-on-one rates; message me for group rates. Pay per lesson and continue for as long as it helps you. No subscription or long-term contract."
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
                  Book a discovery call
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
                    "No. We start with a discovery call to talk about your level and goals. Your first lesson is a full class at the standard rate.",
                },
                {
                  id: "p3",
                  question: "Is payment upfront or after?",
                  answer:
                    "Message me on WhatsApp and I'll confirm the current payment terms before you book.",
                },
                {
                  id: "p4",
                  question: "What payment methods are accepted?",
                  answer:
                    "Message me on WhatsApp and I'll confirm how you can pay from your country and in your currency.",
                },
                {
                  id: "p5",
                  question: "Can I book multiple sessions in advance?",
                  answer:
                    "Message me on WhatsApp to ask about booking a block of lessons ahead.",
                },
                {
                  id: "p6",
                  question: "Can you translate something for me?",
                  answer: `Yes. I also translate and transcribe Swahili. Email ${CONTACT_EMAIL} and tell me about your project.`,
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
            <span className="text-white/90">your discovery call?</span>
          </>
        }
        subtitle="Message me on WhatsApp and we'll find a time that fits your timezone."
      />
    </>
  );
}
