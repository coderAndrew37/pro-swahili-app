'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ROADMAP_STEPS } from '@/constants/gameData';
import type { RoadmapStep } from '@/types/game';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

interface StepCardProps {
  step: RoadmapStep;
  index: number;
  isRight: boolean;
}

const StepCard = ({ step, index, isRight }: StepCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={fadeUp}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={`flex items-start gap-6 ${isRight ? 'lg:flex-row-reverse lg:text-right' : ''}`}
    >
      {/* Node marker */}
      <div className="relative flex-shrink-0">
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-sm transition-all duration-300 ${
            step.isHighlighted
              ? 'bg-[#FF9F00] shadow-amber-200/60 shadow-lg'
              : 'bg-white border border-slate-200'
          }`}
        >
          {step.icon}
        </div>
        <div
          className={`absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold ${
            step.isHighlighted
              ? 'bg-[#004AAD] text-white'
              : 'bg-[#0F172A] text-white'
          }`}
          aria-label={`Step ${step.stepNumber}`}
        >
          {step.stepNumber}
        </div>
      </div>

      {/* Content */}
      <div className={`flex-1 pb-2 ${isRight ? 'lg:pr-2' : ''}`}>
        <h3
          className={`font-extrabold text-xl leading-tight mb-2 ${
            step.isHighlighted ? 'text-[#004AAD]' : 'text-[#0F172A]'
          }`}
        >
          {step.title}
        </h3>
        <p className="text-slate-500 leading-relaxed text-base max-w-xs">
          {step.description}
        </p>
        {step.isHighlighted && (
          <span className="inline-block mt-3 bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full border border-amber-200">
            ✦ No credit card required
          </span>
        )}
      </div>
    </motion.div>
  );
};

const AnimatedPath = () => {
  const ref = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <div
      ref={containerRef}
      className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-20 hidden lg:block pointer-events-none"
      aria-hidden="true"
    >
      <svg
        width="80"
        height="100%"
        viewBox="0 0 80 600"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <marker
            id="road-dot"
            markerWidth="8"
            markerHeight="8"
            refX="4"
            refY="4"
          >
            <circle cx="4" cy="4" r="3" fill="#FF9F00" />
          </marker>
        </defs>
        <path
          d="M 40 0 C 40 100, 40 150, 40 200 S 40 300, 40 400 S 40 500, 40 600"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <motion.path
          ref={ref}
          d="M 40 0 C 40 100, 40 150, 40 200 S 40 300, 40 400 S 40 500, 40 600"
          fill="none"
          stroke="#004AAD"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.3 }}
          markerEnd="url(#road-dot)"
        />
      </svg>
    </div>
  );
};

export const Roadmap = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F8FAFC] py-24 lg:py-36 overflow-hidden"
    >
      {/* Subtle background pattern */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-20 -left-16 w-80 h-80 rounded-full bg-blue-50 opacity-60" />
        <div className="absolute bottom-10 -right-20 w-96 h-96 rounded-full bg-amber-50 opacity-50" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 lg:mb-28">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#004AAD] font-semibold text-sm tracking-widest uppercase mb-4"
          >
            How it works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-[#0F172A] font-extrabold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
          >
            FROM ZERO TO
            <br />
            <span className="text-[#004AAD]">CONVERSATIONAL</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 text-slate-500 text-lg leading-relaxed"
          >
            Four steps separate you from your first full Swahili conversation.
            Most students complete them in under 48 hours.
          </motion.p>
        </div>

        {/* Steps grid */}
        <div className="relative">
          <AnimatedPath />

          <div className="grid lg:grid-cols-2 gap-x-24 gap-y-14 lg:gap-y-20 relative z-10">
            {ROADMAP_STEPS.map((step, index) => (
              <StepCard
                key={step.id}
                step={step}
                index={index}
                isRight={index % 2 !== 0}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-20 lg:mt-28 bg-[#004AAD] rounded-3xl p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left"
        >
          <div>
            <p className="text-amber-400 font-semibold text-sm tracking-wide uppercase mb-3">
              Ready to begin?
            </p>
            <h3 className="text-white font-extrabold text-3xl lg:text-4xl leading-tight">
              Your first session is
              <br />
              completely free.
            </h3>
          </div>
          <a
            href="#game"
            className="flex-shrink-0 inline-flex items-center gap-3 bg-[#FF9F00] hover:bg-amber-500 text-[#0F172A] font-extrabold text-lg px-10 py-5 rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 shadow-lg shadow-amber-900/20"
          >
            Play the games first
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
