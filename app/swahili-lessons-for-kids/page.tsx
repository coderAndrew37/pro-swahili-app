// app/swahili-lessons-for-kids/page.tsx
import type { Metadata } from "next";
import {
  LandingPage,
  type LandingContent,
} from "@/components/sections/LandingPage";
import { ROUTES } from "@/lib/constants/routes";

export const metadata: Metadata = {
  title: "Online Swahili Lessons for Kids (Ages 6–18)",
  description:
    "Live online Swahili lessons for children aged 6–18 with a TSC-registered Kenyan teacher. Help your child talk with family. $20 a one-on-one session.",
  alternates: { canonical: ROUTES.kids },
  openGraph: {
    title: "Online Swahili Lessons for Kids (Ages 6–18)",
    description:
      "Live online Swahili lessons for children aged 6–18 with a TSC-registered Kenyan teacher. Help your child talk with family. $20 a one-on-one session.",
    url: ROUTES.kids,
    images: [
      {
        url: "/div-potrait-3.jpg",
        width: 1200,
        height: 1500,
        alt: "Divinar Nyangarisa leading an online Swahili lesson for kids",
      },
    ],
  },
};

const CONTENT: LandingContent = {
  path: ROUTES.kids,
  breadcrumbLabel: "Swahili Lessons for Kids",
  serviceName: "Online Swahili Lessons for Kids",
  serviceDescription:
    "Live one-on-one online Swahili lessons for children aged 6–18 taught on Google Meet by Divinar Nyangarisa, a native Kenyan TSC-registered teacher.",
  priceUsd: 20,
  pricingHref: `${ROUTES.pricing}#children`,
  eyebrow: "For children aged 6–18",
  title: "Swahili lessons that help your child",
  accent: "talk to family.",
  intro:
    "Growing up far from Kenya shouldn't mean needing a translator to chat with grandma. I teach your child live on Google Meet, from their very first word.",
  image: "/div-potrait-3.jpg",
  imageAlt: "Divinar Nyangarisa leading an online Swahili lesson for kids",
  ctaLabel: "Book a discovery call",
  whatsappMessage:
    "Habari Divinar, I'd like to talk about Swahili lessons for my child.",
  priceNote: "$20 per one-on-one session · No subscription",
  benefitsTitle: "What your child gets",
  benefits: [
    {
      title: "Lessons they can enjoy",
      body: "Short activities, games, songs and plenty of encouragement, matched to your child's age.",
    },
    {
      title: "Words for family life",
      body: "We practise greetings, respect for elders and the conversations your child will have with relatives.",
    },
    {
      title: "A start at their level",
      body: "No Swahili at home is fine. If they already understand some, we build on it.",
    },
    {
      title: "A qualified teacher",
      body: "I'm a native speaker, TSC registered, with over 10 years of teaching experience.",
    },
  ],
  agendaTitle: "What a typical session covers",
  agenda: [
    {
      label: "Warm-up & check-in",
      detail:
        "Quick greetings, mood check-ins and reviewing words from the last session so pronunciation sticks.",
    },
    {
      label: "Guided speaking & games",
      detail:
        "Age-calibrated prompts—visual flashcards and songs for ages 6–10, real-life dialogues for ages 11–18.",
    },
    {
      label: "Recap & WhatsApp notes",
      detail:
        "A short takeaway list for parents plus session recordings so your child can review between classes.",
    },
  ],
  stepsTitle: "How your child gets started",
  steps: [
    {
      title: "Tell me about your child",
      body: "Share their age, how much Swahili they know and who they want to talk to.",
    },
    {
      title: "Join a discovery call",
      body: "We agree goals and a time that works in your timezone.",
    },
    {
      title: "Start lessons",
      body: "Your child joins on Google Meet, and I update you on WhatsApp.",
    },
  ],
  faq: [
    {
      id: "swahili-lessons-for-kids-1",
      question: "What age can my child start Swahili lessons?",
      answer:
        "From age 6. If your child is younger, message me and we'll talk about options.",
    },
    {
      id: "swahili-lessons-for-kids-2",
      question: "My child speaks no Swahili. Is that a problem?",
      answer:
        "Not at all. We begin with family words and greetings, then build from there.",
    },
    {
      id: "swahili-lessons-for-kids-3",
      question: "Should a parent sit in on lessons?",
      answer:
        "For younger children, having you nearby usually helps. We'll agree what suits your child.",
    },
    {
      id: "swahili-lessons-for-kids-4",
      question: "How much do Swahili lessons for kids cost?",
      answer:
        "A one-on-one lesson is $20 per session for children aged 6–18. There is no subscription.",
    },
    {
      id: "swahili-lessons-for-kids-5",
      question: "Can my child replay lessons to review vocabulary?",
      answer:
        "Yes. Sessions are recorded so your child can revisit pronunciation and family phrases anytime.",
    },
    {
      id: "swahili-lessons-for-kids-6",
      question: "What if our family schedule changes?",
      answer:
        "We offer evening and weekend slots across timezones and coordinate rescheduling directly on WhatsApp.",
    },
  ],
  related: [
    { href: ROUTES.games, label: "Try the free Swahili word games" },
    { href: ROUTES.group, label: "Group Swahili lessons" },
    { href: ROUTES.pricing, label: "Lesson prices" },
  ],
  closingTitle: "Help your child say it in Swahili",
  closingText:
    "Tell me your child's age and your goal for them. We'll start from there.",
};

export default function SwahiliForKidsPage() {
  return <LandingPage content={CONTENT} />;
}
