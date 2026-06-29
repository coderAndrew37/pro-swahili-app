'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Accordion } from '@/components/ui/Accordion';
import { FAQ_ITEMS } from '@/constants/gameData';

// Simple variants - NO transition inside
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const FAQ = () => {
  return (
    <section className="bg-white py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — heading with image */}
          <div className="lg:sticky lg:top-32">
            {/* Badge */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0 }}
              className="text-[#004AAD] font-semibold text-sm tracking-widest uppercase mb-4"
            >
              Frequently Asked Questions
            </motion.p>

           
            {/* Single image - clean and minimal */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-12 rounded-3xl overflow-hidden bg-[#F8FAFC] border border-slate-200"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src="/coach-poster.jpg"
                  alt="Parents and children learning Swahili together"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Subtle overlay with label */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white font-semibold text-sm">
                    Families learning Swahili together
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Trust indicator */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 flex items-center gap-4 text-sm text-slate-500"
            >
              <div className="flex items-center gap-1">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="#22c55e" aria-hidden="true">
                  <circle cx="8" cy="8" r="8" />
                  <path d="M4 8l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-medium text-[#0F172A]">99%</span>
              </div>
              <span>parent satisfaction rate</span>
              <span className="w-px h-4 bg-slate-200" aria-hidden="true" />
              <span>480+ families enrolled</span>
            </motion.div>
          </div>

          {/* Right — accordion */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Accordion items={FAQ_ITEMS} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};