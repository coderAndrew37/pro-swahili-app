// app/who-we-serve/page.tsx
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
  title: 'Who We Serve | Divinar Nyangarisa — Swahili Lessons for Diplomats, Families & Adults',
  description:
    'Divinar Nyangarisa offers live online Swahili lessons for diplomats posted to Kenya, foreign spouses, diaspora-born children reconnecting with their roots, and adult learners of all levels.',
  keywords: [
    'Swahili lessons for diplomats Kenya',
    'Swahili for foreign spouses Kenya',
    'Swahili for diaspora children',
    'online Swahili for adults',
    'Swahili lessons for children diaspora',
    'native Kenyan Swahili tutor',
  ],
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Swahili Lessons by Divinar Nyangarisa',
  itemListElement: [
    {
      '@type': 'Service',
      position: 1,
      name: 'Swahili Lessons for Diplomats',
      description:
        'Live 1-on-1 Swahili coaching for diplomats and embassy staff posted to Kenya. Practical, professional language for daily life and official engagements.',
      provider: { '@type': 'Person', name: 'Divinar Nyangarisa' },
      offers: { '@type': 'Offer', price: '30', priceCurrency: 'USD' },
    },
    {
      '@type': 'Service',
      position: 2,
      name: 'Swahili for Foreign Spouses',
      description:
        'Conversational Swahili for non-Kenyan spouses navigating daily life, family, and community in Kenya.',
      provider: { '@type': 'Person', name: 'Divinar Nyangarisa' },
      offers: { '@type': 'Offer', price: '30', priceCurrency: 'USD' },
    },
    {
      '@type': 'Service',
      position: 3,
      name: 'Swahili for Diaspora-Born Children',
      description:
        'Child-friendly Swahili lessons for children with African roots growing up abroad, reconnecting with language and cultural heritage.',
      provider: { '@type': 'Person', name: 'Divinar Nyangarisa' },
      offers: { '@type': 'Offer', price: '20', priceCurrency: 'USD' },
    },
    {
      '@type': 'Service',
      position: 4,
      name: 'Swahili Lessons for Adults',
      description:
        'Flexible online Swahili for adult learners — beginner to advanced, practical and conversational focus.',
      provider: { '@type': 'Person', name: 'Divinar Nyangarisa' },
      offers: { '@type': 'Offer', price: '30', priceCurrency: 'USD' },
    },
  ],
};

