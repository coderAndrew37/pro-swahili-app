"use client";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { Check, Close, WhatsApp } from "@/components/ui/Icons";
import { GAME_LEVELS } from "@/constants/gameData";
import { buildWhatsAppUrl } from "@/lib/constants/site";
import { buildOptions, getStars } from "@/lib/quiz";
import type { QuizStatus } from "@/types/game";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const LEVEL = GAME_LEVELS[0];
const LETTERS = ["A", "B", "C", "D"] as const;

function verdictFor(score: number, total: number) {
  const pct = score / total;
  if (pct === 1) {
    return {
      headline: "Perfect score.",
      body: "You're ready for Level 2 — or a real lesson with Divinar.",
    };
  }
  if (pct >= 0.66) {
    return {
      headline: "Solid foundation.",
      body: "A few lessons with Divinar will close the gaps in a week.",
    };
  }
  if (pct >= 0.33) {
    return {
      headline: "Good start.",
      body: "One-on-one lessons will move you from here to conversational faster than any app.",
    };
  }
  return {
    headline: "Perfect starting point.",
    body: "Learn from scratch with a native tutor — no boring flashcards.",
  };
}

export const GameTeaser = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [statuses, setStatuses] = useState<Record<string, QuizStatus>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [complete, setComplete] = useState(false);
  const [options] = useState(() =>
    buildOptions(
      LEVEL.items.map((item) => ({ ...item, imageUrl: item.imageUrl ?? "" })),
    ),
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = LEVEL.items[index];
  const status = statuses[current?.id] ?? "unanswered";
  const answered = status !== "unanswered";
  const currentOptions =
    options.find((o) => o.itemId === current?.id)?.opts ?? [];
  const correctCount = Object.values(statuses).filter(
    (s) => s === "correct",
  ).length;

  // Viewport trigger — "activation" feeling
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const next = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const n = index + 1;
    if (n >= LEVEL.items.length) setComplete(true);
    else {
      setIndex(n);
      setSelected(null);
    }
  }, [index]);

  const answer = (opt: string) => {
    if (!current || answered) return;
    const correct = opt === current.swahili;
    setSelected(opt);
    setStatuses((p) => ({
      ...p,
      [current.id]: correct ? "correct" : "incorrect",
    }));
    if (correct) timerRef.current = setTimeout(next, 1400);
  };

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIndex(0);
    setStatuses({});
    setSelected(null);
    setComplete(false);
  };

  return (
    <section
      ref={sectionRef}
      id="game"
      className="section"
      aria-labelledby="game-heading"
    >
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Try it yourself"
          title={
            <>
              How much Swahili do you <span className="text-accent">know?</span>
            </>
          }
          subtitle="3 questions. 20 seconds. No sign-up."
        />

        <div className="max-w-lg mx-auto mt-10">
          <div
            className={`card overflow-hidden transition-all duration-500 ${
              started
                ? "shadow-[0_8px_32px_-12px_rgb(0_0_0_/_0.08)]"
                : "opacity-60"
            }`}
          >
            <AnimatePresence mode="wait">
              {complete ? (
                /* ─────────── RESULT ─────────── */
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-7 sm:p-8"
                >
                  <ResultScreen
                    score={correctCount}
                    total={LEVEL.items.length}
                    onReset={reset}
                  />
                </motion.div>
              ) : (
                /* ─────────── QUESTION ─────────── */
                <motion.div
                  key={`q-${current?.id}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 sm:p-7"
                >
                  {/* Progress + tally */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex gap-1.5">
                      {LEVEL.items.map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i < index
                              ? "w-7 bg-accent"
                              : i === index
                                ? "w-7 bg-accent/50"
                                : "w-2 bg-border"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs font-sans font-bold text-muted tabular-nums">
                      {index + 1} / {LEVEL.items.length}
                    </p>
                  </div>

                  {/* Emoji + English + question */}
                  <div className="text-center mb-6">
                    <motion.div
                      key={current.id}
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 22,
                      }}
                      className="text-7xl mb-3 select-none"
                      role="img"
                      aria-label={current.english}
                    >
                      {current.emoji}
                    </motion.div>
                    <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-muted mb-1">
                      {current.english}
                    </p>
                    <p className="text-ink font-sans font-semibold text-lg">
                      What is this in Swahili?
                    </p>
                  </div>

                  {/* Options */}
                  <div className="flex flex-col gap-2.5">
                    {currentOptions.map((opt, i) => {
                      const isCorrect = opt === current.swahili;
                      const showCorrect = answered && isCorrect;
                      const showWrong =
                        answered && !isCorrect && selected === opt;
                      const showMuted = answered && !showCorrect && !showWrong;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => answer(opt)}
                          disabled={answered}
                          className={`w-full py-3.5 px-4 rounded-xl border-2 text-left font-sans font-semibold text-sm transition-all duration-200 flex items-center gap-3 disabled:cursor-default ${
                            showCorrect
                              ? "border-green-500 bg-green-500/10 text-green-700 dark:text-green-400"
                              : showWrong
                                ? "border-red-500 bg-red-500/10 text-red-700 dark:text-red-400"
                                : showMuted
                                  ? "border-border bg-surface text-muted opacity-50"
                                  : "border-border bg-card text-ink hover:border-accent hover:bg-accent-soft/50"
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                              showCorrect
                                ? "bg-green-500 text-white"
                                : showWrong
                                  ? "bg-red-500 text-white"
                                  : "bg-surface text-muted"
                            }`}
                          >
                            {showCorrect ? (
                              <Check width={12} height={12} />
                            ) : showWrong ? (
                              <Close width={12} height={12} />
                            ) : (
                              LETTERS[i]
                            )}
                          </span>
                          <span className="flex-1">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback line */}
                  <AnimatePresence mode="wait">
                    {status === "correct" && (
                      <motion.p
                        key="ok"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-center text-green-600 dark:text-green-400 text-sm font-sans font-semibold mt-4"
                      >
                        {current.swahili}! Great answer.
                      </motion.p>
                    )}
                    {status === "incorrect" && (
                      <motion.div
                        key="no"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4"
                      >
                        <p className="text-center text-muted text-sm mb-3">
                          Correct answer:{" "}
                          <span className="text-ink font-sans font-bold">
                            {current.swahili}
                          </span>
                        </p>
                        <Button variant="secondary" fullWidth onClick={next}>
                          Continue
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!complete && (
            <p className="mt-4 text-center text-xs text-muted">
              Play all 3 levels on the{" "}
              <Link
                href="/games"
                className="text-accent font-semibold hover:underline underline-offset-4"
              >
                full quiz page
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

const ResultScreen = ({
  score,
  total,
  onReset,
}: {
  score: number;
  total: number;
  onReset: () => void;
}) => {
  const v = verdictFor(score, total);
  const stars = getStars(score, total);
  const message =
    score === total
      ? `Habari Divinar, I just scored ${score}/${total} on the food quiz — I got every answer right! I'd like to book a lesson.`
      : `Habari Divinar, I just scored ${score}/${total} on the food quiz. I'd like to book a lesson.`;

  return (
    <>
      <div className="text-center">
        <span className="inline-flex items-center gap-2 bg-accent-soft text-accent rounded-full px-3 py-1 text-[11px] font-sans font-bold uppercase tracking-wider mb-5">
          Your score
        </span>
        <p className="font-sans font-extrabold text-5xl text-ink leading-none mb-2">
          {score}
          <span className="text-muted font-normal text-2xl">/{total}</span>
        </p>
        <StarRating
          n={stars}
          size={22}
          showEmpty={false}
          className="justify-center mb-6"
        />

        <h3 className="font-sans font-extrabold text-xl text-ink mb-2">
          {v.headline}
        </h3>
        <p className="text-muted text-sm leading-relaxed max-w-sm mx-auto mb-7">
          {v.body}
        </p>

        {/* ONE primary CTA */}
        <Button
          href={buildWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          fullWidth
          className="mb-4"
        >
          <WhatsApp />
          Book a lesson with Divinar
        </Button>

        {/* De-emphasised secondary */}
        <button
          type="button"
          onClick={onReset}
          className="text-muted hover:text-accent text-sm font-medium underline underline-offset-4 transition-colors"
        >
          Try again
        </button>

        <p className="mt-6 text-xs text-muted">
          Play all 3 levels on the{" "}
          <Link
            href="/games"
            className="text-accent font-semibold hover:underline"
          >
            full quiz page →
          </Link>
        </p>
      </div>
    </>
  );
};
