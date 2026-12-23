// app/group-swahili-lessons/page.tsx
import type { Metadata } from "next";
import {
  LandingPage,
  type LandingContent,
} from "@/components/sections/LandingPage";
import { ROUTES } from "@/lib/constants/routes";

export const metadata: Metadata = {
  title: "Online Group Swahili Lessons on Google Meet",
  description:
    "Learn Swahili with others in live online group lessons on Google Meet, taught by a TSC-registered native Kenyan teacher. Ask about group rates.",
  alternates: { canonical: ROUTES.group },
  openGraph: {
    title: "Online Group Swahili Lessons on Google Meet",
    description:
      "Learn Swahili with others in live online group lessons on Google Meet, taught by a TSC-registered native Kenyan teacher. Ask about group rates.",
    url: ROUTES.group,
    images: [
      {
        url: "/div-potrait-3.jpg",
        width: 1200,
        height: 1500,
        alt: "Divinar Nyangarisa leading an online group Swahili lesson",
      },
    ],
  },
};

const CONTENT: LandingContent = {
  path: ROUTES.group,
  breadcrumbLabel: "Group Swahili Lessons",
  serviceName: "Online Group Swahili Lessons",
  serviceDescription:
    "Live online group Swahili lessons on Google Meet for peers, families and teams, taught by Divinar Nyangarisa, a native Kenyan TSC-registered teacher.",
  pricingHref: ROUTES.pricing,
  eyebrow: "Group lessons",
  title: "Learn Swahili together,",
  accent: "live on Google Meet.",
  intro:
    "Practise real conversations with other people, not just a screen. I lead the lesson, help you speak and correct you kindly.",
  image: "/div-potrait-3.jpg", // Swap for a dedicated group/classroom photo in public/ when ready
  imageAlt: "Divinar Nyangarisa leading an online group Swahili lesson",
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
  agendaTitle: "How a group session flows",
  agenda: [
    {
      label: "Group warm-up",
      detail:
        "Everyone opens with greetings, quick check-ins and a rapid review of core phrases.",
    },
    {
      label: "Guided pair & group drills",
      detail:
        "Structured dialogues and turn-taking so you hear multiple accents and build confidence speaking out loud.",
    },
    {
      label: "Corrections & recap",
      detail:
        "Shared pronunciation notes, cultural context and a clear takeaway to practise before the next call.",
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
    {
      id: "group-swahili-lessons-5",
      question: "Do I need to be matched by proficiency level?",
      answer:
        "Yes—share your current comfort level on WhatsApp so we place you in a cohort or private group that fits.",
    },
  ],
  related: [
    { href: ROUTES.pricing, label: "One-on-one prices" },
    { href: ROUTES.howItWorks, label: "How lessons work" },
    { href: ROUTES.games, label: "Interactive Swahili games" },
  ],
  closingTitle: "Ready to practise with others?",
  closingText: "Send me your level and timezone, and I'll share the options.",
};

export default function GroupLessonsPage() {
  return <LandingPage content={CONTENT} />;
}
