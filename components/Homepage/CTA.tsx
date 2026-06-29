'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';

// Simple variants - NO transition inside
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const CTASection = () => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/coach-poster.jpg"
          alt="Learning Swahili with native Kenyan coaches"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#0F172A]/60" />
        {/* Subtle gradient from left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/80 via-[#0F172A]/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0 }}
            className="inline-flex items-center gap-2 bg-[#004AAD]/20 backdrop-blur-sm border border-[#004AAD]/30 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF9F00]" />
            <span className="text-white/90 text-xs font-medium tracking-wide">
              Live Native Coaches · Nairobi, Kenya
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-white font-extrabold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            NEED HELP WITH
            <br />
            <span className="text-[#FF9F00]">SWAHILI FOR KIDS?</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-4 text-white/80 text-lg lg:text-xl leading-relaxed max-w-2xl"
          >
            Skip the struggle. Let our native Kenyan coaches help your child
            speak Swahili confidently, with fun interactive lessons from anywhere.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 items-start"
          >
            <Button
              as="a"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="xl"
              rightIcon={
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            >
              START FREE TRIAL
            </Button>

            <Button
              as="a"
              href="/games"
              variant="secondary"
              size="xl"
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
            >
              Play Free Games →
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-12 flex flex-wrap items-center gap-6 text-white/70 text-sm"
          >
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="#22c55e" aria-hidden="true">
                <circle cx="8" cy="8" r="8" />
                <path d="M4 8l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span><span className="text-white font-bold">99%</span> satisfaction rate</span>
            </div>
            <span className="w-px h-4 bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="text-white font-bold">480+</span>
              <span>families enrolled</span>
            </div>
            <span className="w-px h-4 bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="text-white font-bold">24/7</span>
              <span>coach support</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom subtle pattern - like digitali.co.ke */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FF9F00] to-transparent opacity-30"
        aria-hidden="true"
      />
    </section>
  );
};