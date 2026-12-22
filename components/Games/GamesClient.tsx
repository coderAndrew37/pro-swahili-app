"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Swiper as SwiperClass } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { StarRating } from "@/components/ui/StarRating";
import { ArrowRight, Check, WhatsApp } from "@/components/ui/Icons";

import { GAME_LEVELS } from "@/constants/gameData";
import {
  buildWhatsAppUrl,
  PHONE_KE,
  WHATSAPP_MESSAGES,
} from "@/lib/constants/site";
import { buildOptions, getStars } from "@/lib/quiz";
import type { QuizStatus } from "@/types/game";

/* ── Local icons (only used in this file) ────────────────────── */

const Flame = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2c-1.5 2.5-2.5 5-1 7.5-2.5-.5-3.5-3-3-6C5 5.5 3 9 4 13c1 5 5 8 9 8s8-3 9-8c1-4-1.5-8-4.5-11-1 3-3 5-5.5 4.5C14 4.5 13.5 2.5 12 2z" />
  </svg>
);

const Trophy = () => (
  <svg
    width="44"
    height="44"
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
  >
    <path d="M16 8h16v16a8 8 0 01-16 0V8z" fill="rgb(var(--accent))" />
    <path
      d="M16 13H8v5a8 8 0 008 8M32 13h8v5a8 8 0 01-8 8"
      stroke="rgb(var(--accent))"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M24 32v8M17 44h14"
      stroke="rgb(var(--accent))"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

/* ── Helpers ─────────────────────────────────────────────────── */

function getLevelIndex(param: string | null): number {
  if (!param) return 0;
  const n = parseInt(param, 10);
  if (Number.isNaN(n)) return 0;
  return Math.min(Math.max(n - 1, 0), GAME_LEVELS.length - 1);
}

/* ── Level card ──────────────────────────────────────────────── */

interface LevelCardProps {
  index: number;
  title: string;
  wordCount: number;
  active: boolean;
  stars: 0 | 1 | 2 | 3;
  completed: boolean;
  onClick: () => void;
}

const LevelCard = ({
  index,
  title,
  wordCount,
  active,
  stars,
  completed,
  onClick,
}: LevelCardProps) => (
  <button
    type="button"
    onClick={onClick}
    className={`relative flex-shrink-0 w-44 lg:w-full text-left rounded-2xl border-2 px-4 py-3.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
      active
        ? "border-accent bg-accent-soft"
        : "border-border bg-card hover:border-accent/40"
    }`}
  >
    {completed && (
      <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white">
        <Check width={10} height={10} />
      </span>
    )}

    <p
      className={`font-sans font-bold text-[10px] tracking-widest uppercase mb-1 ${
        active ? "text-accent" : "text-muted"
      }`}
    >
      Level {index + 1}
    </p>
    <p className="font-sans font-extrabold text-sm leading-snug mb-1 text-ink">
      {title}
    </p>
    <p className="text-muted text-[11px] mb-2.5">{wordCount} words</p>

    {completed ? (
      <div className="flex gap-0.5">
        {[1, 2, 3].map((s) => (
          <StarSmall key={s} filled={stars >= s} />
        ))}
      </div>
    ) : (
      <div
        className={`h-1 w-7 rounded-full ${active ? "bg-accent" : "bg-border"}`}
      />
    )}
  </button>
);

const StarSmall = ({ filled }: { filled: boolean }) => (
  <svg
    width={13}
    height={13}
    viewBox="0 0 20 20"
    fill={filled ? "rgb(var(--star))" : "none"}
    stroke={filled ? "rgb(var(--star))" : "rgb(var(--border))"}
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <path d="M10 1.5l2.5 5.1 5.6.8-4.1 4 1 5.6L10 14.2l-5 2.8 1-5.6-4-4 5.5-.8L10 1.5z" />
  </svg>
);

/* ── Streak badge ────────────────────────────────────────────── */

const StreakBadge = ({ streak }: { streak: number }) => (
  <motion.div
    key={streak}
    initial={{ scale: 0.6, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ type: "spring", stiffness: 500, damping: 22 }}
    className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-sans font-bold bg-accent-soft text-accent"
  >
    <Flame className="w-3.5 h-3.5" />
    {streak}
  </motion.div>
);

/* ── Progress dots ───────────────────────────────────────────── */

const ProgressDots = ({
  total,
  statuses,
  itemIds,
  currentIndex,
}: {
  total: number;
  statuses: Record<string, QuizStatus>;
  itemIds: string[];
  currentIndex: number;
}) => (
  <div
    className="flex items-center gap-1.5 justify-center"
    role="progressbar"
    aria-label={`Question ${currentIndex + 1} of ${total}`}
    aria-valuenow={currentIndex + 1}
    aria-valuemin={1}
    aria-valuemax={total}
  >
    {Array.from({ length: total }).map((_, i) => {
      const s = statuses[itemIds[i]] ?? "unanswered";
      const current = i === currentIndex;
      const cls =
        s === "correct"
          ? "bg-green-500 w-5"
          : s === "incorrect"
            ? "bg-red-500 w-5"
            : current
              ? "bg-accent w-5"
              : "bg-border w-2";
      return (
        <div
          key={i}
          className={`h-1.5 rounded-full transition-all duration-300 ${cls}`}
        />
      );
    })}
  </div>
);

/* ── Combo popup ─────────────────────────────────────────────── */

const COMBO_MESSAGES: Record<number, string> = {
  3: "3 in a row!",
  4: "4 streak!",
  5: "On fire!",
  6: "Unstoppable!",
  7: "Incredible!",
  8: "Legendary!",
};

const ComboPopup = ({ streak }: { streak: number }) => (
  <motion.div
    initial={{ opacity: 0, y: -16, scale: 0.85 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ type: "spring", stiffness: 500, damping: 24 }}
    className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
  >
    <div className="bg-accent text-white font-sans font-bold text-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
      <Flame className="w-4 h-4" />
      {COMBO_MESSAGES[streak] ?? `${streak} streak!`}
    </div>
  </motion.div>
);

/* ── Answer button ───────────────────────────────────────────── */

const AnswerButton = ({
  label,
  keyHint,
  isCorrect,
  status,
  selectedWrong,
  onSelect,
}: {
  label: string;
  keyHint: string;
  isCorrect: boolean;
  status: QuizStatus;
  selectedWrong: boolean;
  onSelect: () => void;
}) => {
  const answered = status !== "unanswered";
  let cls = "bg-card border-border text-ink hover:border-accent";
  let badge = "bg-surface text-muted";

  if (answered) {
    if (isCorrect) {
      cls =
        "bg-green-500/10 border-green-500 text-green-700 dark:text-green-400";
      badge = "bg-green-500 text-white";
    } else if (selectedWrong) {
      cls = "bg-red-500/10 border-red-500 text-red-700 dark:text-red-400";
      badge = "bg-red-500 text-white";
    } else {
      cls = "bg-surface border-border text-muted opacity-50";
    }
  }

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      disabled={answered}
      whileHover={!answered ? { y: -1 } : {}}
      whileTap={!answered ? { scale: 0.98 } : {}}
      className={`flex items-center gap-2.5 border-2 rounded-xl px-3.5 py-3 font-sans font-semibold text-sm transition-colors duration-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-default w-full ${cls}`}
    >
      <span
        className={`flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${badge}`}
      >
        {answered && isCorrect ? <Check width={11} height={11} /> : keyHint}
      </span>
      <span className="flex-1 leading-snug">{label}</span>
    </motion.button>
  );
};

