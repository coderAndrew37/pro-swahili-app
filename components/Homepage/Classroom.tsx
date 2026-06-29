'use client';

import { motion } from 'framer-motion';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const FeatureCard = ({ icon, title, description, index }: FeatureCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    className="bg-white rounded-3xl border border-slate-200 p-7 hover:shadow-md hover:border-[#E86B1C]/30 transition-all duration-300 group"
  >
    <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center mb-5 text-[#E86B1C] group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-[#0A1628] font-extrabold text-xl mb-3">{title}</h3>
    <p className="text-slate-500 leading-relaxed text-base">{description}</p>
  </motion.div>
);

/* ── SVG icons ─────────────────────────── */

const IconVideo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="6" width="15" height="12" rx="2" />
    <path d="M17 10l5-3v10l-5-3V10z" />
  </svg>
);

const IconBook = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
  </svg>
);

const IconCalendar = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 9h18M8 3v4M16 3v4" />
  </svg>
);

const IconMessage = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
  </svg>
);

const IconGlobe = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" />
  </svg>
);

const IconAward = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="6" />
    <path d="M8.56 14.44L7 22l5-3 5 3-1.56-7.56" />
  </svg>
);

const CLASSROOM_FEATURES = [
  {
    icon: <IconVideo />,
    title: 'Live 1-on-1 Video Lessons',
    description: 'Real-time sessions over Google Meet — just you, Divinar, and a screen. No apps to install, no software to learn.',
  },
  {
    icon: <IconBook />,
    title: 'All Levels Welcome',
    description: 'Beginner, Intermediate, or Advanced — your lesson plan is built around where you are now, not a fixed syllabus.',
  },
  {
    icon: <IconCalendar />,
    title: 'Flexible Scheduling',
    description: 'Sessions arranged around your timezone — evenings and weekends available for both Kenya and international clients.',
  },
  {
    icon: <IconMessage />,
    title: 'WhatsApp Support',
    description: 'Quick questions, vocabulary practice, and scheduling — all one message away, between lessons.',
  },
  {
    icon: <IconGlobe />,
    title: 'Translation & Transcription',
    description: 'Need a document, audio, or video translated between English and Swahili? That\u2019s a service Divinar offers directly.',
  },
  {
    icon: <IconAward />,
    title: 'Real Conversation Practice',
    description: 'Not just vocabulary drills — genuine spoken practice with a native Kenyan speaker, focused on how Swahili is actually used.',
  },
] as const;

export const Classroom = () => (
  <section id="classroom" className="bg-white py-24 lg:py-36">
    <div className="max-w-7xl mx-auto px-6 lg:px-12">

      {/* Header */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-16 lg:mb-20">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase mb-4"
          >
            What a lesson looks like
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-[#0A1628] font-extrabold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
          >
            ONE TUTOR.
            <br />
            <span className="text-[#E86B1C]">YOUR FULL ATTENTION.</span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-slate-500 text-lg leading-relaxed"
        >
          Every lesson is 1-on-1, live, and led personally by Divinar — a native
          Kenyan Swahili tutor, translator, and transcriber. No teams, no
          hand-offs, just direct coaching at your pace.
        </motion.p>
      </div>

      {/* Highlight pair */}
      <div className="grid lg:grid-cols-2 gap-6 mb-16">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="bg-[#0A1628] rounded-3xl p-8 lg:p-10 text-white relative overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/5" aria-hidden="true" />
          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6 text-white">
              <IconVideo />
            </div>
            <h3 className="font-extrabold text-2xl lg:text-3xl mb-3">
              Live Sessions on
              <br />
              Google Meet
            </h3>
            <p className="text-slate-300 leading-relaxed text-base mb-6">
              Face-to-face with Divinar in real time. Real-time pronunciation
              feedback and a pace that adapts to you — whether you&apos;re 7
              or 47.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Live Video', 'Real-Time Feedback', 'Flexible Times'].map((tag) => (
                <span key={tag} className="bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="bg-[#E86B1C] rounded-3xl p-8 lg:p-10 text-white relative overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-black/5" aria-hidden="true" />
          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-black/10 flex items-center justify-center mb-6 text-white">
              <IconGlobe />
            </div>
            <h3 className="font-extrabold text-2xl lg:text-3xl mb-3">
              Beyond Lessons:
              <br />
              Translation & Transcription
            </h3>
            <p className="text-orange-50 leading-relaxed text-base mb-6">
              Need a document, audio recording, or video transcribed or
              translated between English and Swahili? That&apos;s a service
              Divinar provides directly, alongside coaching.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Documents', 'Audio', 'Video', 'Certified Accuracy'].map((tag) => (
                <span key={tag} className="bg-black/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Feature grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CLASSROOM_FEATURES.map((feature, index) => (
          <FeatureCard key={feature.title} {...feature} index={index} />
        ))}
      </div>
    </div>
  </section>
);