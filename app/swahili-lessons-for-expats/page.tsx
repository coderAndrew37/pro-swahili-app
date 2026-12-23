// app/swahili-lessons-for-expats/page.tsx
import type { Metadata } from "next";
import {
  LandingPage,
  type LandingContent,
} from "@/components/sections/LandingPage";
import { ROUTES } from "@/lib/constants/routes";

export const metadata: Metadata = {
  title: "Swahili Lessons for Expats & Diplomats in Kenya",
  description:
    "Online Swahili lessons for diplomats, foreign spouses and expats in Kenya. Learn greetings, market and work Swahili, live with a native teacher.",
  alternates: { canonical: ROUTES.expats },
  openGraph: {
    title: "Swahili Lessons for Expats & Diplomats in Kenya",
    description:
      "Online Swahili lessons for diplomats, foreign spouses and expats in Kenya. Learn greetings, market and work Swahili, live with a native teacher.",
    url: ROUTES.expats,
    images: [
      {
        url: "/home-hero.jpg",
        width: 1200,
        height: 1500,
        alt: "Divinar Nyangarisa teaching online Swahili lessons for expats and diplomats",
      },
    ],
  },
};

const CONTENT: LandingContent = {
  path: ROUTES.expats,
  breadcrumbLabel: "Swahili Lessons for Expats",
  serviceName: "Swahili Lessons for Expats and Diplomats",
  serviceDescription:
    "Live 1-on-1 online Swahili lessons tailored for diplomats, foreign spouses and expats living in or relocating to Kenya.",
  priceUsd: 30,
  pricingHref: `${ROUTES.pricing}#adults`,
  eyebrow: "For expats, diplomats and spouses",
  title: "Living in Kenya?",
  accent: "Join the conversation.",
  intro:
    "Greet your neighbours, get around town and feel at ease with colleagues or in-laws. I teach the Swahili your week in Kenya asks of you.",
  image: "/home-hero.jpg", // Swap for a dedicated expat/diplomat photo in public/ when ready
  imageAlt:
    "Divinar Nyangarisa teaching online Swahili lessons for expats and diplomats",
  ctaLabel: "Book a discovery call",
  whatsappMessage:
    "Habari Divinar, I'm living in (or moving to) Kenya and would like Swahili lessons.",
  priceNote: "$30 per one-on-one session · No long-term contract",
  benefitsTitle: "Swahili for your life in Kenya",
  benefits: [
    {
      title: "Everyday situations",
      body: "Greetings, markets, transport and introductions, practised out loud.",
    },
    {
      title: "Work and official events",
      body: "Formal Swahili and etiquette for meetings and diplomatic functions.",
    },
    {
      title: "Family and community",
      body: "How to greet elders, what to say at gatherings and why it matters.",
    },
    {
      title: "Time that suits you",
      body: "Evening and weekend lessons on Google Meet, before or after you arrive.",
    },
  ],
  agendaTitle: "What a typical session covers",
  agenda: [
    {
      label: "Real-life warm-up",
      detail:
        "Quick practice on greetings, small talk and any phrases you ran into during the week in Nairobi or abroad.",
    },
    {
      label: "Situational role-play",
      detail:
        "Targeted dialogues for your actual context—diplomatic events, office meetings, errands or family gatherings.",
    },
    {
      label: "Cultural notes & replay",
      detail:
        "Why Kenyans phrase things a certain way, plus session recordings and WhatsApp help between classes.",
    },
  ],
  stepsTitle: "Your first steps",
  steps: [
    {
      title: "Tell me why you're learning",
      body: "A posting, a move or a new family: each needs different words.",
    },
    {
      title: "Join a discovery call",
      body: "We check your level and pick what you need first.",
    },
    {
      title: "Practise and use it",
      body: "Take your lesson into the week and bring back your questions.",
    },
  ],
  faq: [
    {
      id: "swahili-lessons-for-expats-1",
      question: "Can I start before I move to Kenya?",
      answer:
        "Yes. Lessons are on Google Meet, so you can begin from wherever you are.",
    },
    {
      id: "swahili-lessons-for-expats-2",
      question: "Do I need any Swahili already?",
      answer:
        "No. We start with greetings and the phrases you'll use straight away.",
    },
    {
      id: "swahili-lessons-for-expats-3",
      question: "Can you teach formal Swahili for diplomatic work?",
      answer:
        "Yes. We cover formal vocabulary and etiquette once you have the basics you need, or alongside them.",
    },
    {
      id: "swahili-lessons-for-expats-4",
      question: "How much do lessons cost?",
      answer:
        "A one-on-one lesson is $30 per session for adults. You pay per session.",
    },
    {
      id: "swahili-lessons-for-expats-5",
      question: "Can I message you when I get stuck between lessons?",
      answer:
        "Yes. WhatsApp support is included if you need a quick phrasing check before a meeting, trip or family visit.",
    },
  ],
  related: [
    { href: ROUTES.whoWeServe, label: "Who I teach" },
    { href: ROUTES.group, label: "Group Swahili lessons" },
    { href: ROUTES.pricing, label: "Lesson prices" },
  ],
  closingTitle: "Feel more at home in Kenya",
  closingText:
    "Tell me what you need Swahili for, and I'll suggest where to start.",
};

export default function SwahiliForExpatsPage() {
  return <LandingPage content={CONTENT} />;
}
