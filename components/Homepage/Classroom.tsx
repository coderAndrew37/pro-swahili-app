'use client';

import { motion } from 'framer-motion';

interface FeatureCardProps {
  icon: string;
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
    className="bg-white rounded-3xl border border-slate-200 p-7 hover:shadow-md hover:border-[#004AAD]/20 transition-all duration-300 group"
  >
    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-[#0F172A] font-extrabold text-xl mb-3">{title}</h3>
    <p className="text-slate-500 leading-relaxed text-base">{description}</p>
  </motion.div>
);

const CLASSROOM_FEATURES = [
  {
    icon: '🎥',
    title: 'Recorded Sessions',
    description:
      'Every live class is recorded and stored in your private ClassDojo portfolio within 24 hours. Rewatch at your own pace, as many times as you need.',
  },
  {
    icon: '✏️',
    title: 'Interactive Whiteboards',
    description:
      'Our coaches draw, annotate, and diagram in real-time on a shared Google Jamboard. Visual learning meets native instruction.',
  },
  {
    icon: '📋',
    title: 'Structured Curriculum',
    description:
      'A 12-week progressive syllabus that takes you from basic greetings to full conversations, built around real Kenyan daily life.',
  },
  {
    icon: '💬',
    title: 'WhatsApp Practice Groups',
    description:
      'Join cohort chat groups with fellow learners and coaches. Practice vocabulary, ask questions, and stay accountable between sessions.',
  },
  {
    icon: '📊',
    title: 'Progress Tracking',
    description:
      'Your ClassDojo dashboard shows vocabulary growth, session attendance, and coach notes all in one place — visible to you and your coach.',
  },
  {
    icon: '🏆',
    title: 'Achievement Milestones',
    description:
      'Celebrate every breakthrough. From your first full sentence to holding a 10-minute conversation, every milestone is recognised.',
  },
] as const;

export const Classroom = () => {
  return (
    <section className="bg-white py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-16 lg:mb-20">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#004AAD] font-semibold text-sm tracking-widest uppercase mb-4"
            >
              Inside the classroom
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-[#0F172A] font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
            >
              LEARNING THAT
              <br />
              <span className="text-[#004AAD]">FEELS ALIVE.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-slate-500 text-lg leading-relaxed"
          >
            Our virtual classroom combines the warmth of a native coach with
            the convenience of modern tools — Google Meet, ClassDojo, and shared
            whiteboards — creating an immersive environment wherever you are.
          </motion.p>
        </div>

        {/* Platform showcase */}
        <div className="grid lg:grid-cols-2 gap-6 mb-16">
          {/* ClassDojo card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="bg-[#004AAD] rounded-3xl p-8 lg:p-10 text-white relative overflow-hidden"
          >
            <div
              className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/5"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-white/5"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center text-2xl mb-6">
                🎓
              </div>
              <h3 className="font-extrabold text-2xl lg:text-3xl mb-3">
                ClassDojo
                <br />
                Portfolio
              </h3>
              <p className="text-blue-200 leading-relaxed text-base mb-6">
                Every session recorded, every note saved, every milestone
                celebrated in one private dashboard — accessible anytime.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Session Replays', 'Coach Notes', 'Vocab Tracker', 'Milestones'].map((tag) => (
                  <span
                    key={tag}
                    className="bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Google Meet card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-[#FF9F00] rounded-3xl p-8 lg:p-10 text-[#0F172A] relative overflow-hidden"
          >
            <div
              className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-black/5"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-black/5"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-black/10 flex items-center justify-center text-2xl mb-6">
                📹
              </div>
              <h3 className="font-extrabold text-2xl lg:text-3xl mb-3">
                Google Meet
                <br />
                Live Sessions
              </h3>
              <p className="text-amber-900 leading-relaxed text-base mb-6">
                Face-to-face sessions with native Nairobi coaches. Real-time
                pronunciation feedback and interactive whiteboard sharing.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Live Video', 'Whiteboard', 'Screen Share', 'Recording'].map((tag) => (
                  <span
                    key={tag}
                    className="bg-black/10 text-[#0F172A] text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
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
};
