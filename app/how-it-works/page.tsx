// app/how-it-works/page.tsx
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
  title: 'How Swahili Lessons Work | Divinar Nyangarisa — Online Swahili Tutor',
  description:
    'How online Swahili lessons with Divinar Nyangarisa work: scheduling, session format, pricing, and payment — everything you need to know before booking.',
  keywords: [
    'how online Swahili lessons work',
    'Swahili tutor pricing',
    'private Swahili classes Kenya',
    'Swahili lesson process',
    'book Swahili tutor online',
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How are lessons conducted?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Lessons are held live, one-on-one, over Google Meet. You only need a stable internet connection and a device with a camera and microphone — no special software or app downloads.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are there group classes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Lessons are currently offered one-on-one to give each student full, focused attention. Message Divinar directly on WhatsApp if you are enquiring on behalf of a small group.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much do lessons cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Children (ages 6–18) are $20 per session. Adults are $30 per session. There are no subscriptions or long-term contracts.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is payment made before or after the lesson?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Message Divinar directly on WhatsApp to confirm current payment terms for your session.',
      },
    },
  ],
};

/* ── Step data ─────────────────────────────────────────────────── */
const STEPS = [
  {
    number: '01',
    title: 'Message Divinar on WhatsApp',
    description:
      'Reach out and share a little about yourself or your child — your current Swahili level, goals, and the days and times that work for you.',
    detail:
      'You\'ll get a real reply from Divinar, not a booking bot. She\'ll ask a few questions so the first session is already tailored to you.',
    image: '/coach-poster.jpg',
    imageAlt: 'Person sending a WhatsApp message to book a Swahili lesson',
    accent: 'Message first, schedule second — no upfront payment to just ask a question.',
  },
  {
    number: '02',
    title: 'Agree a Schedule',
    description:
      'Divinar will confirm a day and time that works across your timezone. Evening and weekend slots are available for international clients.',
    detail:
      'She teaches students in Kenya, across Africa, in Europe, and North America — scheduling across timezones is something she does every day.',
    image: '/coach-poster.jpg',
    imageAlt: 'Calendar showing a scheduled Swahili lesson',
    accent: 'Flexible slots — including evenings and weekends for diaspora and international clients.',
  },
  {
    number: '03',
    title: 'Join on Google Meet',
    description:
      'At the agreed time, click the Google Meet link Divinar sends you. No app downloads, no account setup — just click and join.',
    detail:
      'Lessons are fully live and one-on-one. Divinar adapts in real time to what you find easy and what needs more work — the way a good tutor always does.',
    image: '/coach-poster.jpg',
    imageAlt: 'Student attending a live Swahili lesson on Google Meet',
    accent: 'No software to install. Works on any laptop, tablet, or phone.',
  },
  {
    number: '04',
    title: 'Practice Between Lessons',
    description:
      'Between sessions, Divinar is reachable on WhatsApp for quick vocabulary questions, pronunciation checks, or to schedule your next lesson.',
    detail:
      'Real fluency comes from practice outside the classroom too. Divinar gives you things to practise between sessions and follows up on them next time.',
    image: '/coach-poster.jpg',
    imageAlt: 'Student studying Swahili vocabulary notes between lessons',
    accent: 'WhatsApp support between sessions — not just during the lesson.',
  },
] as const;

/* ── FAQ data ──────────────────────────────────────────────────── */
const FORMAT_FAQ = [
  {
    id: 'format-1',
    question: 'Is it one-on-one or group lessons?',
    answer:
      'One-on-one only — just you (or your child) and Divinar. No classrooms, no waiting for others to catch up. The lesson moves at your pace, full stop.',
  },
  {
    id: 'format-2',
    question: 'What platform do classes happen on?',
    answer:
      'Google Meet. Divinar sends a link before each session. No installation, no paid subscription, no new accounts required on your end.',
  },
  {
    id: 'format-3',
    question: 'How long is each session?',
    answer:
      'Message Divinar on WhatsApp to confirm the standard session length and whether shorter or longer sessions can be arranged for your situation.',
  },
  {
    id: 'format-4',
    question: 'What ages and levels do you teach?',
    answer:
      'Children aged 6–18 and adults of any age, from absolute beginners through to advanced learners. Divinar teaches diplomats, foreign spouses relocating to Kenya, and diaspora-born children reconnecting with their African roots.',
  },
  {
    id: 'format-5',
    question: 'Do I need any materials or textbooks?',
    answer:
      'Ask Divinar directly — she will let you know what, if anything, is useful to have before your first session.',
  },
  {
    id: 'format-6',
    question: 'What if I miss a session?',
    answer:
      'Message Divinar on WhatsApp as early as possible. She will advise on rescheduling based on her current availability.',
  },
] as const;

