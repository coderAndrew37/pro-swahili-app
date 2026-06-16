'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CarouselQuiz } from '@/components/Games/CarouselQuiz';
import { TapConnect } from '@/components/Games/TapConnect';
import { FlipCardGrid } from '@/components/Games/FlipCardGrid';
import { SaveModal } from '@/components/Shared/SaveModal';
import { Button } from '@/components/ui/Button';
import { GAME_LEVELS, buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';
import type { LevelId, GameMechanic, LeadFormData } from '@/types/game';

interface GameCanvasProps {
  levelId: LevelId;
}

const LevelCompleteOverlay = ({
  levelId,
  onContinue,
}: {
  levelId: LevelId;
  onContinue: () => void;
}) => {
  const level = GAME_LEVELS.find((l) => l.id === levelId);
  if (!level) return null;

  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.level1Complete);
  const isLastLevel = levelId === 3;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="text-center py-8 px-4"
    >
      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.1 }}
        className="text-6xl mb-5 select-none"
        aria-hidden="true"
      >
        {isLastLevel ? '🏅' : '⭐'}
      </motion.div>

      <span className="inline-block bg-green-50 text-green-700 text-xs font-bold tracking-wide uppercase px-3 py-1.5 rounded-full border border-green-200 mb-4">
        Level {levelId} Complete!
      </span>

      <h3 className="text-[#0F172A] font-extrabold text-2xl leading-tight mb-3">
        {isLastLevel ? 'Bora kabisa!' : 'Vizuri sana!'}
      </h3>
      <p className="text-slate-500 text-base leading-relaxed max-w-sm mx-auto mb-8">
        {level.unlockMessage}
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {isLastLevel ? (
          <Button
            as="a"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="lg"
          >
            Claim Free Trial Session
          </Button>
        ) : (
          <Button variant="secondary" size="lg" onClick={onContinue}>
            Continue to Level {(levelId + 1) as LevelId}
          </Button>
        )}
      </div>
    </motion.div>
  );
};

const mechanicLabel: Record<GameMechanic, string> = {
  carousel: 'Quick-fire Quiz',
  'tap-connect': 'Tap & Connect',
  '3d-flip': 'Flip & Reveal',
};

export const GameCanvas = ({ levelId }: GameCanvasProps) => {
  const [isComplete, setIsComplete] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [savedEmail, setSavedEmail] = useState<string | null>(null);

  const level = GAME_LEVELS.find((l) => l.id === levelId);
  if (!level) return null;

  const handleComplete = () => {
    setIsComplete(true);
    if (levelId === 2 && !savedEmail) {
      setTimeout(() => setShowSaveModal(true), 800);
    }
  };

  const handleSave = (data: LeadFormData) => {
    setSavedEmail(data.email);
    setShowSaveModal(false);
  };

  const handleContinue = () => {
    const nextLevel = (levelId + 1) as LevelId;
    const url = new URL(window.location.href);
    url.searchParams.set('level', String(nextLevel));
    window.location.href = url.toString();
  };

  return (
    <div className="w-full">
      {/* Level header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="inline-flex items-center gap-1.5 bg-blue-50 text-[#004AAD] text-xs font-bold px-3 py-1.5 rounded-full border border-blue-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#004AAD]" aria-hidden="true" />
            Level {levelId}
          </span>
          <span className="text-xs text-slate-400 font-medium">
            {mechanicLabel[level.mechanic]}
          </span>
        </div>
        <h2 className="text-[#0F172A] font-extrabold text-2xl">{level.title}</h2>
        <p className="text-slate-500 text-sm mt-1">{level.subtitle}</p>
      </div>

      {/* Game content */}
      <AnimatePresence mode="wait">
        {isComplete ? (
          <LevelCompleteOverlay
            key="complete"
            levelId={levelId}
            onContinue={handleContinue}
          />
        ) : (
          <motion.div
            key="game"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            {levelId === 1 && <CarouselQuiz items={level.items} onComplete={handleComplete} />}
            {levelId === 2 && <TapConnect onComplete={handleComplete} />}
            {levelId === 3 && <FlipCardGrid onComplete={handleComplete} />}
          </motion.div>
        )}
      </AnimatePresence>

      <SaveModal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onSave={handleSave}
        levelTitle={level.title}
      />
    </div>
  );
};