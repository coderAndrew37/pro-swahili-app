export type GameMechanic = 'carousel' | 'tap-connect' | '3d-flip';

export type QuizStatus = 'unanswered' | 'correct' | 'incorrect';

export type LevelId = 1 | 2 | 3;

export interface GameItem {
  id: string;
  swahili: string;
  english: string;
  emoji: string;
  imageAlt: string;
  category: string;
  imageUrl?: string;
}

export interface GameLevel {
  id: LevelId;
  title: string;
  subtitle: string;
  mechanic: GameMechanic;
  items: GameItem[];
  unlockMessage: string;
  ctaLabel: string;
  imageUrl?: string;
}

export interface CarouselState {
  currentIndex: number;
  answeredIds: string[];
  statuses: Record<string, QuizStatus>;
}

export interface TapConnectState {
  selectedImageId: string | null;
  selectedWordId: string | null;
  lockedPairs: Array<{ imageId: string; wordId: string }>;
  incorrectPair: { imageId: string; wordId: string } | null;
  statuses: Record<string, QuizStatus>;
}

export interface FlipCardState {
  flippedIds: string[];
  solvedIds: string[];
  statuses: Record<string, QuizStatus>;
}

export interface GameSession {
  levelId: LevelId;
  score: number;
  totalItems: number;
  completedAt: Date | null;
  isComplete: boolean;
}

export interface WhatsAppPayload {
  phoneNumber: string;
  message: string;
}

export interface LeadFormData {
  email: string;
  name?: string;
}

export interface LeadFormErrors {
  email?: string;
  name?: string;
}

export interface VideoModalState {
  isOpen: boolean;
  videoUrl: string;
}

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  type: 'text' | 'video';
  videoUrl?: string;
  avatarInitials: string;
  avatarColor: string;
}

export interface RoadmapStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
  isHighlighted: boolean;
}
