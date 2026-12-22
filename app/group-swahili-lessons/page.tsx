import {
  LandingPage,
  type LandingContent,
} from "@/components/sections/LandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Group Swahili Lessons on Google Meet",
  description:
    "Learn Swahili with others in live online group lessons on Google Meet, taught by a TSC-registered native Kenyan teacher. Ask about group rates.",
  alternates: { canonical: "/group-swahili-lessons" },
  openGraph: {
    title: "Online Group Swahili Lessons on Google Meet",
    description:
      "Learn Swahili with others in live online group lessons on Google Meet, taught by a TSC-registered native Kenyan teacher. Ask about group rates.",
    url: "/group-swahili-lessons",
  },
};

const CONTENT: LandingContent = {
  path: "/group-swahili-lessons",
  serviceName: "Online Group Swahili Lessons",
  eyebrow: "Group lessons",
  title: "Learn Swahili together,",
  accent: "live on Google Meet.",
  intro:
    "Practise real conversations with other people, not just a screen. I lead the lesson, help you speak and correct you kindly.",
  ctaLabel: "Ask about group lessons",
  whatsappMessage:
    "Habari Divinar, I'd like to know about group Swahili lessons.",
  priceNote: "Message me for group rates and available times",
  benefitsTitle: "Why learn in a group",
  benefits: [
    {
      title: "More voices to practise with",
      body: "Ask, answer and respond to other learners as well as me.",
    },
    {
      title: "Company while you learn",
      body: "Hearing others try makes it easier to try yourself.",
    },
    {
      title: "A teacher leading you",
      body: "I'm a native speaker, TSC registered, with over 10 years of experience.",
    },
    {
      title: "Join from anywhere",
      body: "All you need is a phone, tablet or laptop with an internet connection.",
    },
  ],
  stepsTitle: "How to join",
  steps: [
    {
      title: "Send me a message",
      body: "Tell me your level, timezone and who wants to learn.",
    },
    {
      title: "Hear your options",
      body: "I'll share group rates and the times available.",
    },
    {
      title: "Join the call",
      body: "Open the Google Meet link and start speaking.",
    },
  ],
  faq: [
    {
      id: "group-swahili-lessons-1",
      question: "How much are group Swahili lessons?",
      answer:
        "Message me on WhatsApp and I'll send you the current group rates.",
    },
    {
      id: "group-swahili-lessons-2",
      question: "Can a family or team learn together?",
      answer:
        "Message me and tell me who wants to join, and I'll tell you what's possible.",
    },
    {
      id: "group-swahili-lessons-3",
      question: "Should I choose group or one-on-one?",
      answer:
        "Choose a group to practise with others. Choose one-on-one if you want every lesson planned around you.",
    },
    {
      id: "group-swahili-lessons-4",
      question: "Where do group lessons happen?",
      answer: "On Google Meet. I send the link before the lesson.",
    },
  ],
  related: [
    { href: "/pricing", label: "One-on-one prices" },
    { href: "/how-it-works", label: "How lessons work" },
  ],
  closingTitle: "Ready to practise with others?",
  closingText: "Send me your level and timezone, and I'll share the options.",
};

export default function GroupLessonsPage() {
  return <LandingPage content={CONTENT} />;
}
