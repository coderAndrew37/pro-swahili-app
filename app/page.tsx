import { BlogSection } from '@/components/Homepage/BlogSection';
import { Classroom } from '@/components/Homepage/Classroom';
import { CTASection } from '@/components/Homepage/CTA';
import { FAQ } from '@/components/Homepage/FAQ';
import { GameTeaser } from '@/components/Homepage/GameTeaser';
import { Hero } from '@/components/Homepage/Hero';
import { Pricing } from '@/components/Homepage/Pricing';
import { Roadmap } from '@/components/Homepage/Roadmap';
import { Testimonials } from '@/components/Homepage/Testimonials';
import { WhoWeServe } from '@/components/Homepage/WhoWeService';
import { WhyUs } from '@/components/Homepage/WhyUs';
import { StickyCTA } from '@/components/Shared/StickyCTA';
import { CONTACT_EMAIL, WHATSAPP_PHONE } from '@/constants/gameData';
import type { Metadata } from 'next';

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
<WhyUs />
<Roadmap />
<GameTeaser />
<Classroom />
<WhoWeServe />
<Pricing />
<Testimonials />
<BlogSection />
<FAQ />
<CTASection />
      </main>
      <StickyCTA />
    </>
  );
}
