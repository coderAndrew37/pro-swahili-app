'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Button } from '@/components/ui/Button';
import { GAME_LEVELS, buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';
import type { QuizStatus } from '@/types/game';

const level1 = GAME_LEVELS[0];

// Simple variants - NO transition inside
const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

const successVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
};

const buttonVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
};

// Helper function to shuffle options for each item
const generateShuffledOptions = () => {
  return level1.items.map((item) => {
    const others = level1.items
      .filter((i) => i.id !== item.id)
      .map((i) => i.swahili);
    return {
      itemId: item.id,
      opts: [item.swahili, ...others].sort(() => Math.random() - 0.5),
    };
  });
};

const SuccessScreen = () => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.level1Complete);

  return (
    <motion.div
      variants={successVariants}
      initial="initial"
      animate="animate"
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center text-center py-8 px-4"
    >
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#E86B1C] to-orange-400 flex items-center justify-center mb-4 shadow-lg shadow-orange-200/50">
        <svg width="32" height="32" viewBox="0 0 44 44" fill="none">
          <path d="M12 22l7 7 13-13" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <span className="inline-flex items-center gap-1.5 bg-orange-50 text-[#E86B1C] text-[10px] font-bold tracking-wide uppercase px-3 py-1 rounded-full border border-orange-200 mb-3">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
          <path d="M5 0C4.4 1 4 2.5 4 3.8c-1-.2-1.5-1.2-1.3-2.5C1.8 2 1 3.6 1.5 5c.4 2 2 3.2 3.5 3.2S8.1 7 8.5 5C9 3.6 8.2 2 7.3 1.3c.2 1.3-.3 2.3-1.3 2.5C6 2.5 5.6 1 5 0z" />
        </svg>
        Round Complete!
      </span>

      <h3 className="text-[#0A1628] font-extrabold text-2xl leading-tight mb-2">
        Hongera!
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
        {level1.unlockMessage}
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 items-center">
        <Button
          as="a"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="md"
        >
          Book a Lesson
        </Button>
        <Link
          href="/games?level=2"
          className="text-[#E86B1C] font-semibold text-sm hover:underline underline-offset-4"
        >
          Try Level 2 →
        </Link>
      </div>
    </motion.div>
  );
};

interface QuizOptionProps {
  label: string;
  isCorrect: boolean;
  status: QuizStatus;
  onSelect: () => void;
  isDisabled: boolean;
  index: number;
}

