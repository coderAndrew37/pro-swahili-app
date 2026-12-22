import {
  LandingPage,
  type LandingContent,
} from "@/components/sections/LandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Swahili Lessons for Kids (Ages 6–18)",
  description:
    "Live online Swahili lessons for children aged 6–18 with a TSC-registered Kenyan teacher. Help your child talk with family. $20 a one-on-one session.",
  alternates: { canonical: "/swahili-lessons-for-kids" },
  openGraph: {
    title: "Online Swahili Lessons for Kids (Ages 6–18)",
    description:
      "Live online Swahili lessons for children aged 6–18 with a TSC-registered Kenyan teacher. Help your child talk with family. $20 a one-on-one session.",
    url: "/swahili-lessons-for-kids",
  },
};

const CONTENT: LandingContent = {
  path: "/swahili-lessons-for-kids",
  serviceName: "Online Swahili Lessons for Kids",
  eyebrow: "For children aged 6–18",
  title: "Swahili lessons that help your child",
  accent: "talk to family.",
  intro:
    "Growing up far from Kenya shouldn't mean needing a translator to chat with grandma. I teach your child live on Google Meet, from their very first word.",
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
  ],
  related: [
    { href: "/games", label: "Try the free Swahili word games" },
    { href: "/group-swahili-lessons", label: "Group Swahili lessons" },
    { href: "/pricing", label: "Lesson prices" },
  ],
  closingTitle: "Help your child say it in Swahili",
  closingText:
    "Tell me your child's age and your goal for them. We'll start from there.",
};

export default function SwahiliForKidsPage() {
  return <LandingPage content={CONTENT} />;
}