/* ── Audience data ─────────────────────────────────────────────── */
const AUDIENCES = [
  {
    id: 'diplomats',
    eyebrow: 'Diplomats & Embassy Staff',
    headline: 'POSTED TO KENYA.',
    headlineAccent: 'SPEAK THE LANGUAGE.',
    image: '/coach-poster.jpg',
    imageAlt: 'Diplomat studying Swahili for a posting in Nairobi, Kenya',
    rate: '$30 / session',
    intro:
      'A diplomatic posting to Kenya is not just a professional assignment — it is daily life in a country where Swahili is spoken in every street, market, and meeting room that matters. Walking in with functional Swahili signals respect and builds trust in ways that English alone cannot.',
    points: [
      {
        title: 'Practical from session one',
        body: 'Lessons focus on the Swahili you actually need — greetings, markets, transport, formal introductions, and the phrases that make everyday life in Nairobi easier immediately.',
      },
      {
        title: 'Professional register covered',
        body: 'For official engagements, meetings, and diplomatic functions, Divinar covers the formal vocabulary and cultural context that a posting at that level requires.',
      },
      {
        title: 'Flexible scheduling across postings',
        body: 'Sessions are arranged around your schedule and timezone — evenings, weekends, and short-notice slots when your calendar allows.',
      },
      {
        title: 'Also for embassy household staff context',
        body: 'Understanding the language your staff and local community use daily is itself a form of diplomacy. Many of Divinar\'s diplomatic clients work on this in parallel with official vocabulary.',
      },
    ],
    faq: [
      {
        id: 'dip-1',
        question: 'How quickly can I pick up functional Swahili?',
        answer:
          'Most adult learners with regular sessions reach functional daily Swahili — greetings, directions, markets, basic conversation — within a few weeks of consistent practice. Formal and professional register takes longer and is built progressively on that foundation.',
      },
      {
        id: 'dip-2',
        question: 'Can sessions be arranged around my embassy schedule?',
        answer:
          'Yes. Divinar teaches clients across different timezones and professions and is experienced in working around demanding or irregular schedules. Message her on WhatsApp to discuss timing.',
      },
      {
        id: 'dip-3',
        question: 'Is this suitable for the whole diplomatic household?',
        answer:
          'Lessons are one-on-one per client. If multiple household members want lessons, each would have their own scheduled sessions. Message Divinar to discuss options.',
      },
    ],
  },
  {
    id: 'spouses',
    eyebrow: 'Foreign Spouses',
    headline: 'KENYA IS HOME NOW.',
    headlineAccent: 'SWAHILI MAKES IT REAL.',
    image: '/coach-poster.jpg',
    imageAlt: 'Foreign spouse navigating daily life in Kenya with growing Swahili confidence',
    rate: '$30 / session',
    intro:
      'Moving to Kenya as a foreign spouse means navigating a new country, a new community, and often a new family — without the language that ties it all together. Swahili is not just useful here; it is the difference between feeling like a guest and feeling like you belong.',
    points: [
      {
        title: 'Real conversational Swahili, not textbook phrases',
        body: 'The Swahili spoken in Nairobi\'s neighbourhoods, markets, and family gatherings is different from what most courses teach. Divinar teaches the language as it is actually spoken.',
      },
      {
        title: 'Cultural context alongside the language',
        body: 'Language and culture are inseparable. Divinar\'s lessons naturally include the social context — how to address elders, what phrases carry weight in family settings, and what is expected in different situations.',
      },
      {
        title: 'Build confidence at your own pace',
        body: 'There is no fixed syllabus to rush through. Lessons move at the pace that feels right for you — faster in areas you use every day, slower where you want to be more precise.',
      },
      {
        title: 'Support between sessions',
        body: 'Questions that come up in daily life — a word you heard at the market, a phrase a family member used — can be sent to Divinar on WhatsApp between lessons.',
      },
    ],
    faq: [
      {
        id: 'sp-1',
        question: 'I have no Swahili at all. Is that fine?',
        answer:
          'Completely fine. Divinar teaches from absolute beginner level. Your first sessions will focus on the most immediately useful greetings and phrases for daily life.',
      },
      {
        id: 'sp-2',
        question: 'Can lessons focus on what I actually need day to day?',
        answer:
          'Yes — that is the point of one-on-one lessons. The curriculum is built around your life, not a fixed textbook sequence.',
      },
      {
        id: 'sp-3',
        question: 'What if I want to learn alongside my children?',
        answer:
          'Children and adults have separate sessions since the pace and approach differ significantly. Message Divinar to discuss scheduling both.',
      },
    ],
  },
  {
    id: 'children',
    eyebrow: 'Diaspora-Born Children',
    headline: 'ROOTS KEPT ALIVE',
    headlineAccent: 'THROUGH LANGUAGE.',
    image: '/coach-poster.jpg',
    imageAlt: 'Diaspora-born child learning Swahili online, reconnecting with African heritage',
    rate: '$20 / session',
    intro:
      'Children born outside Kenya to African parents grow up between two worlds. Swahili is often the language of grandparents, extended family, and the "home" country they visit — and losing it means losing direct access to that part of themselves. Divinar\'s lessons give that connection back.',
    points: [
      {
        title: 'Child-friendly pace and approach',
        body: 'Lessons for children are structured around how children learn — short focused activities, games, songs, and plenty of encouragement. The approach adapts to the child\'s age and attention span.',
      },
      {
        title: 'Cultural grounding alongside vocabulary',
        body: 'Language is woven into stories, traditions, and the everyday. Divinar naturally brings in Kenyan cultural context so children understand not just words but what those words mean to their family.',
      },
      {
        title: 'Bridges the gap with grandparents and family',
        body: 'Many parents sign up specifically so their children can speak directly with grandparents or cousins in Kenya. Divinar has taught many children with exactly this goal.',
      },
      {
        title: 'Supports children at all levels',
        body: 'Some children arrive with partial Swahili from home — some with none at all. Lessons start wherever the child currently is, with no pressure to have any prior knowledge.',
      },
    ],
    faq: [
      {
        id: 'ch-1',
        question: 'What is the youngest age you teach?',
        answer:
          'Children from age 6. Below that age, one-on-one online lessons are generally not effective — message Divinar on WhatsApp if you have a younger child to discuss options.',
      },
      {
        id: 'ch-2',
        question: 'My child was born here and speaks no Swahili at all. Is that a problem?',
        answer:
          'Not at all. Many of Divinar\'s diaspora students start from zero. Lessons begin with the most immediate and culturally meaningful vocabulary and build from there.',
      },
      {
        id: 'ch-3',
        question: 'Does the parent need to be present during sessions?',
        answer:
          'Message Divinar to discuss what works best for your child\'s age and situation. For younger children especially, having a parent nearby is usually helpful.',
      },
      {
        id: 'ch-4',
        question: 'How do I know if my child is making progress?',
        answer:
          'Divinar is reachable between sessions on WhatsApp and can give you a direct account of how your child is doing and what to practise between lessons.',
      },
    ],
  },
  {
    id: 'adults',
    eyebrow: 'General Adult Learners',
    headline: 'ANY REASON.',
    headlineAccent: 'ANY LEVEL.',
    image: '/coach-poster.jpg',
    imageAlt: 'Adult learner studying Swahili online independently',
    rate: '$30 / session',
    intro:
      'Not everyone learning Swahili is a diplomat or moving to Kenya. Some people learn because they travel East Africa frequently. Some because a partner or friend speaks it. Some simply because they want to — and that is a perfectly good reason. Divinar teaches adults at every level and for every purpose.',
    points: [
      {
        title: 'Beginner to advanced — all welcome',
        body: 'Whether you are starting from zero or looking to sharpen fluency and accent after years of speaking, lessons are built around where you are now.',
      },
      {
        title: 'Travel, work, or personal — the curriculum follows you',
        body: 'If you need Swahili for travel across Kenya and Tanzania, for work with East African partners, or just for conversation — the lesson focus is shaped around your actual use case.',
      },
      {
        title: 'Pronunciation and authenticity',
        body: 'Learning from a native Kenyan speaker means you learn pronunciation, rhythm, and idiom as it actually sounds — not a sanitised classroom version of the language.',
      },
      {
        title: 'No fixed commitment',
        body: 'Sessions are pay-per-lesson. No monthly subscriptions, no long-term contracts. Book as frequently as suits your schedule and budget.',
      },
    ],
    faq: [
      {
        id: 'ad-1',
        question: 'I already speak some Swahili. Can you work with that?',
        answer:
          'Yes. Divinar assesses your current level through conversation at the start and builds from there. Intermediate and advanced learners focus on fluency, idiom, pronunciation accuracy, and natural pacing.',
      },
      {
        id: 'ad-2',
        question: 'I only want to learn basic phrases for a holiday in Kenya. Is that worth doing?',
        answer:
          'Absolutely — even a few sessions focused on the most useful travel phrases and cultural etiquette can significantly change how you experience a trip. Message Divinar to discuss what a focused short-term plan would look like.',
      },
      {
        id: 'ad-3',
        question: 'How often should I have lessons to make real progress?',
        answer:
          'That depends on your goals and schedule. Message Divinar on WhatsApp — she will give you an honest recommendation based on what you are trying to achieve.',
      },
    ],
  },
] as const;