/* ── Success screen ──────────────────────────────────────────── */

const SuccessScreen = ({
  levelIndex,
  levelTitle,
  score,
  correctCount,
  totalItems,
  bestStreak,
  hasNext,
  onNext,
  onReplay,
}: {
  levelIndex: number;
  levelTitle: string;
  score: number;
  correctCount: number;
  totalItems: number;
  bestStreak: number;
  hasNext: boolean;
  onNext: () => void;
  onReplay: () => void;
}) => {
  const stars = getStars(correctCount, totalItems);
  const pct = Math.round((correctCount / totalItems) * 100);
  const msg =
    stars === 3
      ? "Perfect — you nailed every word!"
      : stars === 2
        ? "Great effort — almost perfect."
        : stars === 1
          ? "Good start — try again for more stars."
          : "Keep practising — you'll get there.";

  /* Score-aware WhatsApp prefill — Divinar can respond specifically */
  const message =
    correctCount === totalItems
      ? `Habari Divinar, I just got ${correctCount}/${totalItems} on Level ${levelIndex + 1} (${levelTitle}) of the Swahili quiz — perfect score! I'd like to book a lesson.`
      : `Habari Divinar, I just scored ${correctCount}/${totalItems} on Level ${levelIndex + 1} (${levelTitle}) of the Swahili quiz. I'd like to book a lesson.`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-2"
    >
      <div className="flex justify-center mb-4">
        <Trophy />
      </div>

      <div className="flex justify-center mb-4">
        <StarRating n={stars} size={26} showEmpty={false} className="!gap-2" />
      </div>

      <p className="font-sans font-extrabold text-xl text-ink mb-1">
        Hongera! Level {levelIndex + 1} complete.
      </p>
      <p className="text-muted text-sm mb-6">{msg}</p>

      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { label: "Score", value: score.toLocaleString() },
          { label: "Accuracy", value: `${pct}%` },
          { label: "Best run", value: `${bestStreak}×` },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-surface border border-border rounded-xl py-3 px-2"
          >
            <p className="font-sans font-extrabold text-accent text-xl leading-none mb-1">
              {s.value}
            </p>
            <p className="text-muted text-[11px]">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ONE primary CTA */}
      <div className="flex flex-col gap-2.5">
        <Button
          href={buildWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          fullWidth
        >
          <WhatsApp />
          Book a lesson with Divinar
        </Button>

        {hasNext ? (
          <button
            type="button"
            onClick={onNext}
            className="text-muted hover:text-accent text-sm font-sans font-medium underline underline-offset-4 transition-colors py-1"
          >
            Continue to Level {levelIndex + 2} →
          </button>
        ) : (
          <p className="text-muted text-sm py-1">
            You&apos;ve finished all three levels — time for a real lesson.
          </p>
        )}

        <button
          type="button"
          onClick={onReplay}
          className="text-muted hover:text-accent text-sm font-medium underline underline-offset-4 transition-colors py-1"
        >
          Play Level {levelIndex + 1} again
        </button>
      </div>

      {!hasNext && (
        <p className="mt-5 text-xs text-muted">
          See{" "}
          <Link
            href="/pricing"
            className="text-accent font-semibold hover:underline underline-offset-4"
          >
            pricing
          </Link>{" "}
          · or{" "}
          <Link
            href="/how-it-works"
            className="text-accent font-semibold hover:underline underline-offset-4"
          >
            how lessons work
          </Link>
        </p>
      )}
    </motion.div>
  );
};

