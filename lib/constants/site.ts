export const SITE = {
  name: "Swahili Platform",
  url: "https://swahiliplatform.com", // ← change to your real domain
  description:
    "Learn Swahili online with a native Kenyan tutor. Live 1-on-1 lessons for children and adults — beginner to advanced. Book a free trial.",
  locale: "en_US",
  twitter: "@swahiliplatform",
} as const;

export const CONTACT_EMAIL = "hello@swahiliplatform.com"; // ← real email
export const WHATSAPP_PHONE = "+254700000000"; // ← real number
export const PHONE_KE = "+254 700 000 000";

export const WHATSAPP_MESSAGES = {
  general: "Hi Divinar, I'd like to enrol in Swahili lessons.",
  level1Complete:
    "Hi Divinar, I just finished the Level 1 quiz and want to book a lesson.",
} as const;

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

// Canonical person entity — reused by JSON-LD and the UI
export const TUTOR = {
  name: "Divinar Nyangarisa",
  jobTitle: "Swahili Language Instructor",
  knowsAbout: [
    "Swahili language",
    "Kiswahili",
    "East African culture",
    "Translation",
    "Transcription",
  ],
  alumniOf: "TSC Registered Teacher (Kenya)",
  yearsExperience: 10,
} as const;