/* ── Shared components ─────────────────────────────────────────── */
interface AudienceSectionProps {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  image: string;
  imageAlt: string;
  rate: string;
  intro: string;
  points: ReadonlyArray<{ title: string; body: string }>;
  faq: ReadonlyArray<{ id: string; question: string; answer: string }>;
  id: string;
  isReversed: boolean;
}

const AudienceSection = ({
  eyebrow,
  headline,
  headlineAccent,
  image,
  imageAlt,
  rate,
  intro,
  points,
  faq,
  id,
  isReversed,
}: AudienceSectionProps) => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section id={id} className="scroll-mt-20">
      {/* Image + intro split */}
      <div className={`grid lg:grid-cols-2 items-stretch`}>
        {/* Image */}
        <div
          className={`relative min-h-[420px] lg:min-h-[640px] ${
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

          {/* Rate badge */}
          <div className="absolute top-8 left-8">
            <span className="inline-block bg-[#E86B1C] text-white font-extrabold text-sm px-4 py-2 rounded-full shadow-lg">
              {rate}
            </span>
          </div>

          {/* Eyebrow on image bottom */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0A1628] to-transparent px-8 pt-16 pb-8">
            <p className="text-white font-extrabold text-2xl">{eyebrow}</p>
          </div>
        </div>

        {/* Copy */}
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

            <p className="text-slate-600 text-lg leading-relaxed mb-8">{intro}</p>

            <ul className="flex flex-col gap-5">
              {points.map((point) => (
                <li key={point.title} className="flex items-start gap-4">
                  <span
                    className="w-6 h-6 rounded-full bg-[#E86B1C] flex items-center justify-center flex-shrink-0 mt-0.5"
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
                  <div>
                    <p className="text-[#0A1628] font-extrabold text-base mb-1">
                      {point.title}
                    </p>
                    <p className="text-slate-500 text-sm leading-relaxed">{point.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-sm px-6 py-3 rounded-xl transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Enquire for {eyebrow}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ for this audience */}
      <div className={`py-16 lg:py-20 ${isReversed ? 'bg-white' : 'bg-[#F8FAFC]'}`}>
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <p className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase mb-6">
            Questions about {eyebrow} lessons
          </p>
          <Accordion items={faq} />
        </div>
      </div>
    </section>
  );
};

/* ── Page ──────────────────────────────────────────────────────── */
export default function WhoWeServePage() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <div className="bg-white">

        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="relative min-h-[560px] lg:min-h-[680px] flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="/coach-poster.jpg"
              alt="Diverse students learning Swahili online with Divinar Nyangarisa"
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
                  Who We Serve
                </span>
              </div>
              <h1
                className="text-white font-extrabold leading-tight tracking-tight mb-6"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
              >
                SWAHILI FOR EVERYONE
                <br />
                <span className="text-[#E86B1C]">WHO NEEDS IT TO MATTER.</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl">
                Divinar teaches diplomats posted to Kenya, foreign spouses
                navigating a new home, diaspora-born children reconnecting
                with their roots, and adults learning for any reason — all at
                the level they are at, at a pace that works for them.
              </p>

              {/* Audience quick-nav */}
              <div className="flex flex-wrap gap-3">
                {AUDIENCES.map((audience) => (
                  <a
                    key={audience.id}
                    href={`#${audience.id}`}
                    className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
                  >
                    {audience.eyebrow}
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

        {/* ── INTRO STRIP ──────────────────────────────────────── */}
        <section className="bg-[#0A1628] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {AUDIENCES.map((audience) => (
                <a
                  key={audience.id}
                  href={`#${audience.id}`}
                  className="group flex flex-col gap-3 p-6 rounded-2xl border border-white/10 hover:border-[#E86B1C]/40 hover:bg-white/5 transition-all"
                >
                  <p className="text-[#E86B1C] font-extrabold text-2xl">{audience.rate}</p>
                  <p className="text-white font-semibold text-base leading-snug">
                    {audience.eyebrow}
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                    {audience.intro.slice(0, 90)}…
                  </p>
                  <span className="inline-flex items-center gap-1 text-[#E86B1C] text-xs font-semibold mt-auto group-hover:gap-2 transition-all">
                    Read more
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── AUDIENCE SECTIONS ─────────────────────────────────── */}
        <div className="divide-y divide-slate-100">
          {AUDIENCES.map((audience, index) => (
            <AudienceSection
              key={audience.id}
              {...audience}
              isReversed={index % 2 !== 0}
            />
          ))}
        </div>

        {/* ── COMPARISON TABLE ─────────────────────────────────── */}
        <section className="bg-[#F8FAFC] py-24 lg:py-32">
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 mb-5">
                <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
                <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                  At a Glance
                </span>
              </div>
              <h2
                className="text-[#0A1628] font-extrabold leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.875rem, 4vw, 2.75rem)' }}
              >
                WHICH SESSION IS RIGHT FOR YOU?
              </h2>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-sm">
              <table className="w-full min-w-[600px] text-sm">
                <thead>
                  <tr className="bg-[#0A1628]">
                    <th className="text-left text-white font-bold px-6 py-4 w-1/4">Audience</th>
                    <th className="text-left text-white font-bold px-6 py-4">Rate</th>
                    <th className="text-left text-white font-bold px-6 py-4">Age</th>
                    <th className="text-left text-white font-bold px-6 py-4">Level</th>
                    <th className="text-left text-white font-bold px-6 py-4">Focus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    {
                      audience: 'Diplomats',
                      rate: '$30 / session',
                      age: 'Adult',
                      level: 'All levels',
                      focus: 'Professional & daily Swahili',
                      highlight: false,
                    },
                    {
                      audience: 'Foreign Spouses',
                      rate: '$30 / session',
                      age: 'Adult',
                      level: 'All levels',
                      focus: 'Conversational & community',
                      highlight: true,
                    },
                    {
                      audience: 'Diaspora Children',
                      rate: '$20 / session',
                      age: '6 – 18 yrs',
                      level: 'All levels',
                      focus: 'Cultural connection & fluency',
                      highlight: false,
                    },
                    {
                      audience: 'Adult Learners',
                      rate: '$30 / session',
                      age: '18+',
                      level: 'All levels',
                      focus: 'Travel, work, or personal',
                      highlight: false,
                    },
                  ].map((row) => (
                    <tr
                      key={row.audience}
                      className={row.highlight ? 'bg-orange-50' : 'bg-white'}
                    >
                      <td className="px-6 py-4 font-semibold text-[#0A1628]">{row.audience}</td>
                      <td className="px-6 py-4 font-extrabold text-[#E86B1C]">{row.rate}</td>
                      <td className="px-6 py-4 text-slate-600">{row.age}</td>
                      <td className="px-6 py-4 text-slate-600">{row.level}</td>
                      <td className="px-6 py-4 text-slate-600">{row.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-center text-slate-400 text-sm mt-6">
              All sessions are live, one-on-one, on Google Meet. No subscriptions or contracts.
            </p>
          </div>
        </section>

        {/* ── DIVINAR SECTION ──────────────────────────────────── */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                <Image
                  src="/coach-poster.jpg"
                  alt="Divinar Nyangarisa, native Kenyan Swahili tutor, translator and transcriber"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white rounded-2xl px-6 py-5 shadow-xl">
                    <p className="text-[#0A1628] font-extrabold text-base mb-0.5">
                      Divinar Nyangarisa
                    </p>
                    <p className="text-[#E86B1C] text-sm font-semibold">
                      Swahili Tutor · Translator · Transcriber
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-slate-100">
                      {['Native Kenyan', 'All Levels', 'Kids & Adults', 'Online'].map((tag) => (
                        <span
                          key={tag}
                          className="bg-[#F8FAFC] border border-slate-200 text-[#0A1628] text-xs font-semibold px-2.5 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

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
                  ONE TUTOR.
                  <br />
                  <span className="text-[#E86B1C]">EVERY STUDENT&apos;S FULL ATTENTION.</span>
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed mb-6">
                  Divinar is not a platform with a roster of coaches. She is
                  one person who teaches every student herself — which means
                  every lesson benefits from the same experienced, native
                  Kenyan perspective.
                </p>
                <p className="text-slate-500 text-lg leading-relaxed mb-8">
                  Alongside teaching, Divinar works as a professional Swahili
                  translator and transcriber — so students who also need
                  documents, audio, or video translated or transcribed between
                  Swahili and English can work with her directly on those
                  projects too.
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-base px-6 py-3.5 rounded-xl transition-colors self-start"
                  >
                    Message Divinar on WhatsApp
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-slate-500 hover:text-[#0A1628] text-sm transition-colors"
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
              alt="Students of all backgrounds learning Swahili"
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
                NOT SURE IF THIS IS
                <br />
                <span className="text-[#E86B1C]">RIGHT FOR YOU?</span>
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-10">
                Message Divinar on WhatsApp — describe your situation and she
                will tell you honestly whether her lessons are the right fit,
                and what a first session would look like for you.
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

              <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap gap-6">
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
                  href="/#pricing"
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