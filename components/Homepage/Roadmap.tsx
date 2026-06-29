'use client';

import { motion } from 'framer-motion';
import { ROADMAP_STEPS } from '@/constants/gameData';
import type { RoadmapStep } from '@/types/game';

// Simple variants - NO transition inside, NO function
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

interface StepCardProps {
  step: RoadmapStep;
  index: number;
}

const StepCard = ({ step, index }: StepCardProps) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="flex flex-col items-center text-center px-4"
  >
    <div className="relative mb-6">
      <div
        className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl transition-all duration-300 ${
          step.isHighlighted
            ? 'bg-[#E86B1C] text-white shadow-lg shadow-orange-200'
            : 'bg-white border border-slate-200 text-[#0A1628] shadow-sm'
        }`}
      >
        {step.icon}
      </div>
      <span
        className="absolute -top-2 -right-1 w-7 h-7 rounded-full bg-[#0A1628] text-white text-xs font-extrabold flex items-center justify-center border-4 border-white"
        aria-label={`Step ${step.stepNumber}`}
      >
        {step.stepNumber}
      </span>
    </div>
    <h3 className="text-[#0A1628] font-extrabold text-lg mb-2">{step.title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed max-w-[220px]">{step.description}</p>
  </motion.div>
);

export const Roadmap = () => (
  <section id="how-it-works" className="bg-white py-24 lg:py-32">
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
        <div className="inline-flex items-center gap-2 mb-5">
          <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
          <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
            How It Works
          </span>
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0 }}
          className="text-[#0A1628] font-extrabold leading-tight tracking-tight"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
        >
          GETTING STARTED IS SIMPLE.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-slate-500 text-lg leading-relaxed"
        >
          No apps, no contracts — just four steps between you and your first
          live Swahili lesson.
        </motion.p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-y-14 gap-x-6">
        {ROADMAP_STEPS.map((step, index) => (
          <StepCard key={step.id} step={step} index={index} />
        ))}
      </div>
    </div>
  </section>
);