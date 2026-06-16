'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VideoModal = ({ isOpen, onClose }: VideoModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0F172A]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Course preview video"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
              title="Swahili Platform — 60-second course preview"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const Hero = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section className="relative bg-[#F8FAFC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-0 lg:pt-28 lg:pb-0">
        <div className="grid lg:grid-cols-2 gap-16 items-end">

          {/* Left column — copy */}
          <div className="pb-20 lg:pb-28">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-sm font-semibold px-4 py-2 rounded-full mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />
              Live Native Coaches · Nairobi, Kenya
            </motion.div>

            <motion.h1
              custom={0.1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-[#0F172A] font-extrabold leading-[0.95] tracking-tight"
              style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
            >
              SPEAK
              <br />
              SWAHILI
              <br />
              <span className="text-[#004AAD]">LIKE A LOCAL.</span>
            </motion.h1>

            <motion.p
              custom={0.22}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-6 text-slate-600 text-lg lg:text-xl leading-relaxed max-w-md"
            >
              Live coaching from Nairobi natives. Interactive games that build
              fluency fast. Real conversations from your very first lesson.
            </motion.p>

            <motion.div
              custom={0.34}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-10 flex flex-col sm:flex-row gap-4 items-start"
            >
              <Button
                as="a"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="xl"
                rightIcon={
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                }
              >
                START YOUR FREE TRIAL
              </Button>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="flex items-center gap-3 text-[#0F172A] font-semibold text-base hover:text-[#004AAD] transition-colors group focus-visible:outline-none focus-visible:underline py-3"
              >
                <span className="w-12 h-12 rounded-full bg-white shadow-md border border-slate-200 flex items-center justify-center group-hover:shadow-lg group-hover:border-[#004AAD]/30 transition-all">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M5 3l9 5-9 5V3z" fill="#004AAD" />
                  </svg>
                </span>
                Watch 60-sec preview
              </button>
            </motion.div>

            <motion.div
              custom={0.44}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-12 flex items-center gap-6"
            >
              <div className="flex -space-x-3">
                {['SK', 'JO', 'PM', 'DA'].map((initials, i) => (
                  <div
                    key={initials}
                    className="w-9 h-9 rounded-full border-2 border-[#F8FAFC] flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: i % 2 === 0 ? '#004AAD' : '#FF9F00', zIndex: 4 - i }}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5" aria-label="Rated 5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#FF9F00" aria-hidden="true">
                      <path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.2l-3.7 2.1.7-4.1-3-2.9 4.2-.7L7 1z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-600 text-sm">
                  <span className="font-bold text-[#0F172A]">480+</span> students fluent
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right column — visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:h-[640px] flex items-end justify-center"
          >
            {/* Background blob */}
            <div
              className="absolute inset-0 rounded-t-3xl"
              style={{ background: 'linear-gradient(160deg, #004AAD 0%, #002d6e 100%)' }}
              aria-hidden="true"
            />

            {/* Floating stat cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-10 left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 z-10"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-xl">
                🎯
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Lesson Streak</p>
                <p className="text-[#0F172A] font-extrabold text-lg leading-none">14 days</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute top-16 right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 z-10"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-xl">
                🗣️
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Words learned</p>
                <p className="text-[#0F172A] font-extrabold text-lg leading-none">248</p>
              </div>
            </motion.div>

            {/* Coach visual placeholder */}
            <div className="relative z-10 w-full flex items-end justify-center px-8">
              <div className="w-full max-w-sm">
                {/* Video thumbnail clickable card */}
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  className="relative w-full aspect-[3/4] rounded-t-3xl overflow-hidden bg-[#002d6e] flex items-center justify-center group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
                  aria-label="Play course preview video"
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <div className="text-7xl select-none">🇰🇪</div>
                    <p className="text-white/60 text-sm font-medium tracking-wide uppercase">
                      Native Coach Session
                    </p>
                    <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="white" aria-hidden="true">
                        <path d="M6 4l11 6-11 6V4z" />
                      </svg>
                    </div>
                    <p className="text-white/50 text-xs">Click to preview</p>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </section>
  );
};
