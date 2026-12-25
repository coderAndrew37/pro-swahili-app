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
    name: "Learners Under 18",
    ageRange: "Ages 6 – 17",
    price: "$30",
    unit: "per 50-minute lesson",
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
    name: "Adult Learners",
    ageRange: "18+ years",
    price: "$40",
    unit: "per 50-minute lesson",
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
    body: "Meet me live on Google Meet, one-on-one. No combined classes.",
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
    question: "How much do online Swahili lessons cost?",
    answer:
      "Each one-on-one lesson is $30 for learners under 18 and $40 for adults, in US dollars.",
  },
  {
    id: "pf-2",
    question: "How long is a Swahili lesson?",
    answer:
      "A lesson is 50 minutes. For learners with ADHD, I offer two 30-minute sessions spaced apart.",
  },
  {
    id: "pf-3",
    question: "Do you offer group classes?",
    answer: "No. All lessons are one-on-one, with no combined classes.",
  },
  {
    id: "pf-4",
    question: "Is there a free trial?",
    answer:
      "No. We start with a discovery call about your level and goals. Your first lesson is a full lesson at the standard rate.",
  },
  {
    id: "pf-5",
    question: "Is payment upfront or after the lesson?",
    answer:
      "Message me on WhatsApp and I'll confirm the payment terms before you book.",
  },
  {
    id: "pf-6",
    question: "What payment methods are accepted?",
    answer:
      "Message me on WhatsApp and I'll confirm how you can pay from your country and in your currency.",
  },
  {
    id: "pf-7",
    question: "Can I book multiple lessons in advance?",
    answer:
      "Message me on WhatsApp to ask about booking a block of lessons ahead.",
  },
  {
    id: "pf-8",
    question: "Do you also offer translation and transcription?",
    answer:
      "Yes. Message me on WhatsApp or email divinarnyangarisa@gmail.com to discuss your project.",
  },
  {
    id: "pf-9",
    question: "What if I need to cancel or reschedule?",
    answer:
      "Message me on WhatsApp as early as you can, and we'll look for another time.",
  },
] as const;
