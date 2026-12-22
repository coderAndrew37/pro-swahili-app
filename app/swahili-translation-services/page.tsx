import {
  LandingPage,
  type LandingContent,
} from "@/components/sections/LandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English–Swahili Translation & Transcription Services",
  description:
    "English to Swahili and Swahili to English translation and transcription for documents, audio and video, by a native Kenyan speaker. Request a quote.",
  alternates: { canonical: "/swahili-translation-services" },
  openGraph: {
    title: "English–Swahili Translation & Transcription Services",
    description:
      "English to Swahili and Swahili to English translation and transcription for documents, audio and video, by a native Kenyan speaker. Request a quote.",
    url: "/swahili-translation-services",
  },
};

const CONTENT: LandingContent = {
  path: "/swahili-translation-services",
  serviceName: "English-Swahili Translation and Transcription",
  eyebrow: "Translation and transcription",
  title: "English–Swahili translation",
  accent: "that reads naturally.",
  intro:
    "Send me your document, audio or video. I translate between English and Swahili and transcribe recordings, with the meaning and tone your readers expect.",
  ctaLabel: "Request a quote",
  whatsappMessage:
    "Habari Divinar, I'd like a quote for a translation or transcription project.",
  priceNote: "Priced per project after I've seen your material",
  benefitsTitle: "What I can help with",
  benefits: [
    {
      title: "Document translation",
      body: "English to Swahili and Swahili to English.",
    },
    {
      title: "Audio and video",
      body: "Transcription of recordings, with translation if you need it.",
    },
    {
      title: "Native Kenyan Swahili",
      body: "Wording that sounds natural to Kenyan readers and listeners.",
    },
    {
      title: "Direct contact",
      body: "You deal with me, the person doing the work.",
    },
  ],
  stepsTitle: "How to get a quote",
  steps: [
    {
      title: "Send the details",
      body: "Share the file type, length, languages and your deadline.",
    },
    {
      title: "Get your quote",
      body: "I confirm the price and delivery date before starting.",
    },
    {
      title: "Receive your work",
      body: "Check it and send me any questions.",
    },
  ],
  faq: [
    {
      id: "swahili-translation-services-1",
      question: "Which languages do you translate?",
      answer: "English to Swahili and Swahili to English.",
    },
    {
      id: "swahili-translation-services-2",
      question: "Can you transcribe audio and video?",
      answer:
        "Yes. Tell me the length of the recording and whether you also need a translation.",
    },
    {
      id: "swahili-translation-services-3",
      question: "How much does translation cost?",
      answer:
        "It depends on the length, the material and your deadline. Send the details for a quote.",
    },
    {
      id: "swahili-translation-services-4",
      question: "How long does a project take?",
      answer:
        "I'll confirm a delivery date with your quote, before any work starts.",
    },
  ],
  related: [
    { href: "/about", label: "About Divinar" },
    { href: "/", label: "Swahili lessons online" },
  ],
  closingTitle: "Have something to translate?",
  closingText: "Tell me what it is, how long it is and when you need it.",
};

export default function SwahiliTranslationPage() {
  return <LandingPage content={CONTENT} />;
}
