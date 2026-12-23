export const SITE = {
  name: "Divinar Swahili",
  url: "https://www.learnswahiliwithdivinar.com", // ← your real domain
  description:
    "Learn Swahili online with Divinar — a native Kenyan, TSC-registered tutor. Live 1-on-1 lessons for children and adults.",
} as const;

export const CONTACT_EMAIL = "divinarogari@gmail.com";
export const WHATSAPP_PHONE = "+254725646544";
export const PHONE_KE = "+254 725 646 544";
export const PHONE_US = "+1 (205) 417-7673";

export const WHATSAPP_MESSAGES = {
  general: "Hi Divinar, I'd like to enrol in Swahili lessons.",
  level1Complete:
    "Hi Divinar, I just finished the Level 1 quiz and want to book a lesson.",
} as const;

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const TUTOR = {
  name: "Divinar Nyangarisa",
  shortName: "Divinar",
  initials: "DN",
  jobTitle: "Swahili Tutor, Translator & Transcriber",
  credentials: [
    { value: "TSC", label: "Registered teacher" },
    { value: "10+ yrs", label: "Teaching & translation" },
    { value: "B.Ed Arts", label: "Kiswahili & Geography" },
    { value: "MA", label: "Swahili & Communication (in progress)" },
  ],
} as const;
