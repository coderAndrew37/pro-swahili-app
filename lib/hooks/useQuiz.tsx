"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { QuizStatus } from "@/types/game";

export interface QuizItem {
  id: string;
  emoji: string;
  english: string;
  swahili: string;
}

export const useQuiz = (items: readonly QuizItem[]) => {
  const [index, setIndex] = useState(0);
  const [statuses, setStatuses] = useState<Record<string, QuizStatus>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [streak, setStreak] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = items[index];
  const status = current
    ? (statuses[current.id] ?? "unanswered")
    : "unanswered";
  const isAnswered = status !== "unanswered";
  const correctCount = Object.values(statuses).filter(
    (s) => s === "correct",
  ).length;

  const [options] = useState(() =>
    items.map((item) => {
      const others = items
        .filter((i) => i.id !== item.id)
        .map((i) => i.swahili);
      return {
        itemId: item.id,
        opts: [item.swahili, ...others].sort(() => Math.random() - 0.5),
      };
    }),
  );

  const currentOptions =
    options.find((o) => o.itemId === current?.id)?.opts ?? [];

  const next = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const nextIndex = index + 1;
    if (nextIndex >= items.length) setIsComplete(true);
    else setIndex(nextIndex);
  }, [index, items.length]);

  const answer = (selected: string) => {
    if (!current || isAnswered) return;
    const correct = selected === current.swahili;
    setStatuses((prev) => ({
      ...prev,
      [current.id]: correct ? "correct" : "incorrect",
    }));
    if (correct) {
      setStreak((s) => s + 1);
      timerRef.current = setTimeout(next, 600);
    } else {
      setStreak(0);
    }
  };

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  return {
    current,
    currentOptions,
    status,
    isAnswered,
    isComplete,
    index,
    next,
    answer,
    streak,
    correctCount,
    total: items.length,
  };
};
