// components/Games/GamesClient.tsx
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  GAME_LEVELS,
} from '@/constants/gameData';
import type { QuizStatus } from '@/types/game';

/* ── Helpers ───────────────────────────────────────────────────── */
function shuffle<T>(arr: T[]): T[] {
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
      levelItems.filter((other) => other.id !== item.id)
    )
      .slice(0, 3)
      .map((other) => other.swahili);
    return {
      itemId: item.id,
      opts: shuffle([item.swahili, ...distractors]),
    };
  });
}

// Helper to get level index from search param
function getLevelIndexFromParam(param: string | null): number {
  if (!param) return 0;
  const parsed = parseInt(param, 10);
  if (Number.isNaN(parsed)) return 0;
  return Math.min(Math.max(parsed - 1, 0), GAME_LEVELS.length - 1);
}

export default function GamesClient() {
  const searchParams = useSearchParams();

  // Get initial level from URL param - computed once
  const initialLevelIndex = useMemo(() => {
    return getLevelIndexFromParam(searchParams.get('level'));
  }, [searchParams]);

  const [activeLevelIndex, setActiveLevelIndex] = useState(initialLevelIndex);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [statuses, setStatuses] = useState<Record<string, QuizStatus>>({});
  const [answeredCount, setAnsweredCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [completedLevels, setCompletedLevels] = useState<Set<number>>(new Set());
  const [options, setOptions] = useState<{ itemId: string; opts: string[] }[]>(
    () => buildOptions(GAME_LEVELS[initialLevelIndex].items)
  );

  const swiperRef = useRef<SwiperClass | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isInitialMountRef = useRef(true);

  const activeLevel = GAME_LEVELS[activeLevelIndex];
  const currentItem = activeLevel.items[currentIndex];
  const currentStatus: QuizStatus = statuses[currentItem?.id] ?? 'unanswered';
  const currentOptions =
    options.find((o) => o.itemId === currentItem?.id)?.opts ?? [];

  // Reset state whenever the active level changes - but skip initial mount
  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }

    setCurrentIndex(0);
    setStatuses({});
    setAnsweredCount(0);
    setIsComplete(false);
    setOptions(buildOptions(GAME_LEVELS[activeLevelIndex].items));
    if (swiperRef.current) {
      swiperRef.current.slideTo(0, 0);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeLevelIndex]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleNext = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= activeLevel.items.length) {
      setIsComplete(true);
      setCompletedLevels((prev) => new Set(prev).add(activeLevelIndex));
      return;
    }
    setCurrentIndex(nextIndex);
    if (swiperRef.current) {
      swiperRef.current.slideTo(nextIndex);
    }
  };

  const handleAnswer = (selected: string) => {
    if (!currentItem || currentStatus !== 'unanswered') return;
    const isCorrect = selected === currentItem.swahili;
    setStatuses((prev) => ({
      ...prev,
      [currentItem.id]: isCorrect ? 'correct' : 'incorrect',
    }));
    setAnsweredCount((prev) => prev + 1);
    if (isCorrect) {
      timerRef.current = setTimeout(handleNext, 700);
    }
  };

  const handleReplayLevel = () => {
    setCurrentIndex(0);
    setStatuses({});
    setAnsweredCount(0);
    setIsComplete(false);
    setOptions(buildOptions(activeLevel.items));
    if (swiperRef.current) {
      swiperRef.current.slideTo(0, 0);
    }
  };

  const hasNextLevel = activeLevelIndex < GAME_LEVELS.length - 1;
  const whatsappUrl = buildWhatsAppUrl(
    activeLevelIndex === 0
      ? WHATSAPP_MESSAGES.level1Complete
      : WHATSAPP_MESSAGES.general
  );

  const progressPct = useMemo(() => {
    if (!activeLevel) return 0;
    return Math.round((answeredCount / activeLevel.items.length) * 100);
  }, [answeredCount, activeLevel]);

  return (
    <div className="bg-white">
      {/* ── PAGE HERO ────────────────────────────────────────── */}
      <section className="bg-[#0A1628] pt-20 pb-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-5 justify-center">
            <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
            <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
              Swahili Quiz
            </span>
          </div>
          <h1
            className="text-white font-extrabold leading-tight tracking-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
          >
            HOW MUCH SWAHILI
            <br />
            <span className="text-[#E86B1C]">DO YOU KNOW?</span>
          </h1>
          <p className="text-slate-300 text-base lg:text-lg">
            Pick a level and find out. Free to play — no sign-up needed.
          </p>
        </div>
      </section>

      {/* ── LEVEL SELECTOR ───────────────────────────────────── */}
      <section className="bg-[#F8FAFC] py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex gap-4 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible">
            {GAME_LEVELS.map((level, index) => {
              const isActive = index === activeLevelIndex;
              const isDone = completedLevels.has(index);
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setActiveLevelIndex(index)}
                  className={`relative flex-shrink-0 w-44 sm:w-48 text-left rounded-2xl border-2 px-5 py-4 transition-colors ${
                    isActive
                      ? 'border-[#E86B1C] bg-orange-50'
                      : 'border-slate-200 bg-white hover:border-[#E86B1C]/40'
                  }`}
                >
                  {isDone && (
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shadow">
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                        <path d="M2 5.5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  )}
                  <p className="text-[#E86B1C] font-bold text-xs tracking-widest uppercase mb-1">
                    Level {index + 1}
                  </p>
                  <p className="text-[#0A1628] font-extrabold text-base leading-snug mb-1">
                    {level.title}
                  </p>
                  <p className="text-slate-500 text-xs">{level.items.length} words</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── GAME AREA ────────────────────────────────────────── */}
      <section className="py-16 lg:py-20 px-6">
        <div className="max-w-lg mx-auto">
          <div className="bg-white border-2 border-slate-100 rounded-3xl shadow-sm p-6 lg:p-8">
            {!isComplete ? (
              <>
                {/* Progress bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[#0A1628] font-extrabold text-sm">
                      {activeLevel.title}
                    </p>
                    <p className="text-slate-500 text-sm font-medium">
                      {answeredCount}/{activeLevel.items.length}
                    </p>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#E86B1C] rounded-full transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Emoji card */}
                <Swiper
                  onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                  }}
                  allowTouchMove={false}
                  spaceBetween={16}
                  className="mb-6"
                >
                  {activeLevel.items.map((item) => (
                    <SwiperSlide key={item.id}>
                      <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl py-10 flex flex-col items-center justify-center gap-3">
                        <span className="text-6xl" aria-hidden="true">
                          {item.emoji}
                        </span>
                        <p className="text-slate-500 text-sm font-medium">
                          What is this in Swahili?
                        </p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Answer options */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {currentOptions.map((opt) => {
                    const isSelectedCorrect =
                      currentStatus !== 'unanswered' && opt === currentItem.swahili;
                    const isSelectedWrong =
                      currentStatus === 'incorrect' &&
                      opt !== currentItem.swahili;

                    let stateClasses =
                      'border-slate-200 bg-white hover:border-[#E86B1C] hover:bg-orange-50/50';
                    if (currentStatus !== 'unanswered' && opt === currentItem.swahili) {
                      stateClasses = 'border-green-400 bg-green-50 text-green-800';
                    } else if (
                      currentStatus === 'incorrect' &&
                      isSelectedWrong &&
                      opt !== currentItem.swahili
                    ) {
                      stateClasses = 'border-slate-200 bg-white opacity-60';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswer(opt)}
                        disabled={currentStatus !== 'unanswered'}
                        className={`relative flex items-center justify-center gap-2 border-2 rounded-xl px-4 py-3.5 font-semibold text-sm transition-colors ${stateClasses}`}
                      >
                        {opt}
                        {isSelectedCorrect && (
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="M2.5 7l3 3 6-6" stroke="#15803d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Next word button — only on wrong answer */}
                {currentStatus === 'incorrect' && (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full border-2 border-[#0A1628] text-[#0A1628] font-extrabold text-sm rounded-xl px-6 py-3 hover:bg-[#0A1628] hover:text-white transition-colors"
                  >
                    Next Word →
                  </button>
                )}
              </>
            ) : (
              /* Success screen */
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-6">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <path d="M5 14l6 6 12-12" stroke="#E86B1C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-[#0A1628] font-extrabold text-2xl mb-3">
                  Hongera! Level {activeLevelIndex + 1} complete.
                </p>
                <p className="text-slate-500 text-base leading-relaxed mb-8">
                  {activeLevel.unlockMessage}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mb-5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl transition-colors"
                  >
                    Book a Lesson with Divinar
                  </a>
                  {hasNextLevel ? (
                    <button
                      type="button"
                      onClick={() => setActiveLevelIndex(activeLevelIndex + 1)}
                      className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-[#0A1628] text-[#0A1628] font-extrabold text-sm px-6 py-3.5 rounded-xl hover:bg-[#0A1628] hover:text-white transition-colors"
                    >
                      Try Level {activeLevelIndex + 2}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveLevelIndex(0)}
                      className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-[#0A1628] text-[#0A1628] font-extrabold text-sm px-6 py-3.5 rounded-xl hover:bg-[#0A1628] hover:text-white transition-colors"
                    >
                      Back to All Levels
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleReplayLevel}
                  className="text-slate-400 hover:text-[#E86B1C] text-sm font-medium underline underline-offset-4 transition-colors"
                >
                  Play Level {activeLevelIndex + 1} again
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── WHY PLAY THIS STRIP ──────────────────────────────── */}
      <section className="bg-[#0A1628] py-16 px-6">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-8">
          {[
            {
              title: 'Real Swahili',
              body: 'The words in these games are what Divinar actually teaches in her lessons.',
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M10 2l2.5 5 5.5.8-4 3.9.9 5.5L10 14.7l-4.9 2.5.9-5.5-4-3.9 5.5-.8L10 2z" stroke="#E86B1C" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              ),
            },
            {
              title: 'All Levels',
              body: 'Beginner words through to more advanced vocabulary, level by level.',
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M3 16l3-8 4 8M5 13h4M12 6v10M12 6l5 3M12 16l5-3" stroke="#E86B1C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
            {
              title: 'No Sign-Up',
              body: 'Free to play, no account, no email required — just pick a level and start.',
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M10 2C9 4 8 6.5 8 9c0 2.5 1 5 2 9 1-4 2-6.5 2-9 0-2.5-1-5-2-7z" stroke="#E86B1C" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              ),
            },
          ].map((feature) => (
            <div key={feature.title} className="text-center sm:text-left">
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center mb-4 mx-auto sm:mx-0">
                {feature.icon}
              </div>
              <p className="text-white font-extrabold text-base mb-2">{feature.title}</p>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── ENROLMENT CTA ────────────────────────────────────── */}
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
            <p className="text-slate-300 text-lg leading-relaxed mb-10">
              The game gives you a taste. A live session with Divinar gives
              you the language.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-base px-8 py-4 rounded-xl transition-colors"
              >
                Chat on WhatsApp
              </a>
              <div className="flex flex-col gap-1.5 justify-center">
                <a
                  href="tel:+254725646544"
                  className="text-slate-300 hover:text-white font-semibold text-base underline underline-offset-4 transition-colors"
                >
                  +254 725 646 544
                </a>
                <a
                  href="tel:+12054177673"
                  className="text-slate-400 hover:text-white text-sm underline underline-offset-4 transition-colors"
                >
                  +1 (205) 417-7673
                </a>
              </div>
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