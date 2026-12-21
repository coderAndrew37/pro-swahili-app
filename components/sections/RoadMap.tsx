"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ROADMAP_STEPS } from "@/constants/gameData";
import { fadeUp, stagger } from "@/lib/motion";

export const Roadmap = () => (
  <section id="how-it-works" className="section bg-surface">
    <div className="container-x">
      <SectionHeading
        align="center"
        eyebrow="How It Works"
        title="Getting started is simple."
        subtitle="No apps, no contracts — just four steps between you and your first live Swahili lesson."
        className="mb-14"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {ROADMAP_STEPS.map((step, i) => (
          <motion.div
            key={step.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={stagger(i, 0.08)}
            className="flex flex-col items-center text-center"
          >
            <div className="relative mb-5">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center text-xl ${
                  step.isHighlighted ? "bg-accent text-white" : "card text-ink"
                }`}
              >
                {step.icon}
              </div>
              <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-ink text-surface text-[11px] font-bold flex items-center justify-center border-2 border-surface">
                {step.stepNumber}
              </span>
            </div>
            <h3 className="text-ink font-bold mb-1.5">{step.title}</h3>
            <p className="text-muted text-sm leading-relaxed max-w-[220px]">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
