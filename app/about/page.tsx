// app/about/page.tsx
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
  title: 'About Divinar Nyangarisa | TSC-Registered Kenyan Swahili Tutor',
  description:
    'Meet Divinar Nyangarisa — a TSC-registered Kenyan Swahili teacher, translator and transcriber with 10+ years of experience teaching in British international schools.',
  keywords: [
    'Divinar Nyangarisa',
    'Swahili tutor Kenya',
    'TSC registered Swahili teacher',
    'native Kiswahili speaker tutor',
    'Swahili translator Kenya',
  ],
};

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Divinar Nyangarisa',
  jobTitle: 'Swahili Tutor, Translator and Transcriber',
  description:
    'Kenyan TSC-registered teacher with over 10 years of experience in teaching, translation, social media marketing and administrative support in British international schools. Native Kiswahili speaker pursuing a Master of Arts in Swahili and Communication.',
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'Bachelor of Education (Arts) — Kiswahili & Geography' },
  ],
  knowsLanguage: ['Swahili', 'English'],
};

/* ── Quick credential pills ───────────────────────────────────── */
const CREDENTIAL_PILLS = [
  { value: 'TSC', label: 'Registered teacher' },
  { value: '10+ yrs', label: 'Teaching & translation' },
  { value: 'B.Ed Arts', label: 'Kiswahili & Geography' },
  { value: 'MA', label: 'Swahili & Communication (in progress)' },
] as const;

/* ── Alternating bio section component ───────────────────────── */
interface BioSectionProps {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  image: string;
  imageAlt: string;
  paragraphs: ReadonlyArray<string>;
  isReversed: boolean;
  id: string;
}

