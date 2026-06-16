'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { GAME_LEVELS } from '@/constants/gameData';
import type { TapConnectState, GameItem } from '@/types/game';

const level2 = GAME_LEVELS[1];

const initialState: TapConnectState = {
  selectedImageId: null,
  selectedWordId: null,
  lockedPairs: [],
  incorrectPair: null,
  statuses: {},
};

interface ImageTargetProps {
  item: GameItem;
  isSelected: boolean;
  isLocked: boolean;
  isShaking: boolean;
  onSelect: (id: string) => void;
}

const ImageTarget = ({ item, isSelected, isLocked, isShaking, onSelect }: ImageTargetProps) => {
  const statusColor = isLocked
    ? 'border-green-400 bg-green-50'
    : isSelected
    ? 'border-[#004AAD] bg-blue-50 shadow-sm shadow-blue-100'
    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm';

  return (
    <motion.button
      type="button"
      onClick={() => !isLocked && onSelect(item.id)}
      disabled={isLocked}
      animate={isShaking ? { x: [0, -8, 8, -8, 8, 0] } : { x: 0 }}
      transition={isShaking ? { duration: 0.4, ease: 'easeInOut' } : {}}
      whileHover={!isLocked && !isSelected ? { scale: 1.03 } : {}}
      whileTap={!isLocked ? { scale: 0.97 } : {}}
      className={`w-full p-5 rounded-2xl border-2 transition-all duration-200 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD] disabled:cursor-default ${statusColor}`}
      aria-label={`Image of ${item.english}`}
      aria-pressed={isSelected}
    >
      <div className="w-12 h-12 mx-auto mb-2 rounded-lg overflow-hidden flex items-center justify-center bg-slate-50">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.imageAlt || item.english}
            width={48}
            height={48}
            className="object-cover w-full h-full"
          />
        ) : (
          <span className="text-4xl select-none" role="img" aria-label={item.imageAlt}>
            {item.emoji}
          </span>
        )}
      </div>
      <p className="text-[#0F172A] font-semibold text-sm leading-tight">{item.english}</p>
      {isLocked && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mt-1.5 inline-flex items-center gap-1 text-green-600 text-xs font-bold"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <circle cx="6" cy="6" r="6" fill="#22c55e" />
            <path d="M3 6l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Matched!
        </motion.div>
      )}
    </motion.button>
  );
};

interface WordTargetProps {
  word: string;
  itemId: string;
  isSelected: boolean;
  isLocked: boolean;
  isShaking: boolean;
  onSelect: (id: string) => void;
}

const WordTarget = ({ word, itemId, isSelected, isLocked, isShaking, onSelect }: WordTargetProps) => {
  const statusColor = isLocked
    ? 'border-green-400 bg-green-50 text-green-800'
    : isSelected
    ? 'border-[#FF9F00] bg-amber-50 text-[#0F172A] shadow-sm shadow-amber-100'
    : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-300 hover:shadow-sm';

  return (
    <motion.button
      type="button"
      onClick={() => !isLocked && onSelect(itemId)}
      disabled={isLocked}
      animate={isShaking ? { x: [0, -8, 8, -8, 8, 0] } : { x: 0 }}
      transition={isShaking ? { duration: 0.4, ease: 'easeInOut' } : {}}
      whileHover={!isLocked && !isSelected ? { scale: 1.03 } : {}}
      whileTap={!isLocked ? { scale: 0.97 } : {}}
      className={`w-full py-5 px-4 rounded-2xl border-2 font-extrabold text-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F00] disabled:cursor-default ${statusColor}`}
      aria-pressed={isSelected}
    >
      {word}
    </motion.button>
  );
};

interface TapConnectProps {
  onComplete: () => void;
}

