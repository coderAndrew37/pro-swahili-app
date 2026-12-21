"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

import { fadeUp } from "@/lib/motion";

import { useQuiz } from "@/lib/hooks/useQuiz";
import { Check, Close } from "../ui/Icons";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/constants/site";
import { GAME_LEVELS } from "@/constants/gameData";

const LEVEL = GAME_LEVELS[0];
const LETTERS = ["A", "B", "C", "D"] as const;

export const GameTeaser = () => {
  const quiz = useQuiz(LEVEL.items);
  const progress = (quiz.correctCount / quiz.total) * 100;

  return (
    <section id="game" className="section bg-surface">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Try It Yourself"
          title={
            <>
              How much Swahili
              <br />
              <span className="text-accent">do you know?</span>
            </>
          }
          subtitle="Match the emoji to its Swahili word. Three rounds. One minute."
          className="mb-10"
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-md mx-auto"
        >
          <Card className="overflow-hidden">
            {!quiz.isComplete && (
              <div className="px-5 pt-4 pb-3 border-b border-line">
                <div className="flex items-center justify-between mb-1.5 text-xs">
                  <span className="text-muted font-semibold uppercase tracking-wide">
                    {LEVEL.title}
                  </span>
                  <span className="text-accent font-bold">
                    {quiz.correctCount}/{quiz.total}
                  </span>
                </div>
                <div className="h-1.5 bg-ink/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-accent rounded-full"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  />
                </div>
              </div>
            )}

            <div className="p-5">
              <AnimatePresence mode="wait">
                {quiz.isComplete ? (
                  <Success
                    onBook={buildWhatsAppUrl(WHATSAPP_MESSAGES.level1Complete)}
                  />
                ) : (
                  <motion.div key={quiz.current?.id}>
                    <div className="flex flex-col items-center mb-4">
                      <div className="w-28 h-28 rounded-2xl bg-surface border border-line flex items-center justify-center mb-2 text-6xl select-none">
                        {quiz.current?.emoji}
                      </div>
                      <p className="text-muted text-xs font-medium">
                        What is this in Swahili?
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      {quiz.currentOptions.map((opt, i) => {
                        const isCorrect = opt === quiz.current?.swahili;
                        const showCorrect = quiz.isAnswered && isCorrect;
                        const showWrong =
                          quiz.isAnswered &&
                          !isCorrect &&
                          quiz.status === "incorrect";
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => quiz.answer(opt)}
                            disabled={quiz.isAnswered}
                            className={`w-full py-3 px-4 rounded-xl border-2 text-left font-semibold text-sm transition-all disabled:cursor-not-allowed flex items-center gap-3 ${
                              showCorrect
                                ? "border-green-500 bg-green-500/10 text-green-700 dark:text-green-400"
                                : showWrong
                                  ? "border-red-400 bg-red-500/10 text-red-700 dark:text-red-400 opacity-60"
                                  : "border-line bg-card text-ink hover:border-accent"
                            }`}
                          >
                            <span className="w-6 h-6 rounded-full bg-ink/10 flex items-center justify-center text-[10px] font-bold">
                              {LETTERS[i]}
                            </span>
                            {opt}
                            {showCorrect && (
                              <span className="ml-auto text-green-500">
                                <Check />
                              </span>
                            )}
                            {showWrong && (
                              <span className="ml-auto text-red-500">
                                <Close />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quiz.status === "incorrect" && (
                      <Button
                        variant="secondary"
                        size="sm"
                        fullWidth
                        onClick={quiz.next}
                        className="mt-3"
                      >
                        {quiz.index + 1 < quiz.total
                          ? "Next word"
                          : "See results"}
                      </Button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

const Success = ({ onBook }: { onBook: string }) => (
  <div className="text-center py-6">
    <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mx-auto mb-4 text-white">
      <Check />
    </div>
    <h3 className="heading-md text-ink mb-2">Hongera!</h3>
    <p className="text-muted text-sm mb-6">{LEVEL.unlockMessage}</p>
    <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
      <Button
        as="a"
        href={onBook}
        target="_blank"
        rel="noopener noreferrer"
        variant="primary"
        size="md"
      >
        Book a lesson
      </Button>
      <Link
        href="/games?level=2"
        className="text-accent font-semibold text-sm hover:underline underline-offset-4"
      >
        Try Level 2 →
      </Link>
    </div>
  </div>
);
