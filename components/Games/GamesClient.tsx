// components/Games/GamesClient.tsx
'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper';
import 'swiper/css';
import {
  buildWhatsAppUrl,
  GAME_LEVELS,
  PHONE_KE,
  WHATSAPP_MESSAGES,
} from '@/constants/gameData';
import type { QuizStatus } from '@/types/game';

/* ── Helpers ────────────────────────────────────────────────────── */

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(levelItems: typeof GAME_LEVELS[number]['items']) {
  return levelItems.map((item) => {
    const distractors = shuffle(
      levelItems.filter((o) => o.id !== item.id)
    )
      .slice(0, 3)
      .map((o) => o.swahili);
    return { itemId: item.id, opts: shuffle([item.swahili, ...distractors]) };
  });
}

function getLevelIndex(param: string | null): number {
  if (!param) return 0;
  const n = parseInt(param, 10);
  if (Number.isNaN(n)) return 0;
  return Math.min(Math.max(n - 1, 0), GAME_LEVELS.length - 1);
}

function getStars(correct: number, total: number): 0 | 1 | 2 | 3 {
  if (total === 0) return 0;
  const pct = correct / total;
  if (pct === 1) return 3;
  if (pct >= 0.75) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

/* ── Icons (SVG only, no external deps) ─────────────────────────── */

const FlameIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2c-1.5 2.5-2.5 5-1 7.5-2.5-.5-3.5-3-3-6C5 5.5 3 9 4 13c1 5 5 8 9 8s8-3 9-8c1-4-1.5-8-4.5-11-1 3-3 5-5.5 4.5C14 4.5 13.5 2.5 12 2z" />
  </svg>
);