export const TapConnect = ({ onComplete }: TapConnectProps) => {
  const [state, setState] = useState<TapConnectState>(initialState);
  
  // Safe layout state placeholder array to ensure deterministic first hydration pass
  const [shuffledWords, setShuffledWords] = useState<GameItem[]>([]);

  // Safe client-side effect randomization logic
  useEffect(() => {
    setShuffledWords([...level2.items].sort(() => Math.random() - 0.5));
  }, []);

  // Safe server-client synced layout tracking fallback
  const wordsToRender = shuffledWords.length > 0 ? shuffledWords : level2.items;

  const lockedCount = state.lockedPairs.length;
  const progressPercent = (lockedCount / level2.items.length) * 100;

  const attemptMatch = useCallback(
    (imageId: string, wordId: string) => {
      const isCorrect = imageId === wordId;

      if (isCorrect) {
        setState((prev) => ({
          ...prev,
          selectedImageId: null,
          selectedWordId: null,
          lockedPairs: [...prev.lockedPairs, { imageId, wordId }],
          incorrectPair: null,
          statuses: {
            ...prev.statuses,
            [imageId]: 'correct',
          },
        }));

        if (lockedCount + 1 >= level2.items.length) {
          setTimeout(onComplete, 600);
        }
      } else {
        setState((prev) => ({
          ...prev,
          incorrectPair: { imageId, wordId },
          statuses: {
            ...prev.statuses,
            [imageId]: 'incorrect',
          },
        }));
        setTimeout(() => {
          setState((prev) => ({
            ...prev,
            selectedImageId: null,
            selectedWordId: null,
            incorrectPair: null,
            statuses: {
              ...prev.statuses,
              [imageId]: 'unanswered',
            },
          }));
        }, 600);
      }
    },
    [lockedCount, onComplete]
  );

  const handleImageSelect = useCallback(
    (id: string) => {
      setState((prev) => {
        const newState = { ...prev, selectedImageId: id };
        if (prev.selectedWordId) {
          setTimeout(() => attemptMatch(id, prev.selectedWordId!), 10);
          return { ...newState, selectedWordId: prev.selectedWordId };
        }
        return newState;
      });
    },
    [attemptMatch]
  );

  const handleWordSelect = useCallback(
    (id: string) => {
      setState((prev) => {
        const newState = { ...prev, selectedWordId: id };
        if (prev.selectedImageId) {
          setTimeout(() => attemptMatch(prev.selectedImageId!, id), 10);
          return { ...newState, selectedImageId: prev.selectedImageId };
        }
        return newState;
      });
    },
    [attemptMatch]
  );

  return (
    <div className="w-full">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            {level2.title}
          </span>
          <span className="text-sm font-bold text-[#004AAD]">
            {lockedCount}/{level2.items.length} matched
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

      <p className="text-slate-500 text-sm text-center mb-8">
        Tap an image, then tap its matching Swahili word.
      </p>

      {/* Game matrix */}
      <div className="grid grid-cols-2 gap-4">
        {/* Images column */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-1">
            Image
          </p>
          {level2.items.map((item) => {
            const isLocked = state.lockedPairs.some((p) => p.imageId === item.id);
            const isShaking =
              state.incorrectPair?.imageId === item.id ||
              state.incorrectPair?.wordId === item.id;
            return (
              <ImageTarget
                key={item.id}
                item={item}
                isSelected={state.selectedImageId === item.id}
                isLocked={isLocked}
                isShaking={isShaking}
                onSelect={handleImageSelect}
              />
            );
          })}
        </div>

        {/* Words column */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-1">
            Swahili
          </p>
          {wordsToRender.map((item) => {
            const isLocked = state.lockedPairs.some((p) => p.wordId === item.id);
            const isShaking =
              state.incorrectPair?.wordId === item.id ||
              state.incorrectPair?.imageId === item.id;
            return (
              <WordTarget
                key={item.id}
                word={item.swahili}
                itemId={item.id}
                isSelected={state.selectedWordId === item.id}
                isLocked={isLocked}
                isShaking={isShaking}
                onSelect={handleWordSelect}
              />
            );
          })}
        </div>
      </div>

      {/* Connection hint */}
      <AnimatePresence>
        {(state.selectedImageId || state.selectedWordId) && !state.incorrectPair && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="text-center text-sm text-[#004AAD] font-medium mt-6"
          >
            {state.selectedImageId && !state.selectedWordId
              ? 'Now tap the matching Swahili word →'
              : state.selectedWordId && !state.selectedImageId
              ? '← Now tap the matching image'
              : ''}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};