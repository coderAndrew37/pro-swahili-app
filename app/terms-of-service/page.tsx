import { LegalLayout } from "@/components/ui/LegalLayout";
import type { LegalSection } from "@/components/ui/LegalProse";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Divinar Nyangarisa Swahili Lessons",
  description:
    "Terms of Service for Divinar Nyangarisa’s Swahili tutoring, translation and transcription services — pricing, scheduling, cancellation, and liability terms.",
  alternates: { canonical: "/terms-of-service" },
  openGraph: {
    title: "Terms of Service — Divinar Nyangarisa",
    description:
      "Legal terms for Swahili tutoring, translation, and transcription services.",
    url: "/terms-of-service",
  },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "2026-07-01";

const SECTIONS: readonly LegalSection[] = [
  {
    id: "overview",
    number: 1,
    title: "Overview",
    content: [
      {
        kind: "p",
        text: "Divinar is an individual Swahili tutor, translator and transcriber based in Kenya. She is not a platform or an agency — every lesson is taught personally by her, and every translation or transcription project is completed by her directly.",
      },
    ],
  },
  {
    id: "who-this-applies-to",
    number: 2,
    title: "Who This Applies To",
    content: [
      {
        kind: "p",
        text: "These terms apply to any adult booking lessons for themselves, and to any parent or guardian booking lessons on behalf of a child aged 6–18. A parent or guardian booking for a child confirms they have the authority to do so and agrees to these terms on the child's behalf.",
      },
    ],
  },
  {
    id: "services",
    number: 3,
    title: "Services Offered",
    content: [
      { kind: "p", text: "Divinar offers:" },
      {
        kind: "ul",
        items: [
          "Live, one-on-one Swahili lessons for children (ages 6–18) and adults, conducted over Google Meet",
          "Swahili-to-English and English-to-Swahili translation services",
          "Transcription services",
        ],
      },
      {
        kind: "p",
        text: "Lessons are one-on-one only. Group classes are not currently offered as a standard service.",
      },
    ],
  },
  {
    id: "pricing-payment",
    number: 4,
    title: "Pricing & Payment",
    content: [
      { kind: "p", text: "Standard lesson rates are:" },
      {
        kind: "ul",
        items: [
          "Children (ages 6–18): $20 USD per session",
          "Adults (18+): $30 USD per session",
        ],
      },
      {
        kind: "p",
        text: "There are no subscriptions or long-term contracts — sessions are billed individually. Translation and transcription projects are priced separately; message Divinar directly to discuss a quote. Current payment timing and accepted payment methods should be confirmed directly with Divinar on WhatsApp before your first session, as these details are handled outside of this website.",
      },
    ],
  },
  {
    id: "no-free-trial",
    number: 5,
    title: "No Free Trial",
    content: [
      {
        kind: "p",
        text: "There is no free trial lesson. Every session, including the first, is billed at the standard rate. This ensures the first session is a complete, focused lesson rather than a promotional call.",
      },
    ],
  },
  {
    id: "scheduling",
    number: 6,
    title: "Scheduling & Rescheduling",
    content: [
      {
        kind: "p",
        text: "Lesson times are agreed directly between Divinar and the student (or parent/guardian) over WhatsApp. Divinar teaches students across multiple timezones and will work with you to find a workable schedule, but availability is not guaranteed outside of confirmed bookings. To reschedule a session, message Divinar on WhatsApp as early as possible.",
      },
    ],
  },
  {
    id: "cancellations",
    number: 7,
    title: "Cancellations",
    content: [
      {
        kind: "p",
        text: "If you need to cancel a scheduled session, message Divinar on WhatsApp as far in advance as possible. Because sessions are one-on-one and time is reserved specifically for each student, late cancellations or repeated no-shows may affect future availability or, at Divinar's discretion, forfeit payment already made for that session. Specific cancellation terms for your booking should be confirmed directly with Divinar.",
      },
    ],
  },
  {
    id: "conduct",
    number: 8,
    title: "Student Conduct",
    content: [
      {
        kind: "p",
        text: "Students and, where applicable, parents or guardians are expected to treat Divinar with respect during lessons and communication. Divinar reserves the right to decline to continue lessons with any student or client where conduct is abusive, unsafe, or otherwise inappropriate.",
      },
    ],
  },
  {
    id: "technology",
    number: 9,
    title: "Technology Requirements",
    content: [
      {
        kind: "p",
        text: "Lessons are conducted over Google Meet and require a stable internet connection and a device with a camera and microphone. Divinar is not responsible for lesson interruptions caused by a student's internet connection, device, or software issues, though she will make reasonable efforts to reschedule where a technical issue prevents a session from taking place.",
      },
    ],
  },
  {
    id: "intellectual-property",
    number: 10,
    title: "Intellectual Property",
    content: [
      {
        kind: "p",
        text: "Any lesson materials, curriculum notes, or original content Divinar creates and shares as part of a lesson remain her property and are provided for the student's personal learning use only. They may not be resold, redistributed, or used to create a competing course or service without her written permission.",
      },
    ],
  },
  {
    id: "liability",
    number: 11,
    title: "Limitation of Liability",
    content: [
      {
        kind: "p",
        text: "Lessons, translation, and transcription services are provided on a good-faith, best-effort basis. While Divinar brings over a decade of teaching and translation experience to every session, no specific learning outcome, translation turnaround time, or exam result is guaranteed. To the fullest extent permitted by law, Divinar is not liable for indirect, incidental, or consequential damages arising from the use of her services or this website.",
      },
    ],
  },
  {
    id: "changes",
    number: 12,
    title: "Changes to These Terms",
    content: [
      {
        kind: "p",
        text: "These Terms of Service may be updated from time to time. The 'Last updated' date at the top of this page reflects the most recent revision. Continuing to book or attend sessions after changes are posted means you accept the updated terms.",
      },
    ],
  },
  {
    id: "governing-law",
    number: 13,
    title: "Governing Law",
    content: [
      {
        kind: "p",
        text: "These terms are governed by the laws of Kenya, without regard to conflict-of-law principles, regardless of the country from which a student or client is accessing lessons.",
      },
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      title="Terms of Service"
      description="These Terms of Service govern your use of this website and any Swahili tutoring, translation, or transcription services booked with Divinar Nyangarisa ('Divinar,' 'I,' 'me,' or 'my'). By enquiring about or booking a session, you agree to these terms."
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
      relatedLink={{
        href: "/privacy-policy",
        label: "Read the Privacy Policy",
      }}
    />
  );
}
