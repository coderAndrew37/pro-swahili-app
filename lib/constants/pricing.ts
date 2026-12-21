export interface RatePlan {
  id: "children" | "adults";
  name: string;
  ageRange: string;
  price: string;
  unit: string;
  features: readonly string[];
  isFeatured: boolean;
}

// TODO: confirm per-session vs per-hour with Divinar before launch.
export const PLANS: readonly RatePlan[] = [
  {
    id: "children",
    name: "Children",
    ageRange: "6 – 18 years",
    price: "$20",
    unit: "per session",
    features: [
      "Live 1-on-1 video lesson",
      "Beginner, Intermediate, or Advanced",
      "Patient, child-friendly pace",
      "WhatsApp support between lessons",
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
      "Live 1-on-1 video lesson",
      "Beginner, Intermediate, or Advanced",
      "Practical, conversational focus",
      "WhatsApp support between lessons",
    ],
    isFeatured: true,
  },
] as const;

export const PRICING_CHECKLIST = [
  "No subscriptions or contracts",
  "Pay per session, only when you book",
  "Flexible scheduling across timezones",
  "Beginner to Advanced — all ages",
] as const;
