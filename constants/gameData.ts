import type {
  GameLevel,
  AccordionItem,
  Testimonial,
  RoadmapStep,
} from '@/types/game';
import { WHATSAPP_NUMBER } from './contactDetails';

export const WHATSAPP_PHONE = WHATSAPP_NUMBER
export const WHATSAPP_MESSAGES = {
  level1Complete:
    'Habari! I just completed Level 1 of the Swahili game and I want to book a  lesson!',
  level3Lock:
    'Habari! I want to unlock Level 3 and book a live coaching session!',
  general: 'Habari! I am interested in learning Swahili with a native coach.',
} as const;

export const CONTACT_EMAIL = 'coach@swahiliplatform.com';

export const GAME_LEVELS: readonly GameLevel[] = [
  {
    id: 1,
    title: 'Chakula — Food',
    subtitle: 'Match the image to the Swahili word',
    mechanic: 'carousel',
    unlockMessage:
      'Hongera! You recognise Kenyan food like a local. Ready for the next challenge?',
    ctaLabel: 'Book Your Coaching Session',
    items: [
      {
        id: 'embe',
        swahili: 'Embe',
        english: 'Mango',
        emoji: '🥭',
        imageAlt: 'A ripe golden mango',
        category: 'fruit',
        imageUrl: 'https://picsum.photos/seed/embe/200/200',
      },
      {
        id: 'samaki',
        swahili: 'Samaki',
        english: 'Fish',
        emoji: '🐟',
        imageAlt: 'Fresh tilapia fish on a wooden board',
        category: 'protein',
        imageUrl: 'https://picsum.photos/seed/samaki/200/200',
      },
      {
        id: 'chai',
        swahili: 'Chai',
        english: 'Tea',
        emoji: '🍵',
        imageAlt: 'A steaming cup of spiced Kenyan chai',
        category: 'drink',
        imageUrl: 'https://picsum.photos/seed/chai/200/200',
      },
    ],
  },
  {
    id: 2,
    title: 'Nyumbani — At Home',
    subtitle: 'Connect the image with the correct Swahili label',
    mechanic: 'tap-connect',
    unlockMessage:
      'Vizuri sana! You know your way around a Swahili home. One more level to go!',
    ctaLabel: 'Save My Progress',
    items: [
      {
        id: 'kikombe',
        swahili: 'Kikombe',
        english: 'Cup',
        emoji: '☕',
        imageAlt: 'A ceramic mug on a kitchen counter',
        category: 'kitchenware',
        imageUrl: 'https://picsum.photos/seed/kikombe/200/200',
      },
      {
        id: 'meza',
        swahili: 'Meza',
        english: 'Table',
        emoji: '🪑',
        imageAlt: 'A wooden dining table',
        category: 'furniture',
        imageUrl: 'https://picsum.photos/seed/meza/200/200',
      },
      {
        id: 'nyumba',
        swahili: 'Nyumba',
        english: 'House',
        emoji: '🏠',
        imageAlt: 'A traditional East African home',
        category: 'building',
        imageUrl: 'https://picsum.photos/seed/nyumba/200/200',
      },
    ],
  },
  {
    id: 3,
    title: 'Vitendo — Actions',
    subtitle: 'Flip the card to reveal the Swahili verb',
    mechanic: '3d-flip',
    unlockMessage:
      'Bora kabisa! You are speaking Swahili like a true Mkenya!',
    ctaLabel: 'Book Your Coaching Session',
    items: [
      {
        id: 'kula',
        swahili: 'Kula',
        english: 'To Eat',
        emoji: '🍽️',
        imageAlt: 'A person enjoying a meal',
        category: 'daily-action',
        imageUrl: 'https://picsum.photos/seed/kula/200/200',
      },
      {
        id: 'kunywa',
        swahili: 'Kunywa',
        english: 'To Drink',
        emoji: '🥤',
        imageAlt: 'A person drinking water',
        category: 'daily-action',
        imageUrl: 'https://picsum.photos/seed/kunywa/200/200',
      },
      {
        id: 'lala',
        swahili: 'Lala',
        english: 'To Sleep',
        emoji: '😴',
        imageAlt: 'A person resting peacefully',
        category: 'daily-action',
        imageUrl: 'https://picsum.photos/seed/lala/200/200',
      },
    ],
  },
] as const;

