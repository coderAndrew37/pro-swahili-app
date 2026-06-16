'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import type { CarouselState, QuizStatus, GameItem } from '@/types/game';

interface CarouselQuizProps {
  items: GameItem[];
  onComplete: () => void;
}

interface QuizOptionProps {
  label: string;
  isCorrect: boolean;
  status: QuizStatus;
  onSelect: () => void;
  isDisabled: boolean;
}

const cardVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40, scale: 0.97 }),
};

const QuizOption = ({
  label,
  isCorrect,
  status,
  onSelect,
  isDisabled,
}: QuizOptionProps) => {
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

export const CarouselQuiz = ({ items, onComplete }: CarouselQuizProps) => {
  const [state, setState] = useState<CarouselState>({
    currentIndex: 0,
    answeredIds: [],
    statuses: {},
  });
  const [direction, setDirection] = useState(1);
  const [autoAdvanceTimer, setAutoAdvanceTimer] = useState<NodeJS.Timeout | null>(null);

  const currentItem = items[state.currentIndex];
  const currentStatus = state.statuses[currentItem.id] ?? 'unanswered';
  const isAnswered = currentStatus !== 'unanswered';

  // Pre‑shuffle options for each item (once)
  const [options] = useState(() => {
    return items.map((item) => {
      const correct = item.swahili;
      const others = items.filter((i) => i.id !== item.id).map((i) => i.swahili);
      return { itemId: item.id, opts: [correct, ...others].sort(() => Math.random() - 0.5) };
    });
  });

  const currentOptions = options.find((o) => o.itemId === currentItem.id)?.opts ?? [];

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
      statuses: { ...prev.statuses, [currentItem.id]: isCorrect ? 'correct' : 'incorrect' },
      answeredIds: isCorrect ? [...prev.answeredIds, currentItem.id] : prev.answeredIds,
    }));

    if (isCorrect) {
      const timer = setTimeout(() => handleNext(), 700);
      setAutoAdvanceTimer(timer);
    }
  };

  const handleNext = useCallback(() => {
    if (autoAdvanceTimer) {
      clearTimeout(autoAdvanceTimer);
      setAutoAdvanceTimer(null);
    }
    const nextIndex = state.currentIndex + 1;
    if (nextIndex >= items.length) {
      onComplete();
    } else {
      setDirection(1);
      setState((prev) => ({ ...prev, currentIndex: nextIndex }));
    }
  }, [state.currentIndex, items.length, onComplete, autoAdvanceTimer]);

  const progressPercent = (state.answeredIds.length / items.length) * 100;

  return (
    <div>
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            Quick‑Fire Quiz
          </span>
          <span className="text-sm font-bold text-[#004AAD]">
            {state.answeredIds.length}/{items.length}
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

      <AnimatePresence mode="wait">
        <motion.div
          key={currentItem.id}
          custom={direction}
          variants={cardVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Image / Emoji card */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-36 h-36 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-4 overflow-hidden">
              {currentItem.imageUrl ? (
                <Image
                  src={currentItem.imageUrl}
                  alt={currentItem.imageAlt || currentItem.english}
                  width={140}
                  height={140}
                  className="object-cover w-full h-full"
                />
              ) : (
                <span className="text-7xl select-none" role="img" aria-label={currentItem.english}>
                  {currentItem.emoji}
                </span>
              )}
            </div>
            <p className="text-slate-500 text-sm font-medium">What is this in Swahili?</p>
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
                      : state.statuses[currentItem.id] === 'incorrect' && opt !== currentItem.swahili
                      ? 'incorrect'
                      : 'unanswered'
                    : 'unanswered'
                }
                onSelect={() => handleAnswer(opt)}
                isDisabled={isAnswered}
              />
            ))}
          </div>

          {/* Next button – only for incorrect answers */}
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
                  {state.currentIndex + 1 < items.length ? 'Next word' : 'See results'}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};