const PRICING_FAQ = [
  {
    id: 'price-1',
    question: 'How much does a lesson cost?',
    answer:
      'Children (6–18 years): $20 per session. Adults (18+): $30 per session. Rates are set in USD and apply regardless of your location.',
  },
  {
    id: 'price-2',
    question: 'Is there a free trial lesson?',
    answer:
      'No. Every session — including the first — is a paid lesson at the standard rate. This means your first lesson is a full, focused class, not a sales call.',
  },
  {
    id: 'price-3',
    question: 'Is payment upfront or after the lesson?',
    answer:
      'Message Divinar directly on WhatsApp to confirm payment terms before booking your first session.',
  },
  {
    id: 'price-4',
    question: 'What payment methods are accepted?',
    answer:
      'Message Divinar on WhatsApp to confirm which payment methods she currently accepts for your country and currency.',
  },
  {
    id: 'price-5',
    question: 'Can I book and pay for multiple sessions in advance?',
    answer:
      'Message Divinar on WhatsApp to ask about booking a block of sessions in advance.',
  },
  {
    id: 'price-6',
    question: 'Do you offer translation or transcription separately from lessons?',
    answer:
      'Yes. Divinar is also a Swahili translator and transcriber. Message her on WhatsApp or email divinarogari@gmail.com to discuss a translation or transcription project.',
  },
] as const;

/* ── Step section — alternating image/copy layout ─────────────── */
interface StepProps {
  number: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  accent: string;
  isReversed: boolean;
}

