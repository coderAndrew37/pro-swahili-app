'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Button } from '@/components/ui/Button';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES, PHONE_KE, CONTACT_EMAIL } from '@/constants/gameData';

// Simple variants - NO transition inside
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const CHECKLIST = [
  'No subscriptions or contracts',
  'Pay per session, only when you book',
  'Flexible scheduling across timezones',
  'Beginner to Advanced — all ages',
];

interface RatePlan {
  name: string;
  ageRange: string;
  price: string;
  unit: string;
  features: string[];
  isFeatured: boolean;
}

// NOTE: amounts match the flyer exactly ($20 / $30). Confirm whether this is
// per-session or per-hour before launch — "unit" below assumes per-session.
const PLANS: RatePlan[] = [
  {
    name: 'Children',
    ageRange: '6 – 18 years',
    price: '$20',
    unit: 'per session',
    features: [
      'Live 1-on-1 video lesson',
      'Beginner, Intermediate, or Advanced',
      'Patient, child-friendly pace',
      'WhatsApp support between lessons',
    ],
    isFeatured: false,
  },
  {
    name: 'Adults',
    ageRange: '18+ years',
    price: '$30',
    unit: 'per session',
    features: [
      'Live 1-on-1 video lesson',
      'Beginner, Intermediate, or Advanced',
      'Practical, conversational focus',
      'WhatsApp support between lessons',
    ],
    isFeatured: true,
  },
];

const RateCard = ({ plan }: { plan: RatePlan }) => (
  <div
    className={`h-full rounded-3xl p-8 ${
      plan.isFeatured ? 'bg-[#0A1628] text-white shadow-xl' : 'bg-white border border-slate-200 text-[#0A1628]'
    }`}
  >
    <h3 className={`font-extrabold text-xl mb-1 ${plan.isFeatured ? 'text-white' : 'text-[#0A1628]'}`}>{plan.name}</h3>
    <p className={`text-sm mb-6 ${plan.isFeatured ? 'text-slate-400' : 'text-slate-500'}`}>{plan.ageRange}</p>

    <div className="mb-6">
      <span className="font-extrabold text-4xl">{plan.price}</span>
      <span className={`ml-2 text-sm ${plan.isFeatured ? 'text-slate-400' : 'text-slate-500'}`}>USD {plan.unit}</span>
    </div>

    <ul className="flex flex-col gap-3 mb-8">
      {plan.features.map((feature) => (
        <li key={feature} className="flex items-start gap-3 text-sm">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-0.5" aria-hidden="true">
            <circle cx="8" cy="8" r="8" fill={plan.isFeatured ? '#E86B1C' : '#0A1628'} />
            <path d="M4.5 8l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className={plan.isFeatured ? 'text-slate-200' : 'text-slate-600'}>{feature}</span>
        </li>
      ))}
    </ul>

    <Button
      as="a"
      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      variant={plan.isFeatured ? 'primary' : 'secondary'}
      size="lg"
      fullWidth
    >
      Enrol Now
    </Button>
  </div>
);

export const Pricing = () => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section id="pricing" className="bg-[#F8FAFC] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Image + content split — mirrors Digitali's "Digital Services Under One Roof" pattern */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center mb-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <Image
                src="/coach-poster.jpg"
                alt="Divinar Nyangarisa, native Kenyan Swahili tutor"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-6 left-6 bg-[#0A1628] text-white rounded-2xl px-6 py-4 shadow-lg">
              <p className="font-extrabold text-2xl">From $20</p>
              <p className="text-slate-300 text-xs">per session</p>
            </div>
          </motion.div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
              <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">Pricing</span>
            </div>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-[#0A1628] font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
            >
              CLEAR, HONEST
              <br />
              <span className="text-[#E86B1C]">PRICING.</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 text-slate-500 text-lg leading-relaxed"
            >
              One rate per session. No subscriptions, no hidden fees — pay
              only for the lessons you book.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6"
            >
              {CHECKLIST.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                      <path d="M2 6.5l3 3 6-6" stroke="#E86B1C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-[#0A1628] font-medium text-sm">{item}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-9 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
            >
              <Button as="a" href={whatsappUrl} target="_blank" rel="noopener noreferrer" variant="primary" size="lg">
                Enrol Now
              </Button>
              <a href={`tel:${PHONE_KE}`} className="flex items-center gap-3 text-[#0A1628] font-semibold text-base hover:text-[#E86B1C] transition-colors">
                <span className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E86B1C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </span>
                <span>
                  Call Now
                  <span className="block text-slate-500 font-normal text-xs">{PHONE_KE}</span>
                </span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Rate cards — swiper on mobile, grid on desktop */}
        <div className="sm:hidden">
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={16}
            slidesPerView={1.05}
            style={{ '--swiper-pagination-color': '#E86B1C' } as React.CSSProperties}
            className="!pb-10"
          >
            {PLANS.map((plan) => (
              <SwiperSlide key={plan.name}>
                <RateCard plan={plan} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden sm:grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {PLANS.map((plan) => (
            <RateCard key={plan.name} plan={plan} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-12 text-slate-500 text-sm">
          <a href={`tel:${PHONE_KE}`} className="hover:text-[#E86B1C] transition-colors font-medium">{PHONE_KE}</a>
          <a href="tel:+12054177673" className="hover:text-[#E86B1C] transition-colors font-medium">+1 (205) 417-7673</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#E86B1C] transition-colors font-medium">{CONTACT_EMAIL}</a>
        </div>
      </div>
    </section>
  );
};