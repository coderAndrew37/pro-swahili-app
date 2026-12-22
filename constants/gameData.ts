import type {
  GameLevel,
  AccordionItem,
  Testimonial,
  RoadmapStep,
} from "@/types/game";

/* ── GAME LEVELS ─────────────────────────────────────────────── */

export const GAME_LEVELS: readonly GameLevel[] = [
  {
    id: 1,
    title: "Chakula — Food",
    subtitle: "Learn Swahili food words: match each picture to its name",
    mechanic: "carousel",
    unlockMessage:
      "Hongera! You just learned embe, samaki and chai. Next, the words you use at home.",
    ctaLabel: "Book a discovery call",
    items: [
      {
        id: "embe",
        swahili: "Embe",
        english: "Mango",
        emoji: "🥭",
        imageAlt: "A ripe golden mango",
        category: "fruit",
        imageUrl: "https://picsum.photos/seed/embe/200/200",
      },
      {
        id: "samaki",
        swahili: "Samaki",
        english: "Fish",
        emoji: "🐟",
        imageAlt: "Fresh tilapia fish on a wooden board",
        category: "protein",
        imageUrl: "https://picsum.photos/seed/samaki/200/200",
      },
      {
        id: "chai",
        swahili: "Chai",
        english: "Tea",
        emoji: "🍵",
        imageAlt: "A steaming cup of spiced Kenyan chai",
        category: "drink",
        imageUrl: "https://picsum.photos/seed/chai/200/200",
      },
    ],
  },
  {
    id: 2,
    title: "Nyumbani — At Home",
    subtitle: "Swahili words for home: tap a picture, then its name",
    mechanic: "tap-connect",
    unlockMessage:
      "Vizuri sana! Kikombe, meza, nyumba. One more level: action words.",
    ctaLabel: "Save my progress",
    items: [
      {
        id: "kikombe",
        swahili: "Kikombe",
        english: "Cup",
        emoji: "☕",
        imageAlt: "A ceramic mug on a kitchen counter",
        category: "kitchenware",
        imageUrl: "https://picsum.photos/seed/kikombe/200/200",
      },
      {
        id: "meza",
        swahili: "Meza",
        english: "Table",
        emoji: "🪑",
        imageAlt: "A wooden dining table",
        category: "furniture",
        imageUrl: "https://picsum.photos/seed/meza/200/200",
      },
      {
        id: "nyumba",
        swahili: "Nyumba",
        english: "House",
        emoji: "🏠",
        imageAlt: "A traditional East African home",
        category: "building",
        imageUrl: "https://picsum.photos/seed/nyumba/200/200",
      },
    ],
  },
  {
    id: 3,
    title: "Vitendo — Actions",
    subtitle: "Swahili verbs: flip each card to see how to say it",
    mechanic: "3d-flip",
    unlockMessage:
      "Bora kabisa! You know nine Swahili words. Now come and say them out loud with me.",
    ctaLabel: "Book a discovery call",
    items: [
      {
        id: "kula",
        swahili: "Kula",
        english: "To Eat",
        emoji: "🍽️",
        imageAlt: "A person enjoying a meal",
        category: "daily-action",
        imageUrl: "https://picsum.photos/seed/kula/200/200",
      },
      {
        id: "kunywa",
        swahili: "Kunywa",
        english: "To Drink",
        emoji: "🥤",
        imageAlt: "A person drinking water",
        category: "daily-action",
        imageUrl: "https://picsum.photos/seed/kunywa/200/200",
      },
      {
        id: "lala",
        swahili: "Lala",
        english: "To Sleep",
        emoji: "😴",
        imageAlt: "A person resting peacefully",
        category: "daily-action",
        imageUrl: "https://picsum.photos/seed/lala/200/200",
      },
    ],
  },
] as const;

/* ── FAQ ─────────────────────────────────────────────────────── */

