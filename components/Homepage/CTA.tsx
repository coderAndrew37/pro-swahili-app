'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const CTASection = () => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/coach-poster.jpg"
          alt="Learning Swahili with a native Kenyan tutor"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#0A1628]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/80 via-[#0A1628]/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0 }}
            className="inline-flex items-center gap-2 bg-[#E86B1C]/20 backdrop-blur-sm border border-[#E86B1C]/30 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E86B1C]" />
            <span className="text-white/90 text-xs font-medium tracking-wide">
              Native Kenyan Swahili Tutor
            </span>
          </motion.div>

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
            <span className="text-[#E86B1C]">SWAHILI?</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-4 text-white/80 text-lg lg:text-xl leading-relaxed max-w-2xl"
          >
            From diplomats and foreign spouses relocating to Kenya, to
            diaspora-born children reconnecting with their roots — Divinar
            offers live, 1-on-1 Swahili lessons built around who you are and
            where you&apos;re starting from.
          </motion.p>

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
              ENROL NOW
            </Button>

            <Button
              as="a"
              href="/games"
              variant="secondary"
              size="xl"
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
            >
              Try The Free Quiz →
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-12 flex flex-wrap items-center gap-6 text-white/70 text-sm"
          >
            <div className="flex items-center gap-2">
              <span className="text-white font-bold">Kids & Adults</span>
              <span>· all levels welcome</span>
            </div>
            <span className="w-px h-4 bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="text-white font-bold">Translation</span>
              <span>& transcription available</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E86B1C] to-transparent opacity-30"
        aria-hidden="true"
      />
    </section>
  );
};