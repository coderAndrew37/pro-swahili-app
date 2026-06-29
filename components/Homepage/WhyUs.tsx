'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { WHATSAPP_PHONE, buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';

// Simple variants - NO transition inside
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
};

interface ChecklistItemProps {
  label: string;
}

const ChecklistItem = ({ label }: ChecklistItemProps) => (
  <div className="flex items-center gap-3">
    <span
      className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center"
      aria-hidden="true"
    >
      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
        <path d="M2 6.5l3 3 6-6" stroke="#004AAD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
    <span className="text-[#0F172A] font-semibold text-sm">{label}</span>
  </div>
);

const WHY_US_ITEMS = [
  'Native Kenyan Coaches',
  'Child-Friendly Curriculum',
  'Flexible Scheduling',
  'Real Conversation Practice',
] as const;

export const WhyUs = () => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section className="bg-white py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Image */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#F8FAFC] border border-slate-200">
              <Image
                src="/coach-poster.jpg"
                alt="Child practising Swahili in a live online lesson"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden sm:flex bg-white rounded-2xl border border-slate-200 shadow-lg p-5 items-center gap-4">
              <div className="flex -space-x-2" aria-hidden="true">
                {['SK', 'JO', 'PM'].map((initials, i) => (
                  <div
                    key={initials}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ backgroundColor: i % 2 === 0 ? '#004AAD' : '#FF9F00' }}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-[#0F172A] font-bold text-sm">480+ Children</p>
                <p className="text-slate-500 text-xs">learning right now</p>
              </div>
            </div>
          </motion.div>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0 }}
              className="text-[#004AAD] font-semibold text-sm tracking-widest uppercase mb-4"
            >
              Fast. Personal. Fully Online.
            </motion.p>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-[#0F172A] font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
            >
              EVERYTHING YOUR CHILD
              <br />
              <span className="text-[#004AAD]">NEEDS TO SPEAK SWAHILI.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 text-slate-500 text-lg leading-relaxed max-w-lg"
            >
              No apps to download, no classrooms to drive to. Just a native
              Kenyan coach, a child-friendly curriculum, and a screen — fast,
              reliable, and fully online.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 grid grid-cols-2 gap-y-4 gap-x-6 max-w-md"
            >
              {WHY_US_ITEMS.map((item) => (
                <ChecklistItem key={item} label={item} />
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-10 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
            >
              <Button as="a" href={whatsappUrl} target="_blank" rel="noopener noreferrer" variant="primary" size="lg">
                Learn More
              </Button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#0F172A] font-semibold text-base hover:text-[#004AAD] transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-[#F8FAFC] border border-slate-200 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#22c55e" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </span>
                <span>
                  Chat on WhatsApp
                  <span className="block text-slate-500 font-normal text-xs">{WHATSAPP_PHONE}</span>
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};