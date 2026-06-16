'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
        fill={i < rating ? '#FF9F00' : '#E2E8F0'}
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
      <div className="relative aspect-video bg-[#004AAD] flex items-center justify-center flex-shrink-0">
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
            <div className="text-6xl select-none">🎬</div>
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
          <p className="text-[#0F172A] leading-relaxed text-base">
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
            <p className="text-[#0F172A] font-semibold text-sm leading-tight">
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
      <p className="text-[#0F172A] leading-relaxed text-base">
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
        <p className="text-[#0F172A] font-semibold leading-tight">{testimonial.name}</p>
        <p className="text-slate-500 text-sm mt-0.5">{testimonial.location}</p>
      </div>
    </div>
  </div>
);

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
};

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const paginate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setCurrentIndex(
        (prev) => (prev + newDirection + TESTIMONIALS.length) % TESTIMONIALS.length
      );
    },
    []
  );

  useEffect(() => {
    intervalRef.current = setInterval(() => paginate(1), 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paginate]);

  const resetInterval = (dir: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    paginate(dir);
    intervalRef.current = setInterval(() => paginate(1), 5000);
  };

  const current = TESTIMONIALS[currentIndex];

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
              className="text-[#004AAD] font-semibold text-sm tracking-widest uppercase mb-4"
            >
              Student stories
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-[#0F172A] font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
            >
              REAL PEOPLE.
              <br />
              <span className="text-[#004AAD]">REAL RESULTS.</span>
            </motion.h2>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => resetInterval(-1)}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:border-[#004AAD] hover:text-[#004AAD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD]"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="text-[#0F172A] font-bold tabular-nums text-sm">
              {currentIndex + 1} / {TESTIMONIALS.length}
            </span>
            <button
              type="button"
              onClick={() => resetInterval(1)}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:border-[#004AAD] hover:text-[#004AAD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD]"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Slider — desktop shows 3, mobile shows 1 */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) =>
            t.type === 'video' ? (
              <VideoTestimonialCard key={t.id} testimonial={t} />
            ) : (
              <TextTestimonialCard key={t.id} testimonial={t} />
            )
          )}
        </div>

        {/* Mobile slider */}
        <div className="lg:hidden overflow-hidden">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {current.type === 'video' ? (
                <VideoTestimonialCard testimonial={current} />
              ) : (
                <TextTestimonialCard testimonial={current} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot indicators — mobile */}
        <div className="flex justify-center gap-2 mt-6 lg:hidden" role="tablist" aria-label="Testimonial navigation">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={i === currentIndex}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => {
                setDirection(i > currentIndex ? 1 : -1);
                setCurrentIndex(i);
              }}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD] ${
                i === currentIndex ? 'bg-[#004AAD] w-6' : 'bg-slate-300 w-2'
              }`}
            />
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { value: '480+', label: 'Students taught' },
            { value: '4.96', label: 'Average rating' },
            { value: '14', label: 'Countries reached' },
            { value: '92%', label: 'Reach fluency in 6 months' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center py-6 px-4 bg-white rounded-2xl border border-slate-200"
            >
              <p className="text-[#004AAD] font-extrabold text-3xl lg:text-4xl leading-none">
                {stat.value}
              </p>
              <p className="text-slate-500 text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
