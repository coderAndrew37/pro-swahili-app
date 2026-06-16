import type { Metadata } from 'next';
import { Hero } from '@/components/Homepage/Hero';
import { Roadmap } from '@/components/Homepage/Roadmap';
import { GameTeaser } from '@/components/Homepage/GameTeaser';
import { Classroom } from '@/components/Homepage/Classroom';
import { Testimonials } from '@/components/Homepage/Testimonials';
import { FAQ } from '@/components/Homepage/FAQ';
import { StickyCTA } from '@/components/Shared/StickyCTA';
import { WHATSAPP_PHONE, CONTACT_EMAIL, buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';

export const metadata: Metadata = {
  title: 'Swahili Platform — Learn Swahili with Native Kenyan Coaches',
  description:
    'Speak Swahili like a local. Live 1-on-1 sessions with native Nairobi coaches, interactive vocabulary games, and a personalised curriculum — from beginner to conversational in months.',
  keywords: [
    'learn Swahili',
    'Swahili lessons online',
    'native Swahili coach',
    'Swahili for beginners',
    'Kenya language lessons',
    'online Swahili tutoring',
  ],
  openGraph: {
    title: 'Swahili Platform — Learn Swahili with Native Kenyan Coaches',
    description:
      'Live coaching from Nairobi. Interactive games. Real conversations from lesson one.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swahili Platform — Native-led Swahili Coaching',
    description:
      'From zero to conversational Swahili with live native coaches and interactive games.',
  },
};

const courseJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Conversational Swahili — Live Native Coaching',
  description:
    'A progressive live coaching programme taught by native Kenyan instructors. Covers vocabulary, grammar, pronunciation, and cultural context through personalised 1-on-1 sessions on Google Meet.',
  provider: {
    '@type': 'Organization',
    name: 'Swahili Platform',
    sameAs: `https://wa.me/${WHATSAPP_PHONE}`,
  },
  educationalLevel: 'Beginner to Intermediate',
  teaches: [
    'Swahili vocabulary',
    'Swahili pronunciation',
    'Swahili grammar',
    'East African cultural context',
    'Conversational fluency',
  ],
  inLanguage: 'sw',
  availableLanguage: {
    '@type': 'Language',
    name: 'Swahili',
    alternateName: 'Kiswahili',
  },
  courseMode: ['online', 'synchronous'],
  hasCourseInstance: [
    {
      '@type': 'CourseInstance',
      courseMode: 'online',
      instructor: {
        '@type': 'Person',
        name: 'Native Kenyan Coach',
        jobTitle: 'Swahili Language Instructor',
        knowsAbout: 'Swahili language and East African culture',
      },
      courseSchedule: {
        '@type': 'Schedule',
        repeatFrequency: 'P1W',
        repeatCount: 12,
      },
    },
  ],
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Free 30-minute trial session',
    availability: 'https://schema.org/InStock',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: CONTACT_EMAIL,
    availableLanguage: ['English', 'Swahili'],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      <main>
        <Hero />
        <Roadmap />
        <GameTeaser />
        <Classroom />
        <Testimonials />
        <FAQ />

        {/* Final CTA strip */}
        <section className="bg-[#0F172A] py-24 lg:py-32">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <p className="text-amber-400 font-semibold text-sm tracking-widest uppercase mb-5">
              Your first session is free
            </p>
            <h2
              className="text-white font-extrabold leading-tight tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
            >
              READY TO SPEAK
              <br />
              <span className="text-[#FF9F00]">SWAHILI?</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Join 480+ students who chose a native coach over an app. Your
              first 30-minute session is completely free — no credit card, no
              commitment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#FF9F00] hover:bg-amber-500 text-[#0F172A] font-extrabold text-lg px-10 py-5 rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 shadow-lg shadow-amber-900/30"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Book Free Session on WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Free Trial Session Request`}
                className="text-slate-400 hover:text-white font-semibold text-base transition-colors underline underline-offset-4 focus-visible:outline-none"
              >
                Or email us instead
              </a>
            </div>
          </div>
        </section>
      </main>

      <StickyCTA />
    </>
  );
}
