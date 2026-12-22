import type { Metadata } from "next";
import type { LegalSection } from "@/components/ui/LegalProse";
import { LegalLayout } from "@/components/ui/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy — Divinar Nyangarisa Swahili Lessons",
  description:
    "Privacy Policy for Divinar Nyangarisa’s Swahili tutoring, translation and transcription services — how personal information is collected, used, and protected.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy — Divinar Nyangarisa",
    description: "How personal information is collected, used, and protected.",
    url: "/privacy-policy",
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
        text: "This is a small, personally-run tutoring practice — not a platform or a company with multiple staff. Divinar personally teaches every student and handles enquiries herself, which means personal information shared through this site is seen and used only by her, not distributed across a wider organisation.",
      },
    ],
  },
  {
    id: "information-we-collect",
    number: 2,
    title: "Information We Collect",
    content: [
      {
        kind: "p",
        text: "Depending on how you interact with the site, the following information may be collected:",
      },
      {
        kind: "ul",
        items: [
          "Your name and contact details (phone number, WhatsApp number, or email address)",
          "Information you choose to share about your or your child's Swahili level, learning goals, and scheduling preferences",
          "Messages exchanged over WhatsApp or email when enquiring about or booking lessons",
          "Basic technical information collected automatically when you browse the site (see Section 7, Cookies & Site Analytics)",
        ],
      },
    ],
  },
  {
    id: "how-we-use-it",
    number: 3,
    title: "How Information Is Used",
    content: [
      {
        kind: "p",
        text: "Information collected is used only for purposes directly related to providing lessons, translation, or transcription services, including:",
      },
      {
        kind: "ul",
        items: [
          "Responding to enquiries and scheduling lessons",
          "Tailoring lesson content to a student's level and goals",
          "Communicating about upcoming sessions, rescheduling, or payment",
          "Improving the website and understanding how it is used",
        ],
      },
      {
        kind: "p",
        text: "Personal information is never sold, and is not used for advertising or marketing to third parties.",
      },
    ],
  },
  {
    id: "childrens-privacy",
    number: 4,
    title: "Children's Privacy",
    content: [
      {
        kind: "p",
        text: "Lessons are offered to children aged 6–18. Enquiries and bookings for a child's lessons are expected to be made by a parent or guardian, not by the child directly. Any information about a child — such as their name, age, or learning goals — is provided by the parent or guardian and is used solely to deliver appropriate lessons.",
      },
      {
        kind: "p",
        text: "Parents or guardians may contact Divinar at any time to review, correct, or request deletion of information provided about their child. See Section 10, Your Rights.",
      },
    ],
  },
  {
    id: "whatsapp-communication",
    number: 5,
    title: "WhatsApp & Direct Communication",
    content: [
      {
        kind: "p",
        text: "Much of the enquiry, scheduling, and support process happens directly over WhatsApp or email rather than through the website itself. These conversations are subject to WhatsApp's and your email provider's own privacy practices in addition to this policy. Divinar retains these conversations only as needed to provide ongoing lessons and support, and does not forward them to third parties.",
      },
    ],
  },
  {
    id: "payment-information",
    number: 6,
    title: "Payment Information",
    content: [
      {
        kind: "p",
        text: "This website does not process payments directly and does not collect or store card numbers, bank details, or other payment credentials. Payment for lessons is arranged directly with Divinar — message her on WhatsApp to confirm current accepted payment methods and terms.",
      },
    ],
  },
  {
    id: "cookies",
    number: 7,
    title: "Cookies & Site Analytics",
    content: [
      {
        kind: "p",
        text: "This site may use basic cookies or similar technologies to understand how visitors use the site and to keep it functioning properly (for example, remembering that you have viewed a page). No cookies used on this site are sold or shared with advertisers. You can disable cookies through your browser settings; doing so may affect how some parts of the site function.",
      },
    ],
  },
  {
    id: "data-sharing",
    number: 8,
    title: "Data Sharing & Third Parties",
    content: [
      {
        kind: "p",
        text: "Personal information is not sold or rented. It may be shared only in limited circumstances:",
      },
      {
        kind: "ul",
        items: [
          "With service providers that help run the website or hosting infrastructure, solely to keep the site operating",
          "Where required by law, regulation, or a valid legal process",
          "With your consent, for any purpose not covered by this policy",
        ],
      },
    ],
  },
  {
    id: "data-retention",
    number: 9,
    title: "Data Retention",
    content: [
      {
        kind: "p",
        text: "Information is kept only as long as it is needed to provide lessons, respond to an enquiry, or meet a legitimate business or legal need. If you stop taking lessons and ask for your information to be removed, Divinar will delete it except where she is required to retain records for legal or accounting purposes.",
      },
    ],
  },
  {
    id: "your-rights",
    number: 10,
    title: "Your Rights",
    content: [
      {
        kind: "p",
        text: "You (or, for a child student, their parent or guardian) may at any time ask to:",
      },
      {
        kind: "ul",
        items: [
          "See what personal information is held about you or your child",
          "Correct inaccurate information",
          "Request that your information be deleted",
          "Ask questions about how your information is used",
        ],
      },
      {
        kind: "p",
        text: "To make any of these requests, contact Divinar using the details in the Contact section below.",
      },
    ],
  },
  {
    id: "security",
    number: 11,
    title: "Security",
    content: [
      {
        kind: "p",
        text: "Reasonable steps are taken to protect personal information from unauthorised access, loss, or misuse. However, no method of transmission over the internet or electronic storage is completely secure, and information shared through WhatsApp, email, or this website is sent at your own risk.",
      },
    ],
  },
  {
    id: "changes",
    number: 12,
    title: "Changes to This Policy",
    content: [
      {
        kind: "p",
        text: "This Privacy Policy may be updated from time to time to reflect changes to how the site or services operate. The 'Last updated' date at the top of this page will reflect the most recent revision. Continued use of the site after changes are posted means you accept the updated policy.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="This Privacy Policy explains how Divinar Nyangarisa ('Divinar,' 'I,' 'me,' or 'my'), a Kenya-based independent Swahili tutor, translator and transcriber, collects, uses, and protects personal information when you visit this website or enquire about lessons, translation, or transcription services."
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
      relatedLink={{
        href: "/terms-of-service",
        label: "Read the Terms of Service",
      }}
    />
  );
}