const QuizOption = ({ label, isCorrect, status, onSelect, isDisabled, index }: QuizOptionProps) => {
  const isAnswered = status !== 'unanswered';

  let colorClass = 'border-slate-200 bg-white text-[#0A1628] hover:border-[#E86B1C] hover:bg-orange-50/50';

  if (isAnswered) {
    if (isCorrect) {
      colorClass = 'border-green-400 bg-green-50 text-green-800';
    } else {
      colorClass = 'border-red-300 bg-red-50 text-red-700 opacity-60';
    }
  }

  const letters = ['A', 'B', 'C', 'D'];

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.02 } : {}}
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
      className={`w-full py-3 px-4 rounded-xl border-2 font-semibold text-sm text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] disabled:cursor-not-allowed ${colorClass}`}
    >
      <span className="flex items-center gap-3">
        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${isAnswered ? (isCorrect ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-700') : 'bg-slate-100 text-slate-400'}`}>
          {letters[index]}
        </span>
        {label}
        {isAnswered && isCorrect && (
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="ml-auto flex-shrink-0" aria-hidden="true">
            <circle cx="10" cy="10" r="10" fill="#22c55e" />
            <path d="M6 10l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        {isAnswered && !isCorrect && (
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="ml-auto flex-shrink-0" aria-hidden="true">
            <circle cx="10" cy="10" r="10" fill="#ef4444" />
            <path d="M7 7l6 6M13 7l-6 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </span>
    </motion.button>
  );
};

export const GameTeaser = () => {
  const swiperRef = useRef<SwiperClass | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [statuses, setStatuses] = useState<Record<string, QuizStatus>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [options] = useState(generateShuffledOptions);
  const [streak, setStreak] = useState(0);

  const currentItem = level1.items[currentIndex];
  const currentStatus = statuses[currentItem?.id] ?? 'unanswered';
  const isAnswered = currentStatus !== 'unanswered';

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const currentOptions = options.find((o) => o.itemId === currentItem?.id)?.opts ?? [];

  const handleNext = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const nextIndex = currentIndex + 1;
    if (nextIndex >= level1.items.length) {
      setIsComplete(true);
    } else {
      swiperRef.current?.slideNext();
      setCurrentIndex(nextIndex);
    }
  }, [currentIndex]);

  const handleAnswer = (selected: string) => {
    if (isAnswered) return;
    const isCorrect = selected === currentItem.swahili;

    setStatuses((prev) => ({ ...prev, [currentItem.id]: isCorrect ? 'correct' : 'incorrect' }));
    if (isCorrect) {
      setAnsweredCount((prev) => prev + 1);
      setStreak((prev) => prev + 1);
      timerRef.current = setTimeout(handleNext, 600);
    } else {
      setStreak(0);
    }
  };

  const progressPercent = (answeredCount / level1.items.length) * 100;

  return (
    <section id="game" className="bg-[#F8FAFC] py-16 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with image split - compact */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center mb-8 lg:mb-10">
          {/* Left - Image (smaller, compact) */}
          <motion.div
            variants={scaleUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0 }}
            className="relative lg:col-span-2 order-2 lg:order-1"
          >
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#0A1628] border border-slate-200 shadow-md">
              <Image
                src="/coach-poster.jpg"
                alt="Children learning Swahili through fun games"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/90 text-[10px] font-medium">Play & Learn · 3 Rounds</span>
                </div>
              </div>
             {streak > 1 && (
  <div className="absolute top-3 right-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-3 py-1.5 text-center">
    <p className="text-white/60 text-[8px] font-medium uppercase tracking-wider">Streak</p>
    <p className="text-white font-extrabold text-lg flex items-center justify-center gap-1">
      <svg width="14" height="14" viewBox="0 0 10 10" fill="#E86B1C" aria-hidden="true">
        <path d="M5 0C4.4 1 4 2.5 4 3.8c-1-.2-1.5-1.2-1.3-2.5C1.8 2 1 3.6 1.5 5c.4 2 2 3.2 3.5 3.2S8.1 7 8.5 5C9 3.6 8.2 2 7.3 1.3c.2 1.3-.3 2.3-1.3 2.5C6 2.5 5.6 1 5 0z" />
      </svg>
      {streak}
    </p>
  </div>
)}
            </div>
          </motion.div>

          {/* Right - Text (compact) */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
              className="inline-flex items-center gap-2 mb-2"
            >
              <span className="w-1 h-3 bg-[#E86B1C] rounded-full" aria-hidden="true" />
              <span className="text-[#E86B1C] font-semibold text-[10px] tracking-widest uppercase">
                Try It Yourself
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="text-[#0A1628] font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
            >
              HOW MUCH SWAHILI
              <br />
              <span className="text-[#E86B1C]">DO YOU KNOW?</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-1 text-slate-500 text-sm leading-relaxed max-w-md"
            >
              Match the emoji to its Swahili word. Three rounds. One minute.
            </motion.p>

            {/* Mini progress indicator */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-3 flex items-center gap-2"
            >
              {level1.items.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i < answeredCount
                      ? 'w-6 bg-[#E86B1C]'
                      : i === answeredCount && !isComplete
                      ? 'w-6 bg-[#E86B1C] animate-pulse'
                      : 'w-4 bg-slate-200'
                  }`}
                />
              ))}
            </motion.div>
          </div>
        </div>

        {/* Game Card - Compact */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-md mx-auto"
        >
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">

            {!isComplete && (
              <div className="px-5 pt-4 pb-2">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                      {level1.title}
                    </span>
                   {streak > 1 && (
  <span className="inline-flex items-center gap-1 bg-orange-50 text-[#E86B1C] text-[8px] font-bold px-2 py-0.5 rounded-full border border-orange-200">
    <svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
      <path d="M5 0C4.4 1 4 2.5 4 3.8c-1-.2-1.5-1.2-1.3-2.5C1.8 2 1 3.6 1.5 5c.4 2 2 3.2 3.5 3.2S8.1 7 8.5 5C9 3.6 8.2 2 7.3 1.3c.2 1.3-.3 2.3-1.3 2.5C6 2.5 5.6 1 5 0z" />
    </svg>
    {streak}
  </span>
)}
                  </div>
                  <span className="text-[10px] font-bold text-[#E86B1C]">
                    {answeredCount}/{level1.items.length}
                  </span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#E86B1C] to-[#FF9F00] rounded-full"
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                  />
                </div>
              </div>
            )}

            <div className="p-5">
              <AnimatePresence mode="wait">
                {isComplete ? (
                  <SuccessScreen key="success" />
                ) : (
                  <motion.div key="quiz">
                    <Swiper
                      modules={[Pagination]}
                      pagination={{ clickable: false }}
                      allowTouchMove={false}
                      onSwiper={(swiper) => { swiperRef.current = swiper; }}
                      style={{ '--swiper-pagination-color': '#E86B1C' } as React.CSSProperties}
                      className="!pb-6"
                    >
                      {level1.items.map((item) => (
                        <SwiperSlide key={item.id}>
                          <div className="flex flex-col items-center mb-4">
                            <motion.div
                              key={item.id}
                              initial={{ scale: 0.9, rotate: -5 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                              className="w-28 h-28 rounded-2xl bg-gradient-to-br from-[#F8FAFC] to-white border border-slate-200 shadow-sm flex items-center justify-center mb-2"
                            >
                              <span className="text-6xl select-none" role="img" aria-label={item.english}>
                                {item.emoji}
                              </span>
                            </motion.div>
                            <p className="text-slate-500 text-xs font-medium">
                              What is this in Swahili?
                            </p>
                            <p className="text-slate-300 text-[10px] mt-0.5">Tap the correct answer</p>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>

                    <div className="flex flex-col gap-2">
                      {currentOptions.map((opt, idx) => (
                        <QuizOption
                          key={opt}
                          label={opt}
                          index={idx}
                          isCorrect={opt === currentItem.swahili}
                          status={
                            isAnswered
                              ? opt === currentItem.swahili
                                ? 'correct'
                                : currentStatus === 'incorrect'
                                ? 'incorrect'
                                : 'unanswered'
                              : 'unanswered'
                          }
                          onSelect={() => handleAnswer(opt)}
                          isDisabled={isAnswered}
                        />
                      ))}
                    </div>

                    <AnimatePresence>
                      {isAnswered && currentStatus === 'incorrect' && (
                        <motion.div
                          variants={buttonVariants}
                          initial="initial"
                          animate="animate"
                          exit="exit"
                          transition={{ duration: 0.3 }}
                          className="mt-3"
                        >
                          <Button
                            variant="secondary"
                            size="sm"
                            fullWidth
                            onClick={handleNext}
                            rightIcon={
                              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            }
                          >
                            {currentIndex + 1 < level1.items.length ? 'Next Word' : 'See Results'}
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {!isAnswered && (
                     <p className="text-center text-slate-400 text-[10px] mt-3">
  Think about Kenyan food &amp; daily life
</p>
                    )}
                    {isAnswered && currentStatus === 'correct' && (
                      <motion.p
  initial={{ opacity: 0, y: 4 }}
  animate={{ opacity: 1, y: 0 }}
  className="text-center text-green-600 text-xs font-semibold mt-3 flex items-center justify-center gap-1.5"
>
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <circle cx="6" cy="6" r="6" fill="#22c55e" />
    <path d="M3 6l2.5 2.5 3.5-3.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  Correct! Moving to next...
</motion.p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};