const StarIcon = ({
  filled,
  size = 20,
}: {
  filled: boolean;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill={filled ? '#E86B1C' : 'none'}
    stroke={filled ? '#E86B1C' : '#475569'}
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <path d="M10 1.5l2.5 5.1 5.6.8-4.1 4 1 5.6L10 14.2l-5 2.8 1-5.6-4-4 5.5-.8L10 1.5z" />
  </svg>
);

const TrophyIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M16 8h16v16a8 8 0 01-16 0V8z" fill="#E86B1C" opacity="0.9" />
    <path d="M16 13H8v5a8 8 0 008 8M32 13h8v5a8 8 0 01-8 8" stroke="#E86B1C" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M24 32v8M17 44h14" stroke="#E86B1C" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="24" cy="19" r="3" fill="white" opacity="0.4" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* ── Level card ─────────────────────────────────────────────────── */

interface LevelCardProps {
  index: number;
  title: string;
  wordCount: number;
  isActive: boolean;
  starsEarned: 0 | 1 | 2 | 3;
  isCompleted: boolean;
  onClick: () => void;
}

const LevelCard = ({
  index,
  title,
  wordCount,
  isActive,
  starsEarned,
  isCompleted,
  onClick,
}: LevelCardProps) => (
  <button
    type="button"
    onClick={onClick}
    className={`relative flex-shrink-0 w-44 lg:w-full text-left rounded-2xl border-2 px-5 py-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] ${
      isActive
        ? 'border-[#E86B1C] bg-[#0A1628] shadow-lg shadow-orange-900/20'
        : 'border-slate-200 bg-white hover:border-[#E86B1C]/50 hover:shadow-md'
    }`}
  >
    {/* Completed checkmark badge */}
    {isCompleted && (
      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shadow-md">
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
          <path
            d="M2 5.5l2.5 2.5 4.5-4.5"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    )}

    <p
      className={`font-bold text-xs tracking-widest uppercase mb-1.5 ${
        isActive ? 'text-[#E86B1C]' : 'text-slate-400'
      }`}
    >
      Level {index + 1}
    </p>
    <p
      className={`font-extrabold text-sm leading-snug mb-2 ${
        isActive ? 'text-white' : 'text-[#0A1628]'
      }`}
    >
      {title}
    </p>
    <p className="text-slate-400 text-xs mb-3">{wordCount} words</p>

    {/* Stars earned or progress bar */}
    {isCompleted ? (
      <div className="flex gap-0.5">
        {[1, 2, 3].map((s) => (
          <StarIcon key={s} filled={starsEarned >= s} size={14} />
        ))}
      </div>
    ) : (
      <div
        className={`h-1 w-8 rounded-full transition-colors ${
          isActive ? 'bg-[#E86B1C]' : 'bg-slate-200'
        }`}
      />
    )}
  </button>
);

/* ── Streak badge ───────────────────────────────────────────────── */

const StreakBadge = ({ streak }: { streak: number }) => {
  const isOnFire = streak >= 5;
  const isHot = streak >= 3;

  return (
    <motion.div
      key={streak}
      initial={{ scale: 0.6, opacity: 0, y: -4 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 22 }}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border ${
        isOnFire
          ? 'bg-red-500/20 text-red-300 border-red-500/30'
          : isHot
          ? 'bg-orange-500/20 text-orange-300 border-orange-500/30'
          : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
      }`}
    >
      <FlameIcon
        className={
          isOnFire ? 'text-red-400' : isHot ? 'text-orange-400' : 'text-amber-400'
        }
      />
      {streak}
    </motion.div>
  );
};

/* ── Dot progress ───────────────────────────────────────────────── */

interface ProgressDotsProps {
  total: number;
  statuses: Record<string, QuizStatus>;
  itemIds: string[];
  currentIndex: number;
}

const ProgressDots = ({
  total,
  statuses,
  itemIds,
  currentIndex,
}: ProgressDotsProps) => (
  <div
    className="flex items-center gap-1.5 flex-wrap justify-center"
    role="progressbar"
    aria-label={`Question ${currentIndex + 1} of ${total}`}
    aria-valuenow={currentIndex + 1}
    aria-valuemin={1}
    aria-valuemax={total}
  >
    {Array.from({ length: total }).map((_, i) => {
      const status = statuses[itemIds[i]] ?? 'unanswered';
      const isCurrent = i === currentIndex;

      let dotClass = 'bg-white/10 w-2';
      if (status === 'correct') dotClass = 'bg-green-400 w-5';
      else if (status === 'incorrect') dotClass = 'bg-red-400 w-5';
      else if (isCurrent) dotClass = 'bg-[#E86B1C] w-5';

      return (
        <motion.div
          key={i}
          layout
          className={`h-1.5 rounded-full transition-all duration-300 ${dotClass}`}
        />
      );
    })}
  </div>
);

/* ── Combo popup ────────────────────────────────────────────────── */

const COMBO_MESSAGES: Record<number, string> = {
  3: '3 in a row!',
  4: '4 streak!',
  5: 'On fire!',
  6: 'Unstoppable!',
  7: 'Incredible!',
  8: 'Legendary!',
};

const ComboPopup = ({ streak }: { streak: number }) => {
  const msg = COMBO_MESSAGES[streak] ?? `${streak} streak!`;
  return (
    <motion.div
      initial={{ opacity: 0, y: -16, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 500, damping: 24 }}
      className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
    >
      <div className="bg-[#E86B1C] text-white font-extrabold text-sm px-5 py-2.5 rounded-full shadow-xl shadow-orange-900/40 flex items-center gap-2 whitespace-nowrap">
        <FlameIcon className="text-yellow-200" />
        {msg}
      </div>
    </motion.div>
  );
};

/* ── Answer button ──────────────────────────────────────────────── */

interface AnswerButtonProps {
  label: string;
  keyHint: string;
  isCorrect: boolean;
  questionStatus: QuizStatus;
  isSelectedWrong: boolean;
  onSelect: () => void;
}

const AnswerButton = ({
  label,
  keyHint,
  isCorrect,
  questionStatus,
  isSelectedWrong,
  onSelect,
}: AnswerButtonProps) => {
  const isAnswered = questionStatus !== 'unanswered';

  let containerClass =
    'bg-white/5 border-white/15 text-white hover:bg-white/10 hover:border-[#E86B1C]/50';
  let badgeClass = 'border-white/20 text-white/40';
  let badgeContent: React.ReactNode = keyHint;

  if (isAnswered) {
    if (isCorrect) {
      containerClass = 'bg-green-500/15 border-green-500/60 text-green-300';
      badgeClass = 'border-green-500/60 text-green-400 bg-green-500/10';
      badgeContent = (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M2 5l2.5 2.5 3.5-3.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    } else if (isSelectedWrong) {
      containerClass = 'bg-red-500/15 border-red-500/60 text-red-300';
      badgeClass = 'border-red-500/60 text-red-400 bg-red-500/10';
      badgeContent = (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M3 3l4 4M7 3l-4 4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    } else {
      containerClass = 'bg-white/2 border-white/8 text-white/20 cursor-not-allowed';
      badgeClass = 'border-white/10 text-white/15';
    }
  }

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      disabled={isAnswered}
      whileHover={!isAnswered ? { scale: 1.02, y: -1 } : {}}
      whileTap={!isAnswered ? { scale: 0.97 } : {}}
      animate={
        isAnswered && isCorrect
          ? { scale: [1, 1.04, 1] }
          : isAnswered && isSelectedWrong
          ? { x: [0, -6, 6, -4, 4, 0] }
          : {}
      }
      transition={{ duration: 0.3 }}
      className={`flex items-center gap-3 border-2 rounded-2xl px-4 py-3.5 font-bold text-sm transition-colors duration-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] disabled:cursor-default w-full ${containerClass}`}
    >
      <span
        className={`flex-shrink-0 w-6 h-6 rounded-lg border flex items-center justify-center text-xs font-extrabold transition-colors ${badgeClass}`}
      >
        {badgeContent}
      </span>
      <span className="flex-1 leading-snug">{label}</span>
    </motion.button>
  );
};

/* ── Success screen ─────────────────────────────────────────────── */

interface SuccessScreenProps {
  levelIndex: number;
  score: number;
  correctCount: number;
  totalItems: number;
  bestStreak: number;
  hasNextLevel: boolean;
  onNextLevel: () => void;
  onReplay: () => void;
}

const SuccessScreen = ({
  levelIndex,
  score,
  correctCount,
  totalItems,
  bestStreak,
  hasNextLevel,
  onNextLevel,
  onReplay,
}: SuccessScreenProps) => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.level1Complete);
  const stars = getStars(correctCount, totalItems);
  const pct = Math.round((correctCount / totalItems) * 100);

  const starMessage =
    stars === 3
      ? 'Perfect — you nailed every word!'
      : stars === 2
      ? 'Great effort — almost perfect.'
      : stars === 1
      ? 'Good start — try again for more stars.'
      : 'Keep practising — you\'ll get there.';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-4"
    >
      {/* Trophy */}
      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.05 }}
        className="flex justify-center mb-5"
      >
        <TrophyIcon />
      </motion.div>

      {/* Stars */}
      <div className="flex justify-center gap-3 mb-4">
        {[1, 2, 3].map((s, i) => (
          <motion.div
            key={s}
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: 'spring',
              stiffness: 400,
              damping: 16,
              delay: 0.2 + i * 0.1,
            }}
          >
            <StarIcon filled={stars >= s} size={28} />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-white font-extrabold text-xl mb-1">
          Hongera! Level {levelIndex + 1} complete.
        </p>
        <p className="text-white/40 text-sm mb-7">{starMessage}</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-3 gap-2 mb-7"
      >
        {[
          { label: 'Score', value: score.toLocaleString() },
          { label: 'Accuracy', value: `${pct}%` },
          { label: 'Best run', value: `${bestStreak}×` },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white/5 border border-white/10 rounded-xl py-3 px-2"
          >
            <p className="text-[#E86B1C] font-extrabold text-xl leading-none mb-1">
              {stat.value}
            </p>
            <p className="text-white/30 text-xs">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col gap-3"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-sm px-6 py-4 rounded-xl transition-colors"
        >
          <WhatsAppIcon />
          Book a Lesson with Divinar
        </a>

        {hasNextLevel ? (
          <button
            type="button"
            onClick={onNextLevel}
            className="w-full inline-flex items-center justify-center gap-2 border-2 border-white/15 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl hover:bg-white/8 hover:border-white/30 transition-colors"
          >
            Next Level
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 7h8M7 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {}}
            className="w-full inline-flex items-center justify-center border-2 border-white/15 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl cursor-default"
          >
            All Levels Done!
          </button>
        )}

        <button
          type="button"
          onClick={onReplay}
          className="text-white/25 hover:text-white/60 text-sm font-medium underline underline-offset-4 transition-colors"
        >
          Play Level {levelIndex + 1} again
        </button>
      </motion.div>
    </motion.div>
  );
};

/* ── Main component ─────────────────────────────────────────────── */

export default function GamesClient() {
  const searchParams = useSearchParams();
  const initialLevelIndex = useMemo(
    () => getLevelIndex(searchParams.get('level')),
    [searchParams]
  );

  /* ── State ── */
  const [activeLevelIndex, setActiveLevelIndex] = useState(initialLevelIndex);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [statuses, setStatuses] = useState<Record<string, QuizStatus>>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [completedLevels, setCompletedLevels] = useState<Set<number>>(new Set());
  const [levelStars, setLevelStars] = useState<Record<number, 0 | 1 | 2 | 3>>({});
  const [options, setOptions] = useState<{ itemId: string; opts: string[] }[]>(
    () => buildOptions(GAME_LEVELS[initialLevelIndex].items)
  );
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [showCombo, setShowCombo] = useState(false);
  const [comboStreak, setComboStreak] = useState(0);

  /* ── Refs ── */
  const swiperRef = useRef<SwiperClass | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const comboTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);

  /* ── Derived ── */
  const activeLevel = GAME_LEVELS[activeLevelIndex];
  const currentItem = activeLevel.items[currentIndex];
  const currentStatus: QuizStatus = statuses[currentItem?.id] ?? 'unanswered';
  const currentOptions = useMemo(
    () => options.find((o) => o.itemId === currentItem?.id)?.opts ?? [],
    [options, currentItem]
  );
  const hasNextLevel = activeLevelIndex < GAME_LEVELS.length - 1;

  /* ── Reset on level change ── */
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    if (comboTimerRef.current) clearTimeout(comboTimerRef.current);
    setCurrentIndex(0);
    setStatuses({});
    setSelectedOption(null);
    setIsComplete(false);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setShowCombo(false);
    setOptions(buildOptions(GAME_LEVELS[activeLevelIndex].items));
    swiperRef.current?.slideTo(0, 0);
  }, [activeLevelIndex]);

  /* ── Update stars on completion ── */
  useEffect(() => {
    if (!isComplete) return;
    const earned = getStars(correctCount, activeLevel.items.length);
    setCompletedLevels((prev) => new Set(prev).add(activeLevelIndex));
    setLevelStars((prev) => ({
      ...prev,
      [activeLevelIndex]: Math.max(
        prev[activeLevelIndex] ?? 0,
        earned
      ) as 0 | 1 | 2 | 3,
    }));
  }, [isComplete, correctCount, activeLevel.items.length, activeLevelIndex]);

  /* ── Cleanup ── */
  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (comboTimerRef.current) clearTimeout(comboTimerRef.current);
    },
    []
  );

  /* ── Handlers ── */
  const handleNext = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const next = currentIndex + 1;
    if (next >= activeLevel.items.length) {
      setIsComplete(true);
    } else {
      setCurrentIndex(next);
      setSelectedOption(null);
      swiperRef.current?.slideTo(next);
    }
  }, [currentIndex, activeLevel.items.length]);

  const handleAnswer = useCallback(
    (selected: string) => {
      if (!currentItem || currentStatus !== 'unanswered') return;
      const isCorrect = selected === currentItem.swahili;

      setSelectedOption(selected);
      setStatuses((prev) => ({
        ...prev,
        [currentItem.id]: isCorrect ? 'correct' : 'incorrect',
      }));

      if (isCorrect) {
        const newStreak = streak + 1;
        const newBest = Math.max(bestStreak, newStreak);
        const streakBonus = newStreak > 1 ? (newStreak - 1) * 25 : 0;

        setStreak(newStreak);
        setBestStreak(newBest);
        setScore((prev) => prev + 100 + streakBonus);
        setCorrectCount((prev) => prev + 1);

        if (newStreak >= 3) {
          setComboStreak(newStreak);
          setShowCombo(true);
          if (comboTimerRef.current) clearTimeout(comboTimerRef.current);
          comboTimerRef.current = setTimeout(
            () => setShowCombo(false),
            1600
          );
        }
        timerRef.current = setTimeout(handleNext, 700);
      } else {
        setStreak(0);
      }
    },
    [currentItem, currentStatus, streak, bestStreak, handleNext]
  );

  const handleReplay = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrentIndex(0);
    setStatuses({});
    setSelectedOption(null);
    setIsComplete(false);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setShowCombo(false);
    setOptions(buildOptions(activeLevel.items));
    swiperRef.current?.slideTo(0, 0);
  }, [activeLevel.items]);

  /* ── Keyboard ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isComplete) return;
      if (currentStatus !== 'unanswered') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNext();
        }
        return;
      }
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx !== -1 && currentOptions[idx]) {
        handleAnswer(currentOptions[idx]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentStatus, currentOptions, handleAnswer, handleNext, isComplete]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen">

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative bg-[#0A1628] pt-20 pb-14 px-6 overflow-hidden">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />
        {/* Radial glow */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 100%, #E86B1C, transparent)',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-5 justify-center">
            <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
            <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
              Free Swahili Quiz
            </span>
          </div>
          <h1
            className="text-white font-extrabold leading-tight tracking-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            HOW MUCH SWAHILI
            <br />
            <span className="text-[#E86B1C]">DO YOU KNOW?</span>
          </h1>
          <p className="text-slate-400 text-base lg:text-lg max-w-md mx-auto">
            Pick a level and find out. Free to play — no sign-up needed.
          </p>
        </div>
      </section>

      {/* ── MAIN LAYOUT ───────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* ── Level selector — sticky sidebar ── */}
          <div className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-24">
            <p className="text-[#0A1628] font-extrabold text-xs tracking-widest uppercase mb-4 px-1">
              Choose Level
            </p>

            {/* Mobile: horizontal scroll | Desktop: vertical stack */}
            <div className="flex gap-3 overflow-x-auto pb-2 snap-x lg:flex-col lg:overflow-visible lg:pb-0">
              {GAME_LEVELS.map((level, index) => (
                <div key={level.id} className="snap-start">
                  <LevelCard
                    index={index}
                    title={level.title}
                    wordCount={level.items.length}
                    isActive={index === activeLevelIndex}
                    starsEarned={levelStars[index] ?? 0}
                    isCompleted={completedLevels.has(index)}
                    onClick={() => setActiveLevelIndex(index)}
                  />
                </div>
              ))}
            </div>

            {/* Keyboard shortcuts — desktop only */}
            <div className="hidden lg:block mt-6 bg-white border border-slate-200 rounded-2xl p-4">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wide mb-3">
                Keyboard shortcuts
              </p>
              <div className="flex flex-col gap-2">
                {[
                  ['1 – 4', 'Select answer'],
                  ['Enter', 'Next word'],
                ].map(([key, label]) => (
                  <div key={key} className="flex items-center gap-2.5">
                    <kbd className="bg-[#F8FAFC] border border-slate-200 rounded-lg px-2 py-1 text-xs font-mono text-[#0A1628] font-bold">
                      {key}
                    </kbd>
                    <span className="text-slate-400 text-xs">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Game card ── */}
          <div className="flex-1 min-w-0">
            <div className="max-w-lg mx-auto">
              {/* Dark game card */}
              <div className="bg-[#0A1628] rounded-3xl shadow-2xl shadow-[#0A1628]/40 overflow-hidden ring-1 ring-white/[0.06]">

                <AnimatePresence mode="wait">
                  {isComplete ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35 }}
                      className="px-6 py-8"
                    >
                      <SuccessScreen
                        levelIndex={activeLevelIndex}
                        score={score}
                        correctCount={correctCount}
                        totalItems={activeLevel.items.length}
                        bestStreak={bestStreak}
                        hasNextLevel={hasNextLevel}
                        onNextLevel={() =>
                          setActiveLevelIndex(activeLevelIndex + 1)
                        }
                        onReplay={handleReplay}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`level-${activeLevelIndex}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {/* Score + Streak header */}
                      <div className="flex items-center justify-between px-6 pt-6 pb-4">
                        <div>
                          <p className="text-white/30 text-xs font-semibold uppercase tracking-wider mb-0.5">
                            Score
                          </p>
                          <AnimatePresence mode="wait">
                            <motion.p
                              key={score}
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.2 }}
                              className="text-white font-extrabold text-2xl tabular-nums leading-none"
                            >
                              {score.toLocaleString()}
                            </motion.p>
                          </AnimatePresence>
                        </div>
                        <AnimatePresence mode="wait">
                          {streak > 0 && (
                            <StreakBadge key={`streak-${streak}`} streak={streak} />
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Dot progress */}
                      <div className="px-6 pb-5">
                        <ProgressDots
                          total={activeLevel.items.length}
                          statuses={statuses}
                          itemIds={activeLevel.items.map((i) => i.id)}
                          currentIndex={currentIndex}
                        />
                      </div>

                      {/* Quiz area */}
                      <div className="relative px-6 pb-6">
                        {/* Combo popup */}
                        <AnimatePresence>
                          {showCombo && (
                            <ComboPopup
                              key={`combo-${comboStreak}`}
                              streak={comboStreak}
                            />
                          )}
                        </AnimatePresence>

                        {/* Emoji card — Swiper controlled by ref */}
                        <Swiper
                          onSwiper={(s) => {
                            swiperRef.current = s;
                          }}
                          allowTouchMove={false}
                          spaceBetween={0}
                          className="mb-5"
                        >
                          {activeLevel.items.map((item) => {
                            const itemStatus: QuizStatus =
                              statuses[item.id] ?? 'unanswered';
                            const isCurrent = item.id === currentItem?.id;

                            return (
                              <SwiperSlide key={item.id}>
                                <div
                                  className={`rounded-2xl border flex flex-col items-center justify-center py-10 transition-colors duration-300 ${
                                    isCurrent && itemStatus === 'correct'
                                      ? 'border-green-500/40 bg-green-500/8'
                                      : isCurrent && itemStatus === 'incorrect'
                                      ? 'border-red-500/40 bg-red-500/8'
                                      : 'border-white/8 bg-white/3'
                                  }`}
                                >
                                  <motion.span
                                    animate={
                                      isCurrent && itemStatus === 'correct'
                                        ? {
                                            scale: [1, 1.2, 0.95, 1.1, 1],
                                            rotate: [0, -5, 5, -3, 0],
                                          }
                                        : isCurrent && itemStatus === 'incorrect'
                                        ? { x: [0, -8, 8, -5, 5, -3, 3, 0] }
                                        : {}
                                    }
                                    transition={{ duration: 0.4 }}
                                    className="text-7xl lg:text-8xl mb-4 select-none block"
                                    role="img"
                                    aria-label={item.english}
                                  >
                                    {item.emoji}
                                  </motion.span>
                                  <p className="text-white/30 text-sm font-medium">
                                    What is this in Swahili?
                                  </p>

                                  {/* Reveal correct/wrong below emoji */}
                                  <AnimatePresence>
                                    {isCurrent && itemStatus === 'correct' && (
                                      <motion.p
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-green-400 font-extrabold text-lg mt-3"
                                      >
                                        {item.swahili}
                                      </motion.p>
                                    )}
                                    {isCurrent && itemStatus === 'incorrect' && (
                                      <motion.p
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-white/40 text-sm mt-3"
                                      >
                                        Answer:{' '}
                                        <span className="text-white font-extrabold">
                                          {item.swahili}
                                        </span>
                                      </motion.p>
                                    )}
                                  </AnimatePresence>
                                </div>
                              </SwiperSlide>
                            );
                          })}
                        </Swiper>

                        {/* Answer options — 2×2 grid */}
                        <div className="grid grid-cols-2 gap-2.5 mb-4">
                          {currentOptions.map((opt, i) => (
                            <AnswerButton
                              key={`${currentItem?.id}-${opt}`}
                              label={opt}
                              keyHint={String(i + 1)}
                              isCorrect={opt === currentItem?.swahili}
                              questionStatus={currentStatus}
                              isSelectedWrong={
                                currentStatus === 'incorrect' &&
                                opt === selectedOption
                              }
                              onSelect={() => handleAnswer(opt)}
                            />
                          ))}
                        </div>

                        {/* Next word — only on wrong answer */}
                        <AnimatePresence>
                          {currentStatus === 'incorrect' && (
                            <motion.button
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 4 }}
                              type="button"
                              onClick={handleNext}
                              className="w-full border-2 border-white/15 text-white font-extrabold text-sm rounded-xl px-6 py-3.5 hover:bg-white/8 hover:border-white/30 transition-colors"
                            >
                              Next Word →
                            </motion.button>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Below-card info */}
              {!isComplete && (
                <div className="mt-3 flex items-center justify-between px-1">
                  <p className="text-slate-400 text-xs">
                    Question {currentIndex + 1} of {activeLevel.items.length}
                  </p>
                  <p className="text-slate-400 text-xs">{activeLevel.title}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY PLAY STRIP ────────────────────────────────────── */}
      <section className="bg-[#0A1628] py-16 px-6">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-8">
          {[
            {
              title: 'Real Swahili',
              body: 'The words in these games are what Divinar actually teaches — not tourist-phrase lists.',
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E86B1C"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              ),
            },
            {
              title: 'Streak System',
              body: 'Build a streak for bonus points. Get 3 correct in a row and the combo kicks in.',
              icon: (
                <FlameIcon className="text-[#E86B1C] w-5 h-5" />
              ),
            },
            {
              title: 'No Sign-Up',
              body: 'Free to play. No account, no email, no tracking — just pick a level and start.',
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E86B1C"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 12l2 2 4-4" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
              ),
            },
          ].map((feature) => (
            <div key={feature.title} className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <p className="text-white font-extrabold text-base mb-1">
                  {feature.title}
                </p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ENROLMENT CTA ─────────────────────────────────────── */}
      <section className="relative py-28 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/coach-poster.jpg"
            alt="Divinar Nyangarisa, Swahili tutor"
            fill
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#0A1628]/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/90 via-[#0A1628]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl">
            <h2
              className="text-white font-extrabold leading-tight tracking-tight mb-5"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
            >
              ENJOYED THE QUIZ?
              <br />
              <span className="text-[#E86B1C]">IMAGINE A FULL LESSON.</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl">
              The game gives you a taste. A live session with Divinar gives
              you real Swahili — vocabulary, pronunciation, and conversation
              built around your actual goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-base px-8 py-4 rounded-xl transition-colors"
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
              <div className="flex flex-col gap-1.5 justify-center">
                <a
                  href={`tel:${PHONE_KE.replace(/\s/g, '')}`}
                  className="text-slate-300 hover:text-white font-semibold text-base underline underline-offset-4 transition-colors"
                >
                  {PHONE_KE}
                </a>
              
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap gap-6">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                See pricing
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                How lessons work
              </Link>
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E86B1C] to-transparent opacity-30"
          aria-hidden="true"
        />
      </section>
    </div>
  );
}