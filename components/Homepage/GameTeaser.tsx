'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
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
const successVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
};

const buttonVariants = {
  initial: { opacity: 0, y: 10 },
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
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center text-center py-10 px-6"
    >
      <div className="w-20 h-20 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center mb-6" aria-hidden="true">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M8 18l7 7 13-13" stroke="#E86B1C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <span className="inline-block bg-orange-50 text-[#E86B1C] text-xs font-bold tracking-wide uppercase px-3 py-1.5 rounded-full border border-orange-200 mb-5">
        Round Complete
      </span>
      <h3 className="text-[#0A1628] font-extrabold text-3xl leading-tight mb-3">
        Hongera — Well done!
      </h3>
      <p className="text-slate-500 text-base leading-relaxed max-w-sm">
        {level1.unlockMessage}
      </p>

      <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
        <Button as="a" href={whatsappUrl} target="_blank" rel="noopener noreferrer" variant="primary" size="lg">
          Book a Lesson
        </Button>
        <Link href="/games?level=2" className="text-[#E86B1C] font-semibold text-base hover:underline underline-offset-4">
          Try Round 2 instead →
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
}

const QuizOption = ({ label, isCorrect, status, onSelect, isDisabled }: QuizOptionProps) => {
  const isAnswered = status !== 'unanswered';

  const colorClass = isAnswered
    ? isCorrect
      ? 'border-green-400 bg-green-50 text-green-800'
      : 'border-red-300 bg-red-50 text-red-700 opacity-60'
    : 'border-slate-200 bg-white text-[#0A1628] hover:border-[#E86B1C] hover:bg-orange-50/50';

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.02 } : {}}
      whileTap={!isDisabled ? { scale: 0.97 } : {}}
      className={`w-full py-4 px-6 rounded-2xl border-2 font-semibold text-base text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] disabled:cursor-not-allowed ${colorClass}`}
    >
      <span className="flex items-center gap-3">
        {isAnswered && isCorrect && (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="9" fill="#22c55e" />
            <path d="M5 9l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        {isAnswered && !isCorrect && (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="9" fill="#ef4444" />
            <path d="M6 6l6 6M12 6l-6 6" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        )}
        {label}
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
  // Initialize options with the helper function - no useEffect needed
  const [options] = useState(generateShuffledOptions);

  const currentItem = level1.items[currentIndex];
  const currentStatus = statuses[currentItem?.id] ?? 'unanswered';
  const isAnswered = currentStatus !== 'unanswered';

  // Cleanup timer on unmount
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
      timerRef.current = setTimeout(handleNext, 700);
    }
  };

  const progressPercent = (answeredCount / level1.items.length) * 100;

  return (
    <section id="game" className="bg-[#F8FAFC] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
            <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
              Try It Yourself
            </span>
          </div>
          <h2
            className="text-[#0A1628] font-extrabold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
          >
            HOW MUCH SWAHILI
            <br />
            <span className="text-[#E86B1C]">DO YOU KNOW?</span>
          </h2>
          <p className="mt-5 text-slate-500 text-lg leading-relaxed">
            A quick two-minute taste of what every lesson feels like — for
            kids and adults alike.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">

            {!isComplete && (
              <div className="px-6 pt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    {level1.title}
                  </span>
                  <span className="text-xs font-bold text-[#E86B1C]">
                    {answeredCount}/{level1.items.length}
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#E86B1C] rounded-full"
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
            )}

            <div className="p-6">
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
                      className="!pb-8"
                    >
                      {level1.items.map((item) => (
                        <SwiperSlide key={item.id}>
                          <div className="flex flex-col items-center mb-8">
                            <div className="w-36 h-36 rounded-3xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-center mb-4">
                              <span className="text-7xl select-none" role="img" aria-label={item.english}>
                                {item.emoji}
                              </span>
                            </div>
                            <p className="text-slate-500 text-sm font-medium">What is this in Swahili?</p>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>

                    <div className="flex flex-col gap-3">
                      {currentOptions.map((opt) => (
                        <QuizOption
                          key={opt}
                          label={opt}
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
                          className="mt-5"
                        >
                          <Button variant="secondary" size="md" fullWidth onClick={handleNext}>
                            {currentIndex + 1 < level1.items.length ? 'Next word' : 'See results'}
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};