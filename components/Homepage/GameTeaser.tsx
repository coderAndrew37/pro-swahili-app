'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { GAME_LEVELS, buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';
import type { CarouselState, QuizStatus } from '@/types/game';

const level1 = GAME_LEVELS[0];

const initialState: CarouselState = {
  currentIndex: 0,
  answeredIds: [],
  statuses: {},
};

const cardVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40, scale: 0.97 }),
};

const SuccessScreen = () => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.level1Complete);
  return (
    <motion.div
      key="success-screen"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center text-center py-10 px-6"
    >
      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
        className="text-7xl mb-6 select-none"
        aria-hidden="true"
      >
        🎉
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
      >
        <span className="inline-block bg-green-50 text-green-700 text-xs font-bold tracking-wide uppercase px-3 py-1.5 rounded-full border border-green-200 mb-5">
          Level 1 Complete!
        </span>
        <h3 className="text-[#0F172A] font-extrabold text-3xl leading-tight mb-3">
          Hongera! 🇰🇪
        </h3>
        <p className="text-slate-500 text-base leading-relaxed max-w-sm">
          {level1.unlockMessage}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.4 }}
        className="mt-10 flex flex-col sm:flex-row gap-4 items-center"
      >
        <Button
          as="a"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="whatsapp"
          size="lg"
          leftIcon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          }
        >
          Book a Free Lesson
        </Button>

        <Link
          href="/games?level=2"
          className="text-[#004AAD] font-semibold text-base hover:underline underline-offset-4 focus-visible:outline-none focus-visible:underline"
        >
          Try Level 2 instead →
        </Link>
      </motion.div>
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
    : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#004AAD] hover:bg-blue-50/50';

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.02 } : {}}
      whileTap={!isDisabled ? { scale: 0.97 } : {}}
      className={`w-full py-4 px-6 rounded-2xl border-2 font-semibold text-base text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD] disabled:cursor-not-allowed ${colorClass}`}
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
  const [state, setState] = useState<CarouselState>(initialState);
  const [direction, setDirection] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const [autoAdvanceTimer, setAutoAdvanceTimer] = useState<NodeJS.Timeout | null>(null);
  
  // Safe layout-ready options array tracking to completely prevent hydration text divergence
  const [options, setOptions] = useState<{ itemId: string; opts: string[] }[]>([]);

  const currentItem = level1.items[state.currentIndex];
  const currentStatus = state.statuses[currentItem.id] ?? 'unanswered';
  const isAnswered = currentStatus !== 'unanswered';

  // Safely execute shuffling rules on mount client-side exclusively
  useEffect(() => {
    const shuffled = level1.items.map((item) => {
      const correct = item.swahili;
      const others = level1.items
        .filter((i) => i.id !== item.id)
        .map((i) => i.swahili);
      return { 
        itemId: item.id, 
        opts: [correct, ...others].sort(() => Math.random() - 0.5) 
      };
    });
    setOptions(shuffled);
  }, []);

  // Fallback gracefully on pre-hydration passes to match the initial base layout perfectly
  const currentOptions = options.find((o) => o.itemId === currentItem.id)?.opts ?? [
    currentItem.swahili,
    ...level1.items.filter((i) => i.id !== currentItem.id).map((i) => i.swahili)
  ];

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
    };
  }, [autoAdvanceTimer]);

  const handleAnswer = (selected: string) => {
    if (isAnswered) return;
    const isCorrect = selected === currentItem.swahili;

    setState((prev) => ({
      ...prev,
      statuses: {
        ...prev.statuses,
        [currentItem.id]: isCorrect ? 'correct' : 'incorrect',
      },
      answeredIds: isCorrect
        ? [...prev.answeredIds, currentItem.id]
        : prev.answeredIds,
    }));

    // If correct, schedule auto‑advance
    if (isCorrect) {
      const timer = setTimeout(() => {
        handleNext();
      }, 700);
      setAutoAdvanceTimer(timer);
    }
  };

  const handleNext = useCallback(() => {
    // Clear any pending timer
    if (autoAdvanceTimer) {
      clearTimeout(autoAdvanceTimer);
      setAutoAdvanceTimer(null);
    }

    const nextIndex = state.currentIndex + 1;
    if (nextIndex >= level1.items.length) {
      setIsComplete(true);
    } else {
      setDirection(1);
      setState((prev) => ({ ...prev, currentIndex: nextIndex }));
    }
  }, [state.currentIndex, autoAdvanceTimer]);

  const progressPercent = (state.answeredIds.length / level1.items.length) * 100;

  return (
    <section id="game" className="bg-white py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#004AAD] font-semibold text-sm tracking-widest uppercase mb-4"
          >
            Try before you commit
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-[#0F172A] font-extrabold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
          >
            TEST YOUR
            <br />
            <span className="text-[#004AAD]">SWAHILI NOW</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="mt-5 text-slate-500 text-lg leading-relaxed"
          >
            Three quick rounds. Spot the right Swahili word. See if you are a
            natural.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="max-w-lg mx-auto"
        >
          <div className="bg-[#F8FAFC] rounded-3xl border border-slate-200 overflow-hidden">
            {/* Progress bar */}
            {!isComplete && (
              <div className="px-6 pt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    {level1.title}
                  </span>
                  <span className="text-xs font-bold text-[#004AAD]">
                    {state.answeredIds.length}/{level1.items.length}
                  </span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#004AAD] rounded-full"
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
                  <motion.div
                    key={currentItem.id}
                    custom={direction}
                    variants={cardVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Emoji card */}
                    <div className="flex flex-col items-center mb-8">
                      <div className="w-36 h-36 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-4">
                        <span
                          className="text-7xl select-none"
                          role="img"
                          aria-label={currentItem.english}
                        >
                          {currentItem.emoji}
                        </span>
                      </div>
                      <p className="text-slate-500 text-sm font-medium">
                        What is this in Swahili?
                      </p>
                    </div>

                    {/* Options */}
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
                                : state.statuses[currentItem.id] === 'incorrect' &&
                                  opt !== currentItem.swahili
                                ? 'incorrect'
                                : 'unanswered'
                              : 'unanswered'
                          }
                          onSelect={() => handleAnswer(opt)}
                          isDisabled={isAnswered}
                        />
                      ))}
                    </div>

                    {/* Next button */}
                    <AnimatePresence>
                      {isAnswered && currentStatus === 'incorrect' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-5"
                        >
                          <Button
                            variant="secondary"
                            size="md"
                            fullWidth
                            onClick={handleNext}
                            rightIcon={
                              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            }
                          >
                            {state.currentIndex + 1 < level1.items.length
                              ? 'Next word'
                              : 'See results'}
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>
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