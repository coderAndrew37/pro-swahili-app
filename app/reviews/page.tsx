// app/reviews/page.tsx
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  PHONE_KE,
  CONTACT_EMAIL,
} from '@/constants/gameData';
import { Testimonials } from '@/components/Homepage/Testimonials';

export const metadata: Metadata = {
  title: 'Reviews | Divinar Nyangarisa — Swahili Tutor Student Reviews',
  description:
    'Read reviews from students of Divinar Nyangarisa, a TSC-registered Kenyan Swahili tutor with 10+ years of teaching and translation experience.',
  keywords: [
    'Swahili tutor reviews',
    'Divinar Nyangarisa reviews',
    'Swahili teacher testimonials',
    'online Swahili tutor Kenya reviews',
  ],
};

const reviewJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Divinar Nyangarisa',
  jobTitle: 'Swahili Tutor, Translator and Transcriber',
  description:
    'TSC-registered Kenyan Swahili tutor with over 10 years of experience in teaching, translation, and online education.',
};

/* ── Trust strip data ─────────────────────────────────────────── */
const TRUST_POINTS = [
  {
    title: 'TSC Registered',
    body: 'Divinar is a registered teacher with Kenya\'s Teachers Service Commission, with a Bachelor of Education (Arts) in Kiswahili and Geography.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2l8 4-8 4-8-4 8-4zM3 10v6c0 1.5 3.6 3 8 3s8-1.5 8-3v-6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Real Classroom Experience',
    body: 'Over 10 years teaching, translating, and supporting students in British international schools — not just online tutoring.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M3 5h16v12H3zM3 9h16M7 13h4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'One Tutor, Every Lesson',
    body: 'Every review on this page is from a student or parent who worked directly with Divinar — there is no roster of other tutors.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2C9.34 2 8 3.34 8 5s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zM4 19c0-3.31 3.13-6 7-6s7 2.69 7 6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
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

      <div className="bg-white">

        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="relative min-h-[480px] lg:min-h-[560px] flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="/coach-poster.jpg"
              alt="Students learning Swahili online with Divinar Nyangarisa"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-[#0A1628]/65" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/85 via-[#0A1628]/50 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                  Reviews
                </span>
              </div>
              <h1
                className="text-white font-extrabold leading-tight tracking-tight mb-6"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
              >
                WHAT STUDENTS
                <br />
                <span className="text-[#E86B1C]">ACTUALLY SAY.</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed max-w-xl">
                Diplomats, parents, foreign spouses, and adult learners share
                what it&apos;s actually like to learn Swahili with Divinar.
              </p>
            </div>
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E86B1C] to-transparent opacity-40"
            aria-hidden="true"
          />
        </section>

        {/* ── TRUST STRIP ──────────────────────────────────────── */}
        <section className="bg-[#0A1628] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid sm:grid-cols-3 gap-8">
              {TRUST_POINTS.map((point) => (
                <div key={point.title}>
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-5">
                    {point.icon}
                  </div>
                  <p className="text-white font-extrabold text-base mb-2.5">{point.title}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{point.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────────── */}
        <Testimonials />

        {/* ── MEET DIVINAR ─────────────────────────────────────── */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

              {/* Sticky image + qualifications card */}
              <div className="lg:sticky lg:top-28">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                  <Image
                    src="/coach-poster.jpg"
                    alt="Divinar Nyangarisa, TSC-registered Kenyan Swahili tutor, translator and transcriber"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white rounded-2xl px-6 py-5 shadow-xl">
                      <p className="text-[#0A1628] font-extrabold text-base mb-0.5">
                        Divinar Nyangarisa
                      </p>
                      <p className="text-[#E86B1C] text-sm font-semibold mb-3">
                        Swahili Tutor · Translator · Transcriber
                      </p>
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
                        {['TSC Registered', 'B.Ed Arts', 'Native Speaker', 'MA In Progress'].map(
                          (tag) => (
                            <span
                              key={tag}
                              className="bg-[#F8FAFC] border border-slate-200 text-[#0A1628] text-xs font-semibold px-2.5 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bio copy */}
              <div>
                <div className="inline-flex items-center gap-2 mb-5">
                  <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                  <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                    Your Tutor
                  </span>
                </div>
                <h2
                  className="text-[#0A1628] font-extrabold leading-tight tracking-tight mb-6"
                  style={{ fontSize: 'clamp(1.875rem, 4vw, 2.75rem)' }}
                >
                  MEET DIVINAR.
                </h2>

                <div className="space-y-5 text-slate-600 text-lg leading-relaxed">
                  <p>
                    Divinar Nyang&apos;arisa is a Kenyan TSC-registered
                    teacher with over 10 years of experience in teaching,
                    translation, social media marketing, and administrative
                    support in British international schools. She is
                    currently pursuing a Master of Arts in Swahili and
                    Communication, and holds a Bachelor of Education in Arts
                    (Kiswahili &amp; Geography).
                  </p>
                  <p>
                    She grew up in Kenya and believes that good education
                    shapes not only minds but hearts as well — that learning
                    different languages and traditions makes students more
                    culturally appreciative, in ways that carry into their
                    daily and future lives.
                  </p>
                  <p>
                    Her teaching draws on up-to-date presentation skills
                    across online learning tools including Zoom, Google
                    Classroom, ClassDojo, and Google Meet. As a native
                    Kiswahili speaker, sharing her love for her language and
                    culture is her passion.
                  </p>
                  <p>
                    Outside of language teaching, Divinar is a mother of five
                    girls — including a set of quadruplets — and writes and
                    speaks publicly, both online and offline, on parenting
                    and mental health.
                  </p>
                </div>

                <div className="mt-9 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl transition-colors"
                  >
                    Message Divinar on WhatsApp
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center justify-center gap-2 border-2 border-slate-200 text-[#0A1628] font-semibold text-sm px-6 py-3.5 rounded-xl hover:border-[#E86B1C] transition-colors"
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
                READY TO BECOME
                <br />
                <span className="text-[#E86B1C]">THE NEXT REVIEW?</span>
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-10">
                Message Divinar on WhatsApp to book your first session — no
                free trial, just a real, focused lesson from the start.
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
                </div>
              </div>

              <div className="pt-8 border-t border-white/10 flex flex-wrap gap-6">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  See pricing
                </Link>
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