const StepSection = ({
  number,
  title,
  description,
  detail,
  image,
  imageAlt,
  accent,
  isReversed,
}: StepProps) => (
  <div
    className={`grid lg:grid-cols-2 gap-0 items-stretch ${
      isReversed ? 'lg:flex-row-reverse' : ''
    }`}
  >
    {/* Image column */}
    <div className={`relative min-h-[380px] lg:min-h-[520px] ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      {/* Overlay scrim — stronger on mobile so number badge reads */}
      <div className="absolute inset-0 bg-[#0A1628]/30" />

      {/* Step number — top-left badge on the image */}
      <div className="absolute top-8 left-8">
        <span className="text-[#E86B1C] font-extrabold text-6xl leading-none opacity-90 select-none">
          {number}
        </span>
      </div>
    </div>

    {/* Copy column */}
    <div
      className={`bg-white flex items-center ${
        isReversed ? 'lg:order-1' : 'lg:order-2'
      }`}
    >
      <div className="px-8 py-14 lg:px-16 lg:py-20 max-w-xl">
        <h2 className="text-[#0A1628] font-extrabold text-2xl lg:text-3xl leading-tight mb-5">
          {title}
        </h2>
        <p className="text-slate-600 text-lg leading-relaxed mb-5">
          {description}
        </p>
        <p className="text-slate-500 text-base leading-relaxed mb-8">
          {detail}
        </p>
        <div className="flex items-start gap-3 bg-orange-50 border border-orange-100 rounded-2xl px-5 py-4">
          <span
            className="w-5 h-5 rounded-full bg-[#E86B1C] flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path
                d="M2 5.5l2.5 2.5 4.5-4.5"
                stroke="white"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <p className="text-[#0A1628] text-sm font-medium leading-relaxed">{accent}</p>
        </div>
      </div>
    </div>
  </div>
);

/* ── Page ──────────────────────────────────────────────────────── */
export default function HowItWorksPage() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="bg-white">

        {/* ── HERO — full-width image background ───────────────── */}
        <section className="relative min-h-[540px] lg:min-h-[640px] flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="/coach-poster.jpg"
              alt="Divinar Nyangarisa conducting a live online Swahili lesson"
              fill
              className="object-cover object-top"
              priority
            />
            <div className="absolute inset-0 bg-[#0A1628]/65" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/80 via-[#0A1628]/50 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                  How It Works
                </span>
              </div>
              <h1
                className="text-white font-extrabold leading-tight tracking-tight mb-6"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
              >
                EVERYTHING YOU NEED TO KNOW
                <br />
                <span className="text-[#E86B1C]">BEFORE YOUR FIRST LESSON.</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl">
                How sessions are conducted, what they cost, and how payment
                works — clearly laid out, no surprises.
              </p>

              {/* Quick-nav anchors */}
              <div className="flex flex-wrap gap-3">
                {[
                  { label: 'The Process', href: '#process' },
                  { label: 'Lesson Format', href: '#format' },
                  { label: 'Pricing', href: '#pricing' },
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

          {/* Bottom accent line */}
          <div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E86B1C] to-transparent opacity-40"
            aria-hidden="true"
          />
        </section>

        {/* ── PROCESS INTRO ────────────────────────────────────── */}
        <section id="process" className="bg-[#F8FAFC] py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <div className="inline-flex items-center gap-2 mb-5">
                  <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                  <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                    The Process
                  </span>
                </div>
                <h2
                  className="text-[#0A1628] font-extrabold leading-tight tracking-tight mb-6"
                  style={{ fontSize: 'clamp(1.875rem, 4vw, 2.75rem)' }}
                >
                  FROM FIRST MESSAGE
                  <br />
                  TO FIRST LESSON.
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed">
                  Four steps. No complicated forms, no waiting weeks for a
                  slot, no booking system to navigate. Just a WhatsApp message
                  and a scheduled time.
                </p>

                {/* Step number strip */}
                <div className="mt-8 flex items-center gap-3">
                  {STEPS.map((step, i) => (
                    <a
                      key={step.number}
                      href={`#step-${i + 1}`}
                      className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[#E86B1C] text-[#E86B1C] font-extrabold text-sm hover:bg-[#E86B1C] hover:text-white transition-colors"
                    >
                      {i + 1}
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick stat pills */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '$20', label: 'Children / session' },
                  { value: '$30', label: 'Adults / session' },
                  { value: '1-on-1', label: 'Every lesson' },
                  { value: 'Google Meet', label: 'Platform used' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white border border-slate-200 rounded-2xl p-6 text-center"
                  >
                    <p className="text-[#E86B1C] font-extrabold text-2xl leading-none mb-1">
                      {stat.value}
                    </p>
                    <p className="text-slate-500 text-xs">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── STEP SECTIONS — alternating image/copy ───────────── */}
        <div className="divide-y divide-slate-100">
          {STEPS.map((step, index) => (
            <div key={step.number} id={`step-${index + 1}`}>
              <StepSection
                {...step}
                isReversed={index % 2 !== 0}
              />
            </div>
          ))}
        </div>

        {/* ── LESSON FORMAT ────────────────────────────────────── */}
        <section id="format" className="bg-[#F8FAFC] py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

              {/* Sticky image column */}
              <div className="lg:sticky lg:top-28 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 mb-5">
                    <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                    <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                      Lesson Format
                    </span>
                  </div>
                  <h2
                    className="text-[#0A1628] font-extrabold leading-tight tracking-tight mb-5"
                    style={{ fontSize: 'clamp(1.875rem, 4vw, 2.75rem)' }}
                  >
                    ONE-ON-ONE.
                    <br />
                    LIVE.
                    <br />
                    <span className="text-[#E86B1C]">ON GOOGLE MEET.</span>
                  </h2>
                  <p className="text-slate-500 text-lg leading-relaxed">
                    No classroom, no group, no pre-recorded videos. Every
                    lesson is a live conversation between you and Divinar.
                  </p>
                </div>

                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
                  <Image
                    src="/coach-poster.jpg"
                    alt="A live one-on-one Swahili lesson on Google Meet"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Floating badge */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-[#0A1628]/80 backdrop-blur-sm border border-white/10 rounded-2xl px-5 py-4">
                      <p className="text-white font-semibold text-sm">
                        Google Meet — no downloads required
                      </p>
                      <p className="text-slate-400 text-xs mt-0.5">
                        Works on any device with a browser
                      </p>
                    </div>
                  </div>
                </div>

                {/* Second image */}
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden hidden lg:block">
                  <Image
                    src="/coach-poster.jpg"
                    alt="Divinar Nyangarisa, Swahili tutor, translator and transcriber"
                    fill
                    className="object-cover object-top"
                    sizes="50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <p className="text-white font-extrabold text-base">Divinar Nyangarisa</p>
                    <p className="text-[#E86B1C] text-sm font-medium">
                      Tutor · Translator · Transcriber
                    </p>
                  </div>
                </div>
              </div>

              {/* Accordion */}
              <div>
                <Accordion items={FORMAT_FAQ} />
              </div>
            </div>
          </div>
        </section>

        {/* ── PRICING ──────────────────────────────────────────── */}
        <section id="pricing" className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

              {/* Copy + rate cards */}
              <div>
                <div className="inline-flex items-center gap-2 mb-5">
                  <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                  <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                    Pricing &amp; Payment
                  </span>
                </div>
                <h2
                  className="text-[#0A1628] font-extrabold leading-tight tracking-tight mb-5"
                  style={{ fontSize: 'clamp(1.875rem, 4vw, 2.75rem)' }}
                >
                  CLEAR RATES.
                  <br />
                  <span className="text-[#E86B1C]">NO SURPRISES.</span>
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed mb-10">
                  Two rates. No subscriptions, no long-term contracts, no
                  free trial that becomes a sales call. Pay per session, as
                  long as it works for you.
                </p>

                {/* Rate cards */}
                <div className="grid sm:grid-cols-2 gap-5 mb-10">
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-3xl p-7">
                    <p className="text-[#0A1628] font-extrabold text-lg mb-1">Children</p>
                    <p className="text-slate-500 text-sm mb-5">Ages 6 – 18</p>
                    <p className="font-extrabold text-4xl text-[#0A1628] mb-1">
                      $20
                    </p>
                    <p className="text-slate-500 text-sm">per session</p>
                  </div>

                  <div className="bg-[#0A1628] rounded-3xl p-7 relative overflow-hidden">
                    <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/5" aria-hidden="true" />
                    <p className="text-white font-extrabold text-lg mb-1 relative z-10">Adults</p>
                    <p className="text-slate-400 text-sm mb-5 relative z-10">18+ years</p>
                    <p className="font-extrabold text-4xl text-white mb-1 relative z-10">
                      $30
                    </p>
                    <p className="text-slate-400 text-sm relative z-10">per session</p>
                    <div className="absolute bottom-4 right-4">
                      <span className="bg-[#E86B1C] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                        Incl. Diplomats
                      </span>
                    </div>
                  </div>
                </div>

                <Accordion items={PRICING_FAQ} />
              </div>

              {/* Image column */}
              <div className="space-y-5">
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
                  <Image
                    src="/coach-poster.jpg"
                    alt="Divinar Nyangarisa, native Kenyan Swahili tutor"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-transparent to-transparent" />

                  {/* Name card */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white rounded-2xl px-6 py-5 shadow-xl">
                      <p className="text-[#0A1628] font-extrabold text-base">
                        Divinar Nyangarisa
                      </p>
                      <p className="text-[#E86B1C] text-sm font-semibold mb-3">
                        Swahili Tutor · Translator · Transcriber
                      </p>
                      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                        <div>
                          <p className="text-[#E86B1C] font-extrabold text-xl">$20</p>
                          <p className="text-slate-500 text-xs">Children / session</p>
                        </div>
                        <div>
                          <p className="text-[#E86B1C] font-extrabold text-xl">$30</p>
                          <p className="text-slate-500 text-xs">Adults / session</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact strip below image */}
                <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-5 flex flex-col gap-3">
                  <p className="text-[#0A1628] font-semibold text-sm">
                    Have a pricing question? Reach out directly:
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#25D366] font-semibold text-sm hover:underline underline-offset-4"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    WhatsApp Divinar
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-slate-500 text-sm hover:text-[#0A1628] transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────── */}
        <section className="relative py-28 lg:py-36 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/coach-poster.jpg"
              alt="Online Swahili lesson in progress"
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
                STILL HAVE QUESTIONS?
                <br />
                <span className="text-[#E86B1C]">JUST ASK DIVINAR.</span>
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-10">
                Message her on WhatsApp before you book — she&apos;ll answer
                scheduling, payment, or curriculum questions directly.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-start">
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
                <div className="flex flex-col gap-1.5">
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
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-white/10">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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