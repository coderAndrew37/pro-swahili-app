'use client';

import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper';
import 'swiper/css';
import { TESTIMONIALS } from '@/constants/gameData';
import type { Testimonial } from '@/types/game';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-1" aria-label={`Rated ${rating} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill={i < rating ? '#E86B1C' : '#E2E8F0'}
        aria-hidden="true"
      >
        <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.2l-3.7 2.1.7-4.1-3-2.9 4.2-.7L8 1z" />
      </svg>
    ))}
  </div>
);

const VideoTestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden h-full flex flex-col">
      <div className="relative aspect-video bg-[#0A1628] flex items-center justify-center flex-shrink-0">
        {isPlaying && testimonial.videoUrl ? (
          <iframe
            src={`${testimonial.videoUrl}?autoplay=1&rel=0`}
            title={`${testimonial.name} video testimonial`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <>
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play ${testimonial.name}'s video testimonial`}
              className="absolute inset-0 flex items-center justify-center group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
            >
              <div className="w-14 h-14 rounded-full bg-white/15 border-2 border-white/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/25 transition-all duration-300">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="white" aria-hidden="true">
                  <path d="M5 3l11 6-11 6V3z" />
                </svg>
              </div>
            </button>
            <span className="absolute bottom-3 left-4 text-white/70 text-xs font-medium bg-black/30 px-2 py-1 rounded-full">
              Video review
            </span>
          </>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <StarRating rating={testimonial.rating} />
        <blockquote className="mt-3 flex-1">
          <p className="text-[#0A1628] leading-relaxed text-base">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
        </blockquote>
        <div className="mt-5 flex items-center gap-3 pt-4 border-t border-slate-100">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
            style={{ backgroundColor: testimonial.avatarColor }}
            aria-hidden="true"
          >
            {testimonial.avatarInitials}
          </div>
          <div>
            <p className="text-[#0A1628] font-semibold text-sm leading-tight">
              {testimonial.name}
            </p>
            <p className="text-slate-500 text-xs mt-0.5">{testimonial.location}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const TextTestimonialCard = ({ testimonial }: TestimonialCardProps) => (
  <div className="bg-white rounded-3xl border border-slate-200 p-7 h-full flex flex-col">
    <StarRating rating={testimonial.rating} />
    <blockquote className="mt-4 flex-1">
      <p className="text-[#0A1628] leading-relaxed text-base">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
    </blockquote>
    <div className="mt-6 flex items-center gap-3 pt-5 border-t border-slate-100">
      <div
        className="w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
        style={{ backgroundColor: testimonial.avatarColor }}
        aria-hidden="true"
      >
        {testimonial.avatarInitials}
      </div>
      <div>
        <p className="text-[#0A1628] font-semibold leading-tight">{testimonial.name}</p>
        <p className="text-slate-500 text-sm mt-0.5">{testimonial.location}</p>
      </div>
    </div>
  </div>
);

/* Real, sourced credentials — no invented numbers */
const CREDENTIALS = [
  { value: 'TSC', label: 'Registered Teacher (Kenya)' },
  { value: '10+ yrs', label: 'Teaching & translation experience' },
  { value: 'Native', label: 'Kiswahili speaker' },
  { value: 'MA', label: 'Swahili & Communication (in progress)' },
] as const;

export const Testimonials = () => {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handlePrev = useCallback(() => swiperRef.current?.slidePrev(), []);
  const handleNext = useCallback(() => swiperRef.current?.slideNext(), []);

  return (
    <section className="bg-[#F8FAFC] py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase mb-4"
            >
              Student stories
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-[#0A1628] font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
            >
              REAL PEOPLE.
              <br />
              <span className="text-[#E86B1C]">REAL PROGRESS.</span>
            </motion.h2>
          </div>

          {/* Navigation — wired to the actual slider */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={isBeginning}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:border-[#E86B1C] hover:text-[#E86B1C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-200 disabled:hover:text-slate-500"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="text-[#0A1628] font-bold tabular-nums text-sm">
              {activeIndex + 1} / {TESTIMONIALS.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              disabled={isEnd}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:border-[#E86B1C] hover:text-[#E86B1C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-200 disabled:hover:text-slate-500"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* One real slider — 3-up desktop, manual control, no autoplay */}
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.activeIndex);
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          grabCursor
          spaceBetween={16}
          slidesPerView={1.08}
          breakpoints={{
            640: { slidesPerView: 1.6, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
        >
          {TESTIMONIALS.map((t) => (
            <SwiperSlide key={t.id} className="!h-auto pb-1">
              {t.type === 'video' ? (
                <VideoTestimonialCard testimonial={t} />
              ) : (
                <TextTestimonialCard testimonial={t} />
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Credentials strip — real, sourced facts, not invented stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {CREDENTIALS.map((item) => (
            <div
              key={item.label}
              className="text-center py-6 px-4 bg-white rounded-2xl border border-slate-200"
            >
              <p className="text-[#E86B1C] font-extrabold text-2xl lg:text-3xl leading-none">
                {item.value}
              </p>
              <p className="text-slate-500 text-sm mt-2">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};