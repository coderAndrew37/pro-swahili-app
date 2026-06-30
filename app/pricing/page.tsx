// app/pricing/page.tsx
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  PHONE_KE,
  CONTACT_EMAIL,
} from '@/constants/gameData';

export const metadata: Metadata = {
  title: 'Pricing | Divinar Nyangarisa — Swahili Lessons from $20 per Session',
  description:
    'Swahili lesson pricing with Divinar Nyangarisa: $20 per session for children (6–18), $30 for adults. No subscriptions, no contracts, no free trial. Pay per session.',
  keywords: [
    'Swahili lesson price',
    'how much Swahili lessons cost',
    'online Swahili tutor rates',
    'Swahili lessons $20',
    'Swahili lessons for children cost',
    'Swahili tutor fee Kenya',
  ],
};

const pricingJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Online Swahili Lessons',
  provider: {
    '@type': 'Person',
    name: 'Divinar Nyangarisa',
    jobTitle: 'Swahili Tutor, Translator and Transcriber',
  },
  offers: [
    {
      '@type': 'Offer',
      name: "Children's Swahili Lesson (6–18 years)",
      price: '20',
      priceCurrency: 'USD',
      description: 'Live 1-on-1 Swahili lesson for children aged 6–18.',
    },
    {
      '@type': 'Offer',
      name: 'Adult Swahili Lesson (18+)',
      price: '30',
      priceCurrency: 'USD',
      description: 'Live 1-on-1 Swahili lesson for adults aged 18 and over.',
    },
  ],
};