export const FAQ_ITEMS: readonly AccordionItem[] = [
  {
    id: 'faq-1',
    question: 'Do I need any prior Swahili knowledge to start?',
    answer:
      'Absolutely not. Our curriculum is designed for complete beginners. You will start with everyday vocabulary and build naturally into full conversations — the same way a child learns their mother tongue.',
  },
  {
    id: 'faq-2',
    question: 'How are the live sessions structured?',
    answer:
      'Each 60-minute session runs on Google Meet with a native Kenyan coach. You get real-time pronunciation feedback, cultural context, and a personalised lesson plan that adapts to your pace and goals.',
  },
  {
    id: 'faq-3',
    question: 'What happens after I complete the free games?',
    answer:
      'The games are your entry point. After completing all three levels, you will be guided to book a free 30-minute trial session with one of our coaches to map out your full learning journey.',
  },
  {
    id: 'faq-4',
    question: 'Are sessions recorded so I can review them?',
    answer:
      'Yes. Every session is recorded and uploaded to your private ClassDojo portfolio within 24 hours. You can rewatch any lesson, review whiteboard notes, and track your vocabulary growth over time.',
  },
  {
    id: 'faq-5',
    question: 'What is the recommended session frequency?',
    answer:
      'We recommend 2 to 3 sessions per week for consistent progress. Most students reach conversational fluency in 3 to 6 months with this cadence — faster if you also practise using our game modules between sessions.',
  },
] as const;

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Sarah Mitchell',
    location: 'London, UK',
    quote:
      'Within three months I was having real conversations with my Kenyan colleagues. The coaching style is warm, patient, and remarkably effective.',
    rating: 5,
    type: 'text',
    avatarInitials: 'SM',
    avatarColor: '#004AAD',
  },
  {
    id: 'testimonial-2',
    name: 'James Okonkwo',
    location: 'Lagos, Nigeria',
    quote:
      'I needed Swahili for a business expansion into East Africa. The cultural context the coaches provide is as valuable as the language itself.',
    rating: 5,
    type: 'text',
    avatarInitials: 'JO',
    avatarColor: '#FF9F00',
  },
  {
    id: 'testimonial-3',
    name: 'Priya Sharma',
    location: 'Toronto, Canada',
    quote:
      'The games made learning feel effortless. By the time I started my first live session, I already had a solid vocabulary foundation.',
    rating: 5,
    type: 'text',
    avatarInitials: 'PS',
    avatarColor: '#004AAD',
  },
  {
    id: 'testimonial-4',
    name: 'David Andersson',
    location: 'Stockholm, Sweden',
    quote:
      'Nimefurahi sana! The interactive whiteboard sessions are unlike any language app I have tried. This is real teaching.',
    rating: 5,
    type: 'video',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    avatarInitials: 'DA',
    avatarColor: '#FF9F00',
  },
] as const;

export const PHONE_KE = '+254 725 646 544';
export const PHONE_US = '+1 (205) 417-7673';

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    id: 'message',
    icon: '💬',
    stepNumber: 1,
    title: 'Message Divinar',
    description: 'Reach out on WhatsApp and share your (or your child\u2019s) current Swahili level.',
    isHighlighted: false,
  },
  {
    id: 'book',
    icon: '📅',
    stepNumber: 2,
    title: 'Book Your Session',
    description: 'Pick a time that works for your timezone — evenings and weekends available.',
    isHighlighted: true,
  },
  {
    id: 'meet',
    icon: '🎥',
    stepNumber: 3,
    title: 'Join on Google Meet',
    description: 'Meet live, 1-on-1, for a focused, personalised Swahili lesson.',
    isHighlighted: false,
  },
  {
    id: 'practice',
    icon: '📈',
    stepNumber: 4,
    title: 'Practice & Progress',
    description: 'Keep practising between lessons with WhatsApp support and real conversation.',
    isHighlighted: false,
  },
];

export const buildWhatsAppUrl = (message: string): string => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
};

export const buildMailtoUrl = (subject: string, body: string): string => {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
