'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Button } from '@/components/ui/Button';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';

interface AudienceImage {
  src: string;
  alt: string;
  label: string;
  description?: string;
  rate?: string;
}

const AUDIENCES: AudienceImage[] = [
  {
    src: '/coach-poster.jpg',
    alt: 'Child taking a live Swahili lesson online',
    label: 'Children, Ages 6–18',
    description: 'Fun, interactive lessons designed for young learners. Games, songs, and cultural activities.',
    rate: '$20 / session',
  },
  {
    src: '/coach-poster.jpg',
    alt: 'Adult learner practising Swahili online',
    label: 'Adult Learners',
    description: 'Flexible scheduling for busy professionals. Real conversations from day one.',
    rate: '$30 / session',
  },
  {
    src: '/coach-poster.jpg',
    alt: 'Diaspora family reconnecting with Swahili',
    label: 'Diaspora Families',
    description: 'Reconnect with your roots. Custom family packages for 2+ learners.',
    rate: 'Custom pricing',
  },
];

interface AudienceCardProps {
  src: string;
  alt: string;
  label: string;
  description?: string;
  rate?: string;
}

const AudienceCard = ({ src, alt, label, description, rate }: AudienceCardProps) => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <div className="relative rounded-3xl overflow-hidden border border-slate-200 group bg-[#0A1628]">
      {/* Image */}
      <div className="relative aspect-[4/5] transition-transform duration-700 group-hover:scale-105">
        <Image src={src} alt={alt} fill className="object-cover" />
        {/* Dark overlay - subtle always, stronger on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
      </div>

      {/* Bottom label - always visible */}
      <div className="absolute bottom-0 left-0 right-0 px-5 py-4 bg-gradient-to-t from-[#0A1628] to-transparent">
        <p className="text-white font-semibold text-sm">{label}</p>
      </div>

      {/* Slide-up overlay - comes from bottom to 50% height on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-[50%] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-gradient-to-t from-[#0A1628] via-[#0A1628]/95 to-transparent flex flex-col justify-center items-center p-6">
        <div className="text-center">
          {/* Rate badge */}
          {rate && (
            <div className="inline-block bg-[#E86B1C] text-white font-bold text-xs px-3 py-1 rounded-full mb-2">
              {rate}
            </div>
          )}

          {/* Description */}
          <p className="text-white/90 text-sm leading-relaxed mb-4 line-clamp-3">
            {description || 'Personalized Swahili lessons with a native Kenyan tutor.'}
          </p>

          {/* WhatsApp booking button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-green-500 text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 hover:scale-105"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Book Now
          </a>
        </div>
      </div>
    </div>
  );
};

export const WhoWeServe = () => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
              <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
                Who We Serve
              </span>
            </div>
            <h2
              className="text-[#0A1628] font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
            >
              FOR EVERY AGE,
              <br />
              <span className="text-[#E86B1C]">EVERY LEVEL.</span>
            </h2>
          </div>

          <Button 
            as="a" 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            variant="secondary" 
            size="lg"
          >
            Talk To Divinar
          </Button>
        </div>

        {/* Mobile — swiper */}
        <div className="sm:hidden">
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={16}
            slidesPerView={1.1}
            style={{ '--swiper-pagination-color': '#E86B1C' } as React.CSSProperties}
            className="!pb-10"
          >
            {AUDIENCES.map((item) => (
              <SwiperSlide key={item.label}>
                <AudienceCard {...item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop — grid */}
        <div className="hidden sm:grid sm:grid-cols-3 gap-6">
          {AUDIENCES.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <AudienceCard {...item} />
            </motion.div>
          ))}
        </div>

        {/* Bottom info - matching the flyer */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 bg-[#F8FAFC] rounded-3xl border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#E86B1C]/10 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E86B1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <div>
              <p className="text-[#0A1628] text-xs font-semibold">Flexible Scheduling</p>
              <p className="text-slate-500 text-xs">Book sessions that fit your life</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#E86B1C]/10 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E86B1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <p className="text-[#0A1628] text-xs font-semibold">All Levels Welcome</p>
              <p className="text-slate-500 text-xs">Beginners, intermediate & advanced</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#E86B1C]/10 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E86B1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <p className="text-[#0A1628] text-xs font-semibold">Native Kenyan Tutors</p>
              <p className="text-slate-500 text-xs">Learn from authentic voices</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};