/* ── What's included data ─────────────────────────────────────── */
const INCLUDED = [
  {
    title: 'Live 1-on-1 Session',
    description: 'Every lesson is a live, focused conversation with me on Google Meet — no group classes, no recordings.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2C9.34 2 8 3.34 8 5s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zM4 19c0-3.31 3.13-6 7-6s7 2.69 7 6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Curriculum Built Around Your Goals',
    description: 'No fixed textbook to march through — lessons are shaped around why you are learning and how you will use the language.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M3 5h16M3 11h16M3 17h10" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Native Kenyan Pronunciation & Idiom',
    description: 'Learn Swahili as it is actually spoken in Kenya — rhythm, accent, and idiom from a native speaker, not a textbook recording.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 17c3.31 0 6-2.69 6-6V8a6 6 0 10-12 0v3c0 3.31 2.69 6 6 6zM5 11a6 6 0 0012 0M11 20v-3" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'WhatsApp Support Between Sessions',
    description: 'Quick vocabulary questions, pronunciation checks, or scheduling — I am reachable between lessons, not just during them.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M3 19l1.4-3.6A7.5 7.5 0 1110 17.4L3 19z" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Beginner to Advanced — All Covered',
    description: 'From absolute zero to fluency refinement, sessions adapt to your current level and move at the pace that suits you.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M3 17l4-9 4 9M5 14h4M13 7v10M13 7l5 3M13 17l5-3" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Translation & Transcription Also Available',
    description: 'I also work professionally as a Swahili translator and transcriber — message me separately to discuss a project.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M4 4h9l5 5v9a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M13 4v5h5M7 13h8M7 16h5" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
] as const;

/* ── Pricing FAQ data ──────────────────────────────────────────── */
const PRICING_FAQ = [
  {
    id: 'pf-1',
    question: 'How much does a lesson cost?',
    answer:
      'Children (ages 6–18) are $20 per session. Adults (18+) are $30 per session. Rates are set in USD regardless of where you are based.',
  },
  {
    id: 'pf-2',
    question: 'Is there a free trial?',
    answer:
      'No. Every session — including the first — is a paid lesson at the standard rate. This keeps your first lesson a full, focused class rather than a sales pitch.',
  },
  {
    id: 'pf-3',
    question: 'Is payment upfront or after the lesson?',
    answer: 'Message me directly on WhatsApp to confirm current payment terms before booking your first session.',
  },
  {
    id: 'pf-4',
    question: 'What payment methods are accepted?',
    answer: 'Message me on WhatsApp to confirm which payment methods I currently accepts for your country and currency.',
  },
  {
    id: 'pf-5',
    question: 'Can I book multiple sessions in advance?',
    answer: 'Message me on WhatsApp to ask about booking a block of sessions ahead of time.',
  },
  {
    id: 'pf-6',
    question: 'Is the $20 rate for all children under 18?',
    answer: 'Yes — the $20 children\'s rate applies to all students aged 6 through 18. Learners 18 and over are billed at the adult rate.',
  },
  {
    id: 'pf-7',
    question: 'Do diplomats and foreign spouses pay the adult rate?',
    answer: 'Yes. Diplomats, embassy staff, and foreign spouses are billed at the standard adult rate of $30 per session.',
  },
  {
    id: 'pf-8',
    question: 'Do you also offer translation and transcription?',
    answer: 'Yes. I work professionally as a Swahili translator and transcriber alongside teaching. Message me separately on WhatsApp or email divinarogari@gmail.com to discuss a project.',
  },
  {
    id: 'pf-9',
    question: 'What if I need to cancel or reschedule?',
    answer: 'Message me on WhatsApp as early as possible. I will advise on rescheduling based on my current availability.',
  },
] as const;

export default function PricingPage() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }}
      />

      <div className="bg-white">

        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="relative min-h-[560px] lg:min-h-[680px] flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="/coach-poster.jpg"
              alt="Divinar Nyangarisa, Swahili tutor, preparing for an online lesson"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-[#0A1628]/65" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/85 via-[#0A1628]/50 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                  Pricing
                </span>
              </div>
              <h1
                className="text-white font-extrabold leading-tight tracking-tight mb-6"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
              >
                CLEAR, HONEST
                <br />
                <span className="text-[#E86B1C]">PRICING.</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl">
                Two flat rates. No subscriptions, no contracts, no free trial
                that turns into a sales call. You pay per session, and every
                session — including the first — is a full, focused lesson.
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  { label: "Children's Rate", href: '#children' },
                  { label: "Adults' Rate", href: '#adults' },
                  { label: 'Pricing FAQ', href: '#faq' },
                ].map((anchor) => (
                  <a
                    key={anchor.label}
                    href={anchor.href}
                    className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
                  >
                    {anchor.label}
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M6 2v8M2 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E86B1C] to-transparent opacity-40"
            aria-hidden="true"
          />
        </section>

        {/* ── RATE SUMMARY STRIP ───────────────────────────────── */}
        <section className="bg-[#0A1628] py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-5 justify-center">
                <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                  The Rates
                </span>
              </div>
              <h2
                className="text-white font-extrabold leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.875rem, 4vw, 2.75rem)' }}
              >
                ONE TUTOR. TWO RATES.
                <br />
                <span className="text-[#E86B1C]">NOTHING ELSE TO FIGURE OUT.</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {/* Children card */}
              <div className="bg-white rounded-3xl p-8 lg:p-10">
                <p className="text-[#0A1628] font-extrabold text-lg mb-1">Children</p>
                <p className="text-slate-500 text-sm mb-6">Ages 6 – 18</p>
                <p className="font-extrabold text-5xl text-[#0A1628] mb-1">$20</p>
                <p className="text-slate-500 text-sm mb-7">per session</p>
                <ul className="flex flex-col gap-3 mb-8">
                  {[
                    'Live 1-on-1 lesson on Google Meet',
                    'Child-friendly, patient pace',
                    'Cultural grounding alongside vocabulary',
                    'WhatsApp updates for parents',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 mt-0.5" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 11 11" fill="none">
                          <path d="M2 5.5l2.5 2.5 4.5-4.5" stroke="#E86B1C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="text-slate-600 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  Enrol Now
                </a>
              </div>

              {/* Adults card */}
              <div className="bg-[#111c30] border border-white/10 rounded-3xl p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/5" aria-hidden="true" />
                <p className="text-white font-extrabold text-lg mb-1 relative z-10">Adults</p>
                <p className="text-slate-400 text-sm mb-6 relative z-10">18+ years</p>
                <p className="font-extrabold text-5xl text-white mb-1 relative z-10">$30</p>
                <p className="text-slate-400 text-sm mb-7 relative z-10">per session</p>
                <ul className="flex flex-col gap-3 mb-8 relative z-10">
                  {[
                    'Live 1-on-1 lesson on Google Meet',
                    'Practical, conversational focus',
                    'Professional register for diplomats',
                    'Flexible for travel, work, or personal use',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#E86B1C]/20 flex items-center justify-center flex-shrink-0 mt-0.5" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 11 11" fill="none">
                          <path d="M2 5.5l2.5 2.5 4.5-4.5" stroke="#E86B1C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="text-slate-300 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl transition-colors relative z-10"
                >
                  Enrol Now
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── CHILDREN'S RATE SECTION ───────────────────────────── */}
        <section id="children" className="scroll-mt-20">
          <div className="grid lg:grid-cols-2 items-stretch">
            <div className="relative min-h-[420px] lg:min-h-[580px] lg:order-1">
              <Image
                src="/coach-poster.jpg"
                alt="Child attending an online Swahili lesson"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-[#0A1628]/25" />
              <div className="absolute top-8 left-8">
                <span className="inline-block bg-[#E86B1C] text-white font-extrabold text-sm px-4 py-2 rounded-full shadow-lg">
                  $20 / session
                </span>
              </div>
            </div>

            <div className="bg-white flex items-center lg:order-2">
              <div className="px-8 py-14 lg:px-14 lg:py-20 max-w-xl">
                <div className="inline-flex items-center gap-2 mb-5">
                  <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                  <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                    Children — Ages 6 to 18
                  </span>
                </div>
                <h2
                  className="text-[#0A1628] font-extrabold leading-tight tracking-tight mb-6"
                  style={{ fontSize: 'clamp(1.875rem, 3.5vw, 2.75rem)' }}
                >
                  $20 PER SESSION.
                  <br />
                  <span className="text-[#E86B1C]">A PATIENT, CHILD-FIRST APPROACH.</span>
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-5">
                  Lessons for children move at a child&apos;s pace — short
                  focused activities, plenty of encouragement, and a
                  child-friendly teaching style that adapts to age and
                  attention span.
                </p>
                <p className="text-slate-500 text-base leading-relaxed mb-8">
                  This rate covers diaspora-born children reconnecting with
                  their roots, children living in Kenya, and any learner
                  between the ages of 6 and 18 — at any starting level, from
                  zero Swahili to conversational.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-sm px-6 py-3 rounded-xl transition-colors"
                >
                  Enquire About Children&apos;s Lessons
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── ADULTS' RATE SECTION ──────────────────────────────── */}
        <section id="adults" className="scroll-mt-20">
          <div className="grid lg:grid-cols-2 items-stretch">
            <div className="relative min-h-[420px] lg:min-h-[580px] lg:order-2">
              <Image
                src="/coach-poster.jpg"
                alt="Adult learner attending a Swahili lesson by video call"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-[#0A1628]/25" />
              <div className="absolute top-8 left-8">
                <span className="inline-block bg-[#E86B1C] text-white font-extrabold text-sm px-4 py-2 rounded-full shadow-lg">
                  $30 / session
                </span>
              </div>
            </div>

            <div className="bg-white flex items-center lg:order-1">
              <div className="px-8 py-14 lg:px-14 lg:py-20 max-w-xl">
                <div className="inline-flex items-center gap-2 mb-5">
                  <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                  <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                    Adults — 18 and Over
                  </span>
                </div>
                <h2
                  className="text-[#0A1628] font-extrabold leading-tight tracking-tight mb-6"
                  style={{ fontSize: 'clamp(1.875rem, 3.5vw, 2.75rem)' }}
                >
                  $30 PER SESSION.
                  <br />
                  <span className="text-[#E86B1C]">PRACTICAL FROM DAY ONE.</span>
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-5">
                  Adult sessions are conversational and practical — built
                  around the Swahili you actually need, whether that&apos;s
                  daily life in Kenya, formal engagements, or travel.
                </p>
                <p className="text-slate-500 text-base leading-relaxed mb-8">
                  This rate applies to diplomats and embassy staff posted to
                  Kenya, foreign spouses settling in, and general adult
                  learners of any level — fully flexible to your purpose for
                  learning.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-sm px-6 py-3 rounded-xl transition-colors"
                >
                  Enquire About Adult Lessons
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHAT'S INCLUDED ───────────────────────────────────── */}
        <section className="bg-[#F8FAFC] py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-5 justify-center">
                <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                  What&apos;s Included
                </span>
              </div>
              <h2
                className="text-[#0A1628] font-extrabold leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.875rem, 4vw, 2.75rem)' }}
              >
                EVERY SESSION, EVERY TIME.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {INCLUDED.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-3xl p-8 hover:border-[#E86B1C]/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0A1628] flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                  <p className="text-[#0A1628] font-extrabold text-lg mb-2.5">{item.title}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRICING FAQ ──────────────────────────────────────── */}
        <section id="faq" className="py-24 lg:py-32 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

              <div className="lg:sticky lg:top-28 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 mb-5">
                    <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                    <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                      Pricing FAQ
                    </span>
                  </div>
                  <h2
                    className="text-[#0A1628] font-extrabold leading-tight tracking-tight mb-5"
                    style={{ fontSize: 'clamp(1.875rem, 4vw, 2.75rem)' }}
                  >
                    QUESTIONS ABOUT
                    <br />
                    <span className="text-[#E86B1C]">THE RATES?</span>
                  </h2>
                  <p className="text-slate-500 text-lg leading-relaxed">
                    The most common pricing questions, answered directly. For
                    anything specific to your situation, message me.
                  </p>
                </div>

                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden hidden lg:block">
                  <Image
                    src="/coach-poster.jpg"
                    alt="Divinar Nyangarisa, Swahili tutor, translator and transcriber"
                    fill
                    className="object-cover object-top"
                    sizes="50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white rounded-2xl px-6 py-5 shadow-xl">
                      <p className="text-[#0A1628] font-extrabold text-base">
                        Divinar Nyangarisa
                      </p>
                      <p className="text-[#E86B1C] text-sm font-semibold mb-3">
                        Swahili Tutor · Translator · Transcriber
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#0A1628] text-sm font-semibold hover:text-[#E86B1C] transition-colors"
                      >
                        Message me directly →
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Accordion items={PRICING_FAQ} />
              </div>
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────── */}
        <section className="relative py-28 lg:py-36 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/coach-poster.jpg"
              alt="Online Swahili lesson with Divinar Nyangarisa"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#0A1628]/75" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/90 via-[#0A1628]/60 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
            <div className="max-w-2xl">
              <h2
                className="text-white font-extrabold leading-tight tracking-tight mb-5"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
              >
                READY TO START?
                <br />
                <span className="text-[#E86B1C]">BOOK YOUR FIRST SESSION.</span>
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-10">
                Message me on WhatsApp with your age group, current
                level, and the days that work for you — I&apos;ll confirm
                a time and you&apos;re set.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-start mb-10">
                <Button
                  as="a"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="xl"
                >
                  Chat on WhatsApp
                </Button>
                <div className="flex flex-col gap-1.5 justify-center">
                  <a
                    href={`tel:${PHONE_KE.replace(/\s/g, '')}`}
                    className="text-slate-300 hover:text-white font-semibold text-base underline underline-offset-4 transition-colors"
                  >
                    {PHONE_KE}
                  </a>
                  <a
                    href="tel:+12054177673"
                    className="text-slate-400 hover:text-white text-sm underline underline-offset-4 transition-colors"
                  >
                    +1 (205) 417-7673
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-slate-400 hover:text-white text-sm underline underline-offset-4 transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              <div className="pt-8 border-t border-white/10 flex flex-wrap gap-6">
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  How lessons work
                </Link>
                <Link
                  href="/who-we-serve"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Who we serve
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Back to homepage
                </Link>
              </div>
            </div>
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E86B1C] to-transparent opacity-30"
            aria-hidden="true"
          />
        </section>
      </div>
    </>
  );
}