export const FAQ_ITEMS: readonly AccordionItem[] = [
  {
    id: "faq-1",
    question: "Can I learn Swahili online as a complete beginner?",
    answer:
      "Yes. You don't need a single word to start. We begin with greetings and everyday words, then build them into sentences you can use in real conversation.",
  },
  {
    id: "faq-2",
    question: "What happens in an online Swahili lesson?",
    answer:
      "We meet live on Google Meet, one-on-one or in a group. You speak, I correct your pronunciation as you go, and I explain the culture behind the words. I plan each lesson around your pace and your goals.",
  },
  {
    id: "faq-3",
    question: "How do I start Swahili lessons?",
    answer:
      "Book a discovery call with me. We'll talk about why you're learning, check your level and plan your first lessons. You can also warm up with the three free word games.",
  },
  {
    id: "faq-4",
    question: "Can I rewatch my Swahili lessons?",
    answer:
      "Yes. I record every session and add it to your private portfolio within 24 hours, so you can replay it, review your notes and see your vocabulary grow.",
  },
  {
    id: "faq-5",
    question: "How long does it take to learn conversational Swahili?",
    answer:
      "It depends on where you start and how much you practise. I recommend two to three lessons a week, with short practice in between. On our discovery call, I'll give you an honest idea of what to expect.",
  },
  {
    id: "faq-6",
    question: "How much do online Swahili lessons cost?",
    answer:
      "Lessons are $20 per session for children (6–18) and $30 for adults, one-on-one. There is no subscription: you pay per session. Message me for group lesson rates.",
  },
  {
    id: "faq-7",
    question: "Do you teach Swahili to children?",
    answer:
      "Yes. I teach both children and adults. Message me with your child's age and current level, and we'll start from there.",
  },
] as const;

/* ── TESTIMONIALS ────────────────────────────────────────────── */

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Sarah Mitchell",
    location: "London, UK",
    quote:
      "Within three months I was having real conversations with my Kenyan colleagues. The coaching style is warm, patient, and remarkably effective.",
    rating: 5,
    type: "text",
    avatarInitials: "SM",
    avatarColor: "var(--accent)",
  },
  {
    id: "testimonial-2",
    name: "James Okonkwo",
    location: "Lagos, Nigeria",
    quote:
      "I needed Swahili for a business expansion into East Africa. The cultural context Divinar provides is as valuable as the language itself.",
    rating: 5,
    type: "text",
    avatarInitials: "JO",
    avatarColor: "var(--accent)",
  },
  {
    id: "testimonial-3",
    name: "Priya Sharma",
    location: "Toronto, Canada",
    quote:
      "The games made learning feel effortless. By the time I started my first live session, I already had a solid vocabulary foundation.",
    rating: 5,
    type: "text",
    avatarInitials: "PS",
    avatarColor: "var(--accent)",
  },
  {
    id: "testimonial-4",
    name: "David Andersson",
    location: "Stockholm, Sweden",
    quote:
      "Nimefurahi sana! The interactive whiteboard sessions are unlike any language app I have tried. This is real teaching.",
    rating: 5,
    type: "video",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    avatarInitials: "DA",
    avatarColor: "var(--accent)",
  },
] as const;

/* ── ROADMAP ─────────────────────────────────────────────────── */

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    id: "message",
    icon: "💬",
    stepNumber: 1,
    title: "Send me a message",
    description:
      "Tell me on WhatsApp who is learning, you or your child, and how much Swahili they know.",
    isHighlighted: false,
  },
  {
    id: "book",
    icon: "📅",
    stepNumber: 2,
    title: "Pick your lesson time",
    description:
      "Choose a time that suits your timezone. I have evening and weekend slots.",
    isHighlighted: true,
  },
  {
    id: "meet",
    icon: "🎥",
    stepNumber: 3,
    title: "Meet me on Google Meet",
    description: "We learn live, one-on-one or in a group.",
    isHighlighted: false,
  },
  {
    id: "practice",
    icon: "📈",
    stepNumber: 4,
    title: "Practise and improve",
    description:
      "Use your Swahili between lessons. I'm on WhatsApp when you get stuck.",
    isHighlighted: false,
  },
];
