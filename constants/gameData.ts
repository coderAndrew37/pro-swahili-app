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
    question: "Who is Divinar Nyangarisa?",
    answer:
      "I'm a native Kenyan Kiswahili tutor with a Master's in Swahili and Communication. I teach online with The Language Garage in New York and I'm affiliated with Howard University.",
  },
  {
    id: "faq-2",
    question: "Can foreigners learn Swahili online?",
    answer:
      "Yes. My lessons are made for foreigners, from complete beginners to advanced speakers, live on Google Meet.",
  },
  {
    id: "faq-3",
    question: "Why should I learn Swahili?",
    answer:
      "Swahili is Kenya's national language. It helps you connect with local people, get around in business and daily life, and appreciate Kenyan heritage.",
  },
  {
    id: "faq-4",
    question: "How much do online Swahili lessons cost?",
    answer:
      "Each one-on-one lesson is $30 for learners under 18 and $40 for adults.",
  },
  {
    id: "faq-5",
    question: "How long is each lesson?",
    answer:
      "A lesson is 50 minutes. For learners with ADHD, I offer two 30-minute sessions spaced apart.",
  },
  {
    id: "faq-6",
    question: "Do you offer group classes?",
    answer:
      "No. Lessons are one-on-one only, at beginner, intermediate or advanced level.",
  },
  {
    id: "faq-7",
    question: "Is there a free trial?",
    answer:
      "No. We start with a discovery call about your level and goals, and your first lesson is at the standard rate.",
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
    description:
      "We learn live and one-on-one, with a lesson planned around you.",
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
