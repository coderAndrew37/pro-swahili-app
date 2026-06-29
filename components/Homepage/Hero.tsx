'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';

// Simple variants - NO transition inside
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VideoModal = ({ isOpen, onClose }: VideoModalProps) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#0F172A]/90 backdrop-blur-sm flex items-center justify-center p-4"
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
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M2 2l16 16M18 2L2 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <video
            src="/coach-intro-video.mp4"
            controls
            autoPlay
            playsInline
            className="absolute inset-0 w-full h-full"
            poster="/coach-poster.jpg"
          />
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export const Hero = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-20 lg:pt-28 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left column — copy */}
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, delay: 0 }}
              className="inline-flex items-center gap-2 bg-[#F8FAFC] border border-slate-200 text-[#0F172A] text-sm font-semibold px-4 py-2 rounded-full mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#004AAD]" aria-hidden="true" />
              Live Native Coaches · Nairobi, Kenya
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#0F172A] font-extrabold leading-[0.95] tracking-tight"
              style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
            >
              YOUR CHILD
              <br />
              SPEAKS
              <br />
              <span className="text-[#004AAD]">SWAHILI.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-6 text-slate-600 text-lg lg:text-xl leading-relaxed max-w-md"
            >
              Live 1-on-1 Swahili lessons for children, taught by patient native
              coaches from Nairobi. Your child builds real fluency — not just
              memorised phrases — from the very first session.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, delay: 0.34 }}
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
                BOOK A FREE TRIAL LESSON
              </Button>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="flex items-center gap-3 text-[#0F172A] font-semibold text-base hover:text-[#004AAD] transition-colors group focus-visible:outline-none focus-visible:underline py-3"
              >
                <span className="w-12 h-12 rounded-full bg-[#F8FAFC] border border-slate-200 flex items-center justify-center group-hover:border-[#004AAD] group-hover:shadow-md transition-all">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M5 3l9 5-9 5V3z" fill="#004AAD" />
                  </svg>
                </span>
                Meet a coach first
              </button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, delay: 0.44 }}
              className="mt-12 flex items-center gap-6"
            >
              <div className="flex -space-x-3" aria-hidden="true">
                {['SK', 'JO', 'PM', 'DA'].map((initials, i) => (
                  <div
                    key={initials}
                    className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-sm"
                    style={{
                      backgroundColor: i % 2 === 0 ? '#004AAD' : '#FF9F00',
                      zIndex: 4 - i,
                    }}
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
                  <span className="font-bold text-[#0F172A]">480+ children</span> now speaking Swahili
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right column — coach card */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="relative rounded-3xl overflow-hidden bg-[#F8FAFC] border border-slate-200 shadow-sm">

                {/* Video / thumbnail */}
                <div className="relative aspect-[4/5] bg-[#0F172A]">
                  {isVideoOpen ? (
                    <video
                      src="/coach-intro-video.mp4"
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                      poster="/coach-poster.jpg"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsVideoOpen(true)}
                      className="absolute inset-0 w-full h-full group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#004AAD]"
                      aria-label="Play coach introduction video"
                    >
                      {/* Poster image */}
                      <div className="absolute inset-0">
                        <Image
                          src="/coach-poster.jpg"
                          alt="Native Kenyan Swahili coach for children"
                          className="w-full h-full object-cover"
                          fill
                          priority
                        />
                        {/* Scrim — bottom only, no heavy gradient */}
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0F172A]/60" />
                      </div>

                      {/* Overlay content */}
                      <div className="relative z-10 flex flex-col items-center justify-end h-full px-6 pb-10">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-5">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
                          <span className="text-white/90 text-xs font-medium tracking-wide">
                            Native Coach · Nairobi
                          </span>
                        </div>

                        <h3 className="text-white font-bold text-xl text-center mb-1">
                          Meet Your Child&apos;s Coach
                        </h3>
                        <p className="text-white/60 text-sm text-center mb-6">
                          Patient, fun, and fluent from day one
                        </p>

                        {/* Play button */}
                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center group-hover:bg-white/20 group-hover:scale-105 transition-all duration-300">
                          <svg width="22" height="22" viewBox="0 0 22 22" fill="white" aria-hidden="true">
                            <path d="M7 4l12 7-12 7V4z" />
                          </svg>
                        </div>

                        <p className="text-white/40 text-xs mt-4">2 min preview</p>
                      </div>
                    </button>
                  )}
                </div>

                {/* Info bar */}
                <div className="p-5 bg-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[#0F172A] font-bold text-sm">Live Swahili for Kids</p>
                      <p className="text-slate-500 text-xs">Ages 4 – 16 · All levels welcome</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-400" aria-hidden="true" />
                      <span className="text-slate-500 text-xs font-medium">Accepting new students</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#004AAD] rounded-full opacity-20" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </div>

      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </section>
  );
};