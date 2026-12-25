export const SITE = {
  name: "Divinar Swahili",
  url: "https://www.learnswahiliwithdivinar.com", // ← your real domain
  description:
    "International online Swahili tutor for foreigners. Live one-on-one lessons with Divinar Nyangarisa, a native Kenyan, TSC-registered teacher.",
} as const;

export const CONTACT_EMAIL = "divinarnyangarisa@gmail.com";
export const WHATSAPP_PHONE = "+254725646544";
export const PHONE_KE = "+254 725 646 544";
export const PHONE_US = "+1 (205) 417-7673";

export const WHATSAPP_MESSAGES = {
  general:
    "Hi Divinar, I'd like to book a discovery call about Swahili lessons.",
  level1Complete:
    "Hi Divinar, I just finished the Level 1 quiz and want to book a discovery call.",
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
    { value: "MA", label: "Swahili & Communication" },
  ],
} as const;
