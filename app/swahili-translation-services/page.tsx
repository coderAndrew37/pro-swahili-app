// app/swahili-translation-services/page.tsx
import type { Metadata } from "next";
import {
  LandingPage,
  type LandingContent,
} from "@/components/sections/LandingPage";
import { ROUTES } from "@/lib/constants/routes";

export const metadata: Metadata = {
  title: "English–Swahili Translation & Transcription Services",
  description:
    "English to Swahili and Swahili to English translation and transcription for documents, audio and video, by a native Kenyan speaker. Request a quote.",
  alternates: { canonical: ROUTES.translation },
  openGraph: {
    title: "English–Swahili Translation & Transcription Services",
    description:
      "English to Swahili and Swahili to English translation and transcription for documents, audio and video, by a native Kenyan speaker. Request a quote.",
    url: ROUTES.translation,
    images: [
      {
        url: "/why-us.jpg",
        width: 1200,
        height: 1500,
        alt: "Divinar Nyangarisa, English–Swahili translator and transcriber",
      },
    ],
  },
};

const CONTENT: LandingContent = {
  path: ROUTES.translation,
  breadcrumbLabel: "Translation & Transcription",
  serviceName: "English-Swahili Translation and Transcription",
  serviceDescription:
    "Accurate English to Swahili and Swahili to English translation and audio/video transcription by a native Kenyan linguist with 10+ years of experience.",
  pricingHref: ROUTES.pricing,
  eyebrow: "Translation and transcription",
  title: "English–Swahili translation",
  accent: "that reads naturally.",
  intro:
    "Send me your document, audio or video. I translate between English and Swahili and transcribe recordings, with the meaning and tone your readers expect.",
  image: "/why-us.jpg", // Swap for a dedicated translation photo in public/ when ready
  imageAlt: "Divinar Nyangarisa, English–Swahili translator and transcriber",
  ctaLabel: "Request a quote",
  whatsappMessage:
    "Habari Divinar, I'd like a quote for a translation or transcription project.",
  priceNote: "Priced per project after I've seen your material",
  benefitsTitle: "What I can help with",
  benefits: [
    {
      title: "Document translation",
      body: "English to Swahili and Swahili to English for reports, articles, forms and everyday communications.",
    },
    {
      title: "Audio and video",
      body: "Clean, time-stamped transcription of recordings, with English or Swahili translation if you need it.",
    },
    {
      title: "Native Kenyan Swahili",
      body: "Wording that sounds natural to Kenyan and East African readers and listeners—never stiff literal translations.",
    },
    {
      title: "Direct contact",
      body: "You deal directly with me, the person doing the work, from quote to final delivery.",
    },
  ],
  agendaTitle: "How each project is handled",
  agenda: [
    {
      label: "Review & terminology check",
      detail:
        "I review your source material, audience and any preferred phrasing or glossaries before quoting.",
    },
    {
      label: "Human translation & transcription",
      detail:
        "Every file is translated or transcribed by hand for cultural nuance, tone and accuracy.",
    },
    {
      label: "Proofread & delivery",
      detail:
        "Final read-through against your original file, delivered in your preferred format on the agreed date.",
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
    {
      id: "swahili-translation-services-5",
      question: "What file formats do you accept?",
      answer:
        "Common document, audio and video formats such as DOCX, PDF, MP3, WAV and MP4. Send a note on WhatsApp if you have another format.",
    },
  ],
  related: [
    { href: ROUTES.whoWeServe, label: "Who we serve" },
    { href: ROUTES.home, label: "Swahili lessons online" },
    { href: ROUTES.pricing, label: "Lesson prices" },
  ],
  closingTitle: "Have something to translate?",
  closingText: "Tell me what it is, how long it is and when you need it.",
};

export default function SwahiliTranslationPage() {
  return <LandingPage content={CONTENT} />;
}