/* ── Main ────────────────────────────────────────────────────── */

export default function GamesClient() {
  const searchParams = useSearchParams();
  const initial = useMemo(
    () => getLevelIndex(searchParams.get("level")),
    [searchParams],
  );

  const [activeLevelIndex, setActiveLevelIndex] = useState(initial);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [statuses, setStatuses] = useState<Record<string, QuizStatus>>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [completedLevels, setCompletedLevels] = useState<Set<number>>(
    new Set(),
  );
  const [levelStars, setLevelStars] = useState<Record<number, 0 | 1 | 2 | 3>>(
    {},
  );
  const [options, setOptions] = useState(() =>
    buildOptions(GAME_LEVELS[initial].items),
  );
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [showCombo, setShowCombo] = useState(false);
  const [comboStreak, setComboStreak] = useState(0);

  const swiperRef = useRef<SwiperClass | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const comboTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstMount = useRef(true);

  const activeLevel = GAME_LEVELS[activeLevelIndex];
  const currentItem = activeLevel.items[currentIndex];
  const currentStatus: QuizStatus = statuses[currentItem?.id] ?? "unanswered";
  const currentOptions = useMemo(
    () => options.find((o) => o.itemId === currentItem?.id)?.opts ?? [],
    [options, currentItem],
  );
  const hasNextLevel = activeLevelIndex < GAME_LEVELS.length - 1;

  /* Reset when level changes (skip first mount) */
  useEffect(() => {
    if (firstMount.current) {
      firstMount.current = false;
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

  /* Cleanup timers */
  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (comboTimerRef.current) clearTimeout(comboTimerRef.current);
    },
    [],
  );

  const next = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const n = currentIndex + 1;
    if (n >= activeLevel.items.length) setIsComplete(true);
    else {
      setCurrentIndex(n);
      setSelectedOption(null);
      swiperRef.current?.slideTo(n);
    }
  }, [currentIndex, activeLevel.items.length]);

  const answer = useCallback(
    (selected: string) => {
      if (!currentItem || currentStatus !== "unanswered") return;
      const correct = selected === currentItem.swahili;
      setSelectedOption(selected);
      setStatuses((p) => ({
        ...p,
        [currentItem.id]: correct ? "correct" : "incorrect",
      }));

      if (correct) {
        const newStreak = streak + 1;
        const bonus = newStreak > 1 ? (newStreak - 1) * 25 : 0;
        setStreak(newStreak);
        setBestStreak((b) => Math.max(b, newStreak));
        setScore((s) => s + 100 + bonus);
        setCorrectCount((c) => c + 1);

        if (newStreak >= 3) {
          setComboStreak(newStreak);
          setShowCombo(true);
          if (comboTimerRef.current) clearTimeout(comboTimerRef.current);
          comboTimerRef.current = setTimeout(() => setShowCombo(false), 1600);
        }
        timerRef.current = setTimeout(next, 700);
      } else {
        setStreak(0);
      }
    },
    [currentItem, currentStatus, streak, next],
  );

  const replay = useCallback(() => {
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

  /* Keyboard shortcuts: 1–4 answers, Enter/Space = next */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isComplete) return;
      if (currentStatus !== "unanswered") {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          next();
        }
        return;
      }
      const i = ["1", "2", "3", "4"].indexOf(e.key);
      if (i !== -1 && currentOptions[i]) answer(currentOptions[i]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentStatus, currentOptions, answer, next, isComplete]);

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="bg-card border-b border-border">
        <div className="container-x py-14 lg:py-20 text-center">
          <p className="eyebrow mb-3">Free Swahili quiz</p>
          <h1 className="h-display max-w-2xl mx-auto">
            How much Swahili do you <span className="text-accent">know?</span>
          </h1>
          <p className="mt-4 text-muted text-lg max-w-md mx-auto">
            Pick a level and find out. Free to play — no sign-up needed.
          </p>
        </div>
      </section>

      {/* ── MAIN ──────────────────────────────────────────── */}
      <Section>
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Level selector */}
          <aside className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-24">
            <p className="font-sans font-bold text-xs uppercase tracking-wider text-muted mb-3">
              Choose level
            </p>
            <div className="flex gap-3 overflow-x-auto pb-2 snap-x lg:flex-col lg:overflow-visible lg:pb-0">
              {GAME_LEVELS.map((level, i) => (
                <div key={level.id} className="snap-start">
                  <LevelCard
                    index={i}
                    title={level.title}
                    wordCount={level.items.length}
                    active={i === activeLevelIndex}
                    stars={levelStars[i] ?? 0}
                    completed={completedLevels.has(i)}
                    onClick={() => setActiveLevelIndex(i)}
                  />
                </div>
              ))}
            </div>

            <div className="hidden lg:block mt-6 card p-4">
              <p className="text-muted text-[11px] font-sans font-bold uppercase tracking-wider mb-3">
                Keyboard shortcuts
              </p>
              <div className="flex flex-col gap-2">
                {[
                  ["1 – 4", "Select answer"],
                  ["Enter", "Next word"],
                ].map(([k, l]) => (
                  <div key={k} className="flex items-center gap-2.5">
                    <kbd className="bg-surface border border-border rounded-md px-2 py-1 text-[11px] font-mono text-ink font-bold">
                      {k}
                    </kbd>
                    <span className="text-muted text-xs">{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Game card */}
          <div className="flex-1 min-w-0">
            <div className="max-w-lg mx-auto">
              <div className="card shadow-[0_8px_32px_-12px_rgb(0_0_0_/_0.08)] overflow-hidden">
                <AnimatePresence mode="wait">
                  {isComplete ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="px-6 py-8"
                    >
                      <SuccessScreen
                        levelIndex={activeLevelIndex}
                        levelTitle={activeLevel.title}
                        score={score}
                        correctCount={correctCount}
                        totalItems={activeLevel.items.length}
                        bestStreak={bestStreak}
                        hasNext={hasNextLevel}
                        onNext={() => setActiveLevelIndex(activeLevelIndex + 1)}
                        onReplay={replay}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`level-${activeLevelIndex}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {/* Score header */}
                      <div className="flex items-center justify-between px-6 pt-5 pb-3">
                        <div>
                          <p className="text-muted text-[10px] font-sans font-bold uppercase tracking-wider mb-0.5">
                            Score
                          </p>
                          <p className="font-sans font-extrabold text-2xl text-ink tabular-nums leading-none">
                            {score.toLocaleString()}
                          </p>
                        </div>
                        <AnimatePresence mode="wait">
                          {streak > 0 && (
                            <StreakBadge key={`s-${streak}`} streak={streak} />
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Dots */}
                      <div className="px-6 pb-4">
                        <ProgressDots
                          total={activeLevel.items.length}
                          statuses={statuses}
                          itemIds={activeLevel.items.map((i) => i.id)}
                          currentIndex={currentIndex}
                        />
                      </div>

                      {/* Quiz area */}
                      <div className="relative px-6 pb-6">
                        <AnimatePresence>
                          {showCombo && (
                            <ComboPopup
                              key={`c-${comboStreak}`}
                              streak={comboStreak}
                            />
                          )}
                        </AnimatePresence>

                        <Swiper
                          onSwiper={(s) => {
                            swiperRef.current = s;
                          }}
                          allowTouchMove={false}
                          spaceBetween={0}
                          className="mb-4"
                        >
                          {activeLevel.items.map((item) => {
                            const st = statuses[item.id] ?? "unanswered";
                            const isCurrent = item.id === currentItem?.id;
                            return (
                              <SwiperSlide key={item.id}>
                                <div
                                  className={`rounded-2xl border flex flex-col items-center justify-center py-10 transition-colors duration-300 ${
                                    isCurrent && st === "correct"
                                      ? "border-green-500/50 bg-green-500/5"
                                      : isCurrent && st === "incorrect"
                                        ? "border-red-500/50 bg-red-500/5"
                                        : "border-border bg-surface"
                                  }`}
                                >
                                  <span
                                    className="text-7xl mb-3 select-none"
                                    role="img"
                                    aria-label={item.english}
                                  >
                                    {item.emoji}
                                  </span>

                                  {/* English caption — eliminates ambiguity */}
                                  <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-muted mb-1">
                                    {item.english}
                                  </p>
                                  <p className="text-ink font-sans font-semibold text-base">
                                    What is this in Swahili?
                                  </p>

                                  {isCurrent && st === "correct" && (
                                    <motion.p
                                      initial={{ opacity: 0, y: 4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-green-600 dark:text-green-400 font-sans font-bold text-lg mt-3"
                                    >
                                      {item.swahili}
                                    </motion.p>
                                  )}
                                  {isCurrent && st === "incorrect" && (
                                    <motion.p
                                      initial={{ opacity: 0, y: 4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-muted text-sm mt-3"
                                    >
                                      Answer:{" "}
                                      <span className="text-ink font-bold">
                                        {item.swahili}
                                      </span>
                                    </motion.p>
                                  )}
                                </div>
                              </SwiperSlide>
                            );
                          })}
                        </Swiper>

                        <div className="grid grid-cols-2 gap-2.5 mb-3">
                          {currentOptions.map((opt, i) => (
                            <AnswerButton
                              key={`${currentItem?.id}-${opt}`}
                              label={opt}
                              keyHint={String(i + 1)}
                              isCorrect={opt === currentItem?.swahili}
                              status={currentStatus}
                              selectedWrong={
                                currentStatus === "incorrect" &&
                                opt === selectedOption
                              }
                              onSelect={() => answer(opt)}
                            />
                          ))}
                        </div>

                        {currentStatus === "incorrect" && (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            <Button
                              variant="secondary"
                              fullWidth
                              onClick={next}
                              rightIcon={<ArrowRight />}
                            >
                              Next word
                            </Button>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {!isComplete && (
                <div className="mt-3 flex items-center justify-between px-1 text-xs text-muted">
                  <span>
                    Question {currentIndex + 1} of {activeLevel.items.length}
                  </span>
                  <span>{activeLevel.title}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* ── WHY PLAY ─────────────────────────────────────── */}
      <Section tone="card">
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              title: "Real Swahili",
              body: "The words in these games are what Divinar actually teaches — not tourist-phrase lists.",
            },
            {
              title: "Streak system",
              body: "Get 3 correct in a row and the combo kicks in for bonus points.",
            },
            {
              title: "No sign-up",
              body: "Free to play. No account, no email, no tracking — pick a level and start.",
            },
          ].map((f) => (
            <div key={f.title}>
              <p className="font-sans font-bold text-ink mb-1.5">{f.title}</p>
              <p className="text-muted text-sm leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── CTA band ─────────────────────────────────────── */}
      <section className="bg-accent text-white">
        <div className="container-x py-20 lg:py-24 text-center">
          <h2 className="h-section text-white max-w-2xl mx-auto">
            Enjoyed the quiz? Imagine a full lesson.
          </h2>
          <p className="mt-3 text-white/85 max-w-lg mx-auto">
            The game gives you a taste. A live session with Divinar gives you
            real Swahili — vocabulary, pronunciation, and conversation built
            around your actual goals.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="bg-white text-accent hover:bg-white/90"
            >
              <WhatsApp />
              Chat on WhatsApp
            </Button>
            <Button
              href="/pricing"
              variant="ghost"
              size="lg"
              className="text-white hover:bg-white/10"
            >
              See pricing
            </Button>
          </div>
          <p className="mt-6 text-sm text-white/75">
            Or call{" "}
            <a
              href={`tel:${PHONE_KE.replace(/\s/g, "")}`}
              className="text-white underline underline-offset-4"
            >
              {PHONE_KE}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