const BioSection = ({
  eyebrow,
  headline,
  headlineAccent,
  image,
  imageAlt,
  paragraphs,
  isReversed,
  id,
}: BioSectionProps) => (
  <section id={id} className="scroll-mt-20">
    <div className="grid lg:grid-cols-2 items-stretch">
      <div
        className={`relative min-h-[380px] lg:min-h-[520px] ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-[#0A1628]/25" />
      </div>

      <div
        className={`bg-white flex items-center ${
          isReversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="px-8 py-14 lg:px-14 lg:py-20 max-w-xl">
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
            <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
              {eyebrow}
            </span>
          </div>
          <h2
            className="text-[#0A1628] font-extrabold leading-tight tracking-tight mb-6"
            style={{ fontSize: 'clamp(1.875rem, 3.5vw, 2.75rem)' }}
          >
            {headline}
            <br />
            <span className="text-[#E86B1C]">{headlineAccent}</span>
          </h2>
          <div className="space-y-4">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-slate-600 text-lg leading-relaxed">
                {p}
              </p>
            ))}
          </div>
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

      <div className="bg-white">

        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="relative min-h-[540px] lg:min-h-[640px] flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="/coach-poster.jpg"
              alt="Divinar Nyangarisa, Kenyan Swahili tutor, translator and transcriber"
              fill
              className="object-cover object-top"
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
                  About
                </span>
              </div>
              <h1
                className="text-white font-extrabold leading-tight tracking-tight mb-6"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
              >
                MEET DIVINAR.
                <br />
                <span className="text-[#E86B1C]">YOUR SWAHILI TUTOR.</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed max-w-xl">
                A TSC-registered Kenyan teacher, translator and transcriber
                with over a decade of experience — and a native Kiswahili
                speaker who teaches the language as she lives it.
              </p>
            </div>
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E86B1C] to-transparent opacity-40"
            aria-hidden="true"
          />
        </section>

        {/* ── CREDENTIAL PILLS ──────────────────────────────────── */}
        <section className="bg-[#F8FAFC] py-14">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {CREDENTIAL_PILLS.map((item) => (
                <div
                  key={item.label}
                  className="bg-white border border-slate-200 rounded-2xl p-6 text-center"
                >
                  <p className="text-[#E86B1C] font-extrabold text-2xl leading-none mb-1">
                    {item.value}
                  </p>
                  <p className="text-slate-500 text-xs">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BIO SECTIONS — alternating image/copy ─────────────── */}
        <div className="divide-y divide-slate-100">
          <BioSection
            id="background"
            eyebrow="Roots & Education"
            headline="GROWN IN KENYA."
            headlineAccent="GROUNDED IN KISWAHILI."
            image="/coach-poster.jpg"
            imageAlt="Divinar Nyangarisa, native Kiswahili speaker from Kenya"
            isReversed={false}
            paragraphs={[
              "Divinar Nyang'arisa grew up in Kenya, where Kiswahili was not a subject to study but a language she lived in — at home, in the community, and eventually in the classroom.",
              'She holds a Bachelor of Education in Arts, majoring in Kiswahili and Geography, and is a registered teacher with Kenya\'s Teachers Service Commission (TSC). She is currently pursuing a Master of Arts in Swahili and Communication.',
            ]}
          />

          <BioSection
            id="philosophy"
            eyebrow="Teaching Philosophy"
            headline="EDUCATION THAT SHAPES"
            headlineAccent="HEARTS, NOT JUST MINDS."
            image="/coach-poster.jpg"
            imageAlt="Divinar Nyangarisa teaching a Swahili lesson with warmth and patience"
            isReversed={true}
            paragraphs={[
              'Divinar believes that good education shapes not only minds but hearts as well — and that learning a new language and its traditions naturally makes students more culturally appreciative.',
              'That belief is woven into every lesson: students do not just memorise vocabulary, they come away understanding the culture behind the words, in ways that carry into their daily and future lives.',
            ]}
          />

          <BioSection
            id="experience"
            eyebrow="Professional Experience"
            headline="OVER A DECADE"
            headlineAccent="IN THE CLASSROOM."
            image="/coach-poster.jpg"
            imageAlt="Divinar Nyangarisa delivering an online lesson using modern teaching tools"
            isReversed={false}
            paragraphs={[
              'With over 10 years of experience in teaching, translation, social media marketing, and administrative support in British international schools, Divinar brings genuine professional depth to every session — not just casual tutoring.',
              'Her teaching makes full use of up-to-date presentation skills and online learning tools, including Zoom, Google Classroom, ClassDojo, and Google Meet — keeping lessons structured, engaging, and easy to follow from anywhere in the world.',
            ]}
          />

          <BioSection
            id="beyond"
            eyebrow="Beyond the Classroom"
            headline="A MOTHER OF FIVE."
            headlineAccent="A VOICE FOR PARENTS."
            image="/coach-poster.jpg"
            imageAlt="Divinar Nyangarisa, mother and advocate for parenting and mental health awareness"
            isReversed={true}
            paragraphs={[
              'Outside of language teaching, Divinar is a mother of five girls — including a set of quadruplets. That experience shapes the patience and warmth she brings to every lesson, especially with younger students.',
              'She also writes and speaks publicly, both online and offline, on matters of parenting and mental health — sharing her own perspective with other parents navigating the same challenges.',
            ]}
          />
        </div>

        {/* ── PASSION STATEMENT ─────────────────────────────────── */}
        <section className="bg-[#0A1628] py-24 lg:py-32">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <div className="inline-flex items-center gap-2 mb-6 justify-center">
              <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
              <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                In Her Own Words
              </span>
            </div>
            <p
              className="text-white font-semibold leading-relaxed"
              style={{ fontSize: 'clamp(1.375rem, 3vw, 2rem)' }}
            >
              &ldquo;As a native Kiswahili speaker, sharing my love for my
              language and culture has become my passion.&rdquo;
            </p>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────────── */}
        <Testimonials />

        {/* ── FINAL CTA ────────────────────────────────────────── */}
        <section className="relative py-28 lg:py-36 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/coach-poster.jpg"
              alt="Divinar Nyangarisa teaching an online Swahili lesson"
              fill
              className="object-cover object-top"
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
                LEARN SWAHILI
                <br />
                <span className="text-[#E86B1C]">FROM SOMEONE WHO LIVES IT.</span>
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-10">
                Message Divinar on WhatsApp to book your first session —
                taught by her, personally, every time.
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
                  href="/reviews"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Read student reviews
                </Link>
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