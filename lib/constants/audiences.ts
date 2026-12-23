export interface Audience {
  id: string;
  eyebrow: string;
  headline: string;
  accent: string;
  rate: string;
  intro: string;
  image: string; // ← new
  imageAlt: string; // ← new
  points: readonly { title: string; body: string }[];
  faq: readonly { id: string; question: string; answer: string }[];
}

export const AUDIENCES: readonly Audience[] = [
  {
    id: "diplomats",
    eyebrow: "Diplomats & Embassy Staff",
    headline: "Posted to Kenya.",
    accent: "Speak the language.",
    rate: "$30 / session",
    image: "/div-potrait.jpg",
    imageAlt: "Diplomat learning Swahili for a posting in Kenya",
    intro:
      "A diplomatic posting to Kenya is daily life in a country where Swahili is spoken in every street, market, and meeting room that matters. Walking in with functional Swahili signals respect and builds trust in ways English alone cannot.",
    points: [
      {
        title: "Use it from your first lesson",
        body: "Start with what your week in Nairobi asks of you: greetings, markets, transport and formal introductions.",
      },
      {
        title: "Sound right at official events",
        body: "Learn the formal words and the etiquette you need for meetings and diplomatic functions.",
      },
      {
        title: "Fit lessons around your diary",
        body: "Choose evenings or weekends, or ask me about a short-notice slot when your calendar opens up.",
      },
      {
        title: "Feel at ease at home too",
        body: "Understand the Swahili your household staff and neighbours use every day, alongside your official vocabulary.",
      },
    ],
    faq: [
      {
        id: "dip-1",
        question: "How quickly can I pick up functional Swahili?",
        answer:
          "That depends on your starting point and how often you practise. You begin with greetings, directions and markets, then we build up to formal Swahili.",
      },
      {
        id: "dip-2",
        question: "Can you work around my embassy schedule?",
        answer:
          "Yes. Message me on WhatsApp with the times you have, even if they change week to week, and we'll work out a plan.",
      },
      {
        id: "dip-3",
        question: "Can my household learn too?",
        answer:
          "Yes. Each person can learn one-on-one, or you can ask about a group lesson. Message me and tell me who wants to join.",
      },
    ],
  },
  {
    id: "spouses",
    eyebrow: "Foreign Spouses",
    headline: "Kenya is home now.",
    accent: "Swahili makes it real.",
    rate: "$30 / session",
    image: "/div-potrait-2.jpg",
    imageAlt: "Foreign spouse practising Swahili for daily life in Kenya",
    intro:
      "Moving to Kenya as a foreign spouse means navigating a new country, a new community, and often a new family — without the language that ties it all together. Swahili is the difference between feeling like a guest and feeling like you belong.",
    points: [
      {
        title: "Follow what people really say",
        body: "Learn the Swahili you'll hear in your neighbourhood, at the market and at family gatherings.",
      },
      {
        title: "Know what to say to family",
        body: "Learn how to greet elders, which phrases matter to your in-laws and what's expected of you.",
      },
      {
        title: "Go at your own pace",
        body: "There's no fixed syllabus to rush through. Spend your time on what you use every day.",
      },
      {
        title: "Bring your questions from daily life",
        body: "Heard a new word at the market or from a relative? Send it to me on WhatsApp.",
      },
    ],
    faq: [
      {
        id: "sp-1",
        question: "I have no Swahili at all. Is that fine?",
        answer:
          "Completely fine. We start with the greetings and phrases you'll use straight away.",
      },
      {
        id: "sp-2",
        question: "Can lessons focus on what I actually need day to day?",
        answer:
          "Yes. Choose one-on-one and every lesson is planned around your life.",
      },
      {
        id: "sp-3",
        question: "What if I want to learn alongside my children?",
        answer:
          "Children and adults learn at different paces, so I recommend separate lessons. Message me and we'll schedule both.",
      },
    ],
  },
  {
    id: "children",
    eyebrow: "Diaspora-Born Children",
    headline: "Keep your child close",
    accent: "to their roots.",
    rate: "$20 / session",
    image: "/div-potrait-3.jpg",
    imageAlt: "Diaspora-born child learning Swahili online",
    intro:
      "Children born outside Kenya to African parents grow up between two worlds. Swahili is often the language of grandparents, extended family, and the 'home' country they visit — and losing it means losing direct access to that part of themselves.",
    points: [
      {
        title: "Lessons children enjoy",
        body: "Your child learns through short activities, games, songs and plenty of encouragement, matched to their age.",
      },
      {
        title: "Your family's culture too",
        body: "Stories and traditions help your child understand what the words mean to your family.",
      },
      {
        title: "Talking with family at home",
        body: "If you want your child to chat with relatives in Kenya, tell me. We'll practise those conversations.",
      },
      {
        title: "No Swahili needed to start",
        body: "Whether your child knows a few words or none, we start where they are, with no pressure.",
      },
    ],
    faq: [
      {
        id: "ch-1",
        question: "What is the youngest age you teach?",
        answer:
          "I teach children from age 6. If your child is younger, message me on WhatsApp and we'll talk about options.",
      },
      {
        id: "ch-2",
        question: "My child speaks no Swahili at all. Is that a problem?",
        answer:
          "Not at all. We begin with family words and greetings, then build from there.",
      },
      {
        id: "ch-3",
        question: "Does the parent need to be present during sessions?",
        answer:
          "For younger children, having you nearby usually helps. Message me and we'll agree what suits your child.",
      },
      {
        id: "ch-4",
        question: "How do I know if my child is making progress?",
        answer:
          "Ask me on WhatsApp. I'll tell you how your child is doing and what to practise at home.",
      },
    ],
  },
  {
    id: "adults",
    eyebrow: "Adult Learners",
    headline: "Your reason.",
    accent: "Your level.",
    rate: "$30 / session",
    image: "/why-us-home.jpeg",
    imageAlt: "Adult learner studying Swahili online",
    intro:
      "Not everyone learning Swahili is a diplomat or moving to Kenya. Some learn because they travel East Africa frequently. Some because a partner or friend speaks it. Some simply because they want to — and that is a perfectly good reason.",
    points: [
      {
        title: "Start where you are",
        body: "Begin from zero, or sharpen the fluency and accent you already have.",
      },
      {
        title: "Learn what you'll use",
        body: "Practise for a trip through Kenya and Tanzania, work with East African partners or everyday conversation.",
      },
      {
        title: "Sound natural",
        body: "Pick up pronunciation, rhythm and idiom from a native Kenyan speaker.",
      },
      {
        title: "Stay flexible",
        body: "Pay per lesson and book as often as your schedule and budget allow. No subscription.",
      },
    ],
    faq: [
      {
        id: "ad-1",
        question: "I already speak some Swahili. Can you work with that?",
        answer:
          "Yes. We start by chatting so I can hear your level. If you're past the basics, we work on fluency, idiom, pronunciation and pace.",
      },
      {
        id: "ad-2",
        question:
          "I only want basic phrases for a holiday. Is that worth doing?",
        answer:
          "Yes. A few lessons on travel phrases and etiquette can change how your trip feels. Message me about a short plan.",
      },
      {
        id: "ad-3",
        question: "How often should I have lessons to make real progress?",
        answer:
          "It depends on your goal and your time. Tell me both on WhatsApp and I'll give you an honest recommendation.",
      },
    ],
  },
] as const;

export const AUDIENCE_COMPARISON = [
  {
    audience: "Diplomats",
    rate: "$30 / session",
    age: "Adult",
    level: "All levels",
    focus: "Professional & daily Swahili",
  },
  {
    audience: "Foreign Spouses",
    rate: "$30 / session",
    age: "Adult",
    level: "All levels",
    focus: "Conversational & community",
  },
  {
    audience: "Diaspora Children",
    rate: "$20 / session",
    age: "6 – 18 yrs",
    level: "All levels",
    focus: "Cultural connection & fluency",
  },
  {
    audience: "Adult Learners",
    rate: "$30 / session",
    age: "18+",
    level: "All levels",
    focus: "Learn what you'll use",
  },
] as const;
