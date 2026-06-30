// app/games/page.tsx
import type { Metadata } from 'next';
import { Suspense } from 'react';
import GamesClient from '@/components/Games/GamesClient';

export const metadata: Metadata = {
  title: 'Free Swahili Quiz Games | Divinar Nyangarisa',
  description:
    'Test your Swahili with free interactive vocabulary quizzes. Pick a level, match the words, and see how much you already know — no sign-up needed.',
  keywords: [
    'free Swahili quiz',
    'Swahili vocabulary game',
    'learn Swahili online free',
    'Swahili words for beginners',
    'Swahili practice game',
  ],
};

export default function GamesPage() {
  return (
    <Suspense fallback={null}>
      <GamesClient />
    </Suspense>
  );
}