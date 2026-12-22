export interface RatePlan {
  id: "children" | "adults";
  name: string;
  ageRange: string;
  price: string;
  unit: string;
  features: readonly string[];
  isFeatured: boolean;
}

export const PLANS: readonly RatePlan[] = [
  {
    id: "children",
    name: "Children",
    ageRange: "6 – 18 years",
    price: "$20",
    unit: "per session",
    features: [
      "Live one-on-one lesson on Google Meet",
      "A patient pace that suits your child",
      "Your child learns the culture with the words",
      "WhatsApp updates so you see their progress",
    ],
    isFeatured: false,
  },
  {
    id: "adults",
    name: "Adults",
    ageRange: "18+ years",
    price: "$30",
    unit: "per session",
    features: [
      "Live one-on-one lesson on Google Meet",
      "Practise conversations you'll really have",
      "Formal Swahili if your work needs it",
      "Shaped around your travel, work or family",
    ],
    isFeatured: true,
  },
] as const;

export const INCLUDED = [
  {
    title: "Live lessons with me",
    body: "Meet me live on Google Meet, one-on-one or in a group.",
  },
  {
    title: "Lessons built around your goals",
    body: "Skip the fixed textbook. Tell me why you're learning and we'll work on that.",
  },
  {
    title: "Swahili as Kenyans speak it",
    body: "Pick up the rhythm, accent and idiom from a native speaker.",
  },
  {
    title: "Help between lessons",
    body: "Stuck on a word or need a new time? Send me a WhatsApp message.",
  },
  {
    title: "Start at your level",
    body: "Come with no Swahili or plenty of it. We move at the pace that suits you.",
  },
  {
    title: "Need something translated?",
    body: "I also translate and transcribe Swahili. Message me about your project.",
  },
] as const;

export const PRICING_FAQ = [
  {
    id: "pf-1",
    question: "How much does a lesson cost?",
    answer:
      "One-on-one lessons are $20 for children (6–18) and $30 for adults (18+), in US dollars wherever you live. Message me for group rates.",
  },
  {
    id: "pf-2",
    question: "Is there a free trial?",
    answer:
      "No. We start with a discovery call about your level and goals. Your first lesson is a full class at the standard rate.",
  },
  {
    id: "pf-3",
    question: "Is payment upfront or after the lesson?",
    answer:
      "Message me on WhatsApp and I'll confirm the payment terms before you book.",
  },
  {
    id: "pf-4",
    question: "What payment methods are accepted?",
    answer:
      "Message me on WhatsApp and I'll confirm how you can pay from your country and in your currency.",
  },
  {
    id: "pf-5",
    question: "Can I book multiple sessions in advance?",
    answer:
      "Message me on WhatsApp to ask about booking a block of lessons ahead.",
  },
  {
    id: "pf-6",
    question: "Is the $20 rate for all children under 18?",
    answer:
      "Yes. Children pay $20 from age 6. From 18, you pay the adult rate.",
  },
  {
    id: "pf-7",
    question: "Do diplomats and foreign spouses pay the adult rate?",
    answer:
      "Yes. Your one-on-one rate is the standard adult rate of $30 per session.",
  },
  {
    id: "pf-8",
    question: "Do you also offer translation and transcription?",
    answer:
      "Yes. I translate and transcribe as well as teach. Message me on WhatsApp or email divinarogari@gmail.com to discuss a project.",
  },
  {
    id: "pf-9",
    question: "What if I need to cancel or reschedule?",
    answer:
      "Message me on WhatsApp as early as you can, and we'll look for another time.",
  },
] as const;
