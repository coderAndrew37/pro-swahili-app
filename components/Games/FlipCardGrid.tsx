'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { GAME_LEVELS } from '@/constants/gameData';
import type { FlipCardState, GameItem } from '@/types/game';

const level3 = GAME_LEVELS[2];

const initialState: FlipCardState = {
  flippedIds: [],
  solvedIds: [],
  statuses: {},
};

interface FlipCardProps {
  item: GameItem;
  isFlipped: boolean;
  isSolved: boolean;
  onFlip: (id: string) => void;
}

const FlipCard = ({ item, isFlipped, isSolved, onFlip }: FlipCardProps) => {
  const { id, emoji, english, swahili, imageAlt, imageUrl } = item;

  return (
    <div
      className="relative"
      style={{ perspective: '1000px', height: '200px' }}
    >
      <motion.div
        animate={{ rotateY: isFlipped || isSolved ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d', position: 'absolute', inset: 0 }}
        className="w-full h-full"
      >
        {/* Front face */}
        <button
          type="button"
          onClick={() => !isSolved && onFlip(id)}
          disabled={isSolved}
          aria-label={`Flip card to reveal Swahili word for ${english}`}
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className={`absolute inset-0 w-full h-full rounded-3xl border-2 transition-colors duration-200 flex flex-col items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD] ${
            isSolved
              ? 'border-green-300 bg-green-50 cursor-default'
              : 'border-slate-200 bg-white hover:border-[#004AAD]/30 hover:shadow-md cursor-pointer'
          }`}
        >
          <div className="w-16 h-16 rounded-xl overflow-hidden flex items-center justify-center bg-slate-50">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={imageAlt || english}
                width={64}
                height={64}
                className="object-cover w-full h-full"
              />
            ) : (
              <span className="text-5xl select-none" role="img" aria-label={imageAlt}>
                {emoji}
              </span>
            )}
          </div>
          <p className="text-[#0F172A] font-bold text-base">{english}</p>
          {!isSolved && (
            <p className="text-slate-400 text-xs font-medium">Tap to reveal</p>
          )}
        </button>

        {/* Back face */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className={`absolute inset-0 w-full h-full rounded-3xl border-2 flex flex-col items-center justify-center gap-3 ${
            isSolved
              ? 'border-green-400 bg-green-50'
              : 'border-[#004AAD] bg-[#004AAD]'
          }`}
        >
          {isSolved ? (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                className="text-4xl select-none"
                aria-hidden="true"
              >
                ✅
              </motion.div>
              <p className="text-green-800 font-extrabold text-2xl">{swahili}</p>
              <p className="text-green-600 text-xs font-semibold">Learned!</p>
            </>
          ) : (
            <>
              <p className="text-white/60 text-xs font-semibold uppercase tracking-widest">
                Swahili
              </p>
              <p className="text-white font-extrabold text-3xl">{swahili}</p>
              <p className="text-blue-200 text-sm">{english}</p>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

interface FlipCardGridProps {
  onComplete: () => void;
}

export const FlipCardGrid = ({ onComplete }: FlipCardGridProps) => {
  const [state, setState] = useState<FlipCardState>(initialState);

  const handleFlip = (id: string) => {
    if (state.flippedIds.includes(id) || state.solvedIds.includes(id)) return;

    const newFlipped = [...state.flippedIds, id];
    setState((prev) => ({ ...prev, flippedIds: newFlipped }));

    // After a short delay, mark as solved and move on
    setTimeout(() => {
      setState((prev) => ({
        ...prev,
        flippedIds: prev.flippedIds.filter((fid) => fid !== id),
        solvedIds: [...prev.solvedIds, id],
        statuses: { ...prev.statuses, [id]: 'correct' },
      }));

      const totalSolved = state.solvedIds.length + 1;
      if (totalSolved >= level3.items.length) {
        setTimeout(onComplete, 800);
      }
    }, 1800);
  };

  const solvedCount = state.solvedIds.length;
  const progressPercent = (solvedCount / level3.items.length) * 100;

  return (
    <div className="w-full">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            {level3.title}
          </span>
          <span className="text-sm font-bold text-[#004AAD]">
            {solvedCount}/{level3.items.length} revealed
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
        Tap each card to flip it and reveal the Swahili verb.
      </p>

      {/* Card grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {level3.items.map((item) => (
          <FlipCard
            key={item.id}
            item={item}
            isFlipped={state.flippedIds.includes(item.id)}
            isSolved={state.solvedIds.includes(item.id)}
            onFlip={handleFlip}
          />
        ))}
      </div>

      {/* Live hint when a card is flipped */}
      <AnimatePresence>
        {state.flippedIds.length > 0 && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="text-center text-sm text-[#004AAD] font-medium mt-6"
          >
            Say it out loud — pronunciation is part of the learning!
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};