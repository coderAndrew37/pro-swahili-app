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
      "Live 1-on-1 lesson on Google Meet",
      "Child-friendly, patient pace",
      "Cultural grounding alongside vocabulary",
      "WhatsApp updates for parents",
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
      "Live 1-on-1 lesson on Google Meet",
      "Practical, conversational focus",
      "Professional register for diplomats",
      "Flexible for travel, work, or personal use",
    ],
    isFeatured: true,
  },
] as const;

export const INCLUDED = [
  {
    title: "Live 1-on-1 session",
    body: "Every lesson is a live, focused conversation with Divinar on Google Meet — no group classes, no recordings.",
  },
  {
    title: "Curriculum built around your goals",
    body: "No fixed textbook to march through — lessons are shaped around why you are learning and how you will use the language.",
  },
  {
    title: "Native Kenyan pronunciation & idiom",
    body: "Learn Swahili as it is actually spoken in Kenya — rhythm, accent, and idiom from a native speaker.",
  },
  {
    title: "WhatsApp support between sessions",
    body: "Quick vocabulary questions, pronunciation checks, or scheduling — reachable between lessons, not just during them.",
  },
  {
    title: "Beginner to advanced — all covered",
    body: "From absolute zero to fluency refinement, sessions adapt to your current level and move at the pace that suits you.",
  },
  {
    title: "Translation & transcription also available",
    body: "Divinar also works professionally as a Swahili translator and transcriber — message separately for a project.",
  },
] as const;

export const PRICING_FAQ = [
  {
    id: "pf-1",
    question: "How much does a lesson cost?",
    answer:
      "Children (6–18): $20 per session. Adults (18+): $30 per session. Rates are set in USD regardless of where you are based.",
  },
  {
    id: "pf-2",
    question: "Is there a free trial?",
    answer:
      "No. Every session — including the first — is a paid lesson at the standard rate. This keeps your first lesson a full, focused class rather than a sales pitch.",
  },
  {
    id: "pf-3",
    question: "Is payment upfront or after the lesson?",
    answer:
      "Message Divinar directly on WhatsApp to confirm current payment terms before booking your first session.",
  },
  {
    id: "pf-4",
    question: "What payment methods are accepted?",
    answer:
      "Message Divinar on WhatsApp to confirm which payment methods are accepted for your country and currency.",
  },
  {
    id: "pf-5",
    question: "Can I book multiple sessions in advance?",
    answer:
      "Message Divinar on WhatsApp to ask about booking a block of sessions ahead of time.",
  },
  {
    id: "pf-6",
    question: "Is the $20 rate for all children under 18?",
    answer:
      "Yes — the $20 children's rate applies to all students aged 6 through 18. Learners 18 and over are billed at the adult rate.",
  },
  {
    id: "pf-7",
    question: "Do diplomats and foreign spouses pay the adult rate?",
    answer:
      "Yes. Diplomats, embassy staff, and foreign spouses are billed at the standard adult rate of $30 per session.",
  },
  {
    id: "pf-8",
    question: "Do you also offer translation and transcription?",
    answer:
      "Yes. Divinar works professionally as a Swahili translator and transcriber alongside teaching. Message separately on WhatsApp or email divinarogari@gmail.com to discuss a project.",
  },
  {
    id: "pf-9",
    question: "What if I need to cancel or reschedule?",
    answer:
      "Message Divinar on WhatsApp as early as possible. She will advise on rescheduling based on current availability.",
  },
